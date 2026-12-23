/**
 * Estimates how often each line is met and writes src/data/frequency.json, which
 * orders the lines on the site and sorts them into Common, Occasional and Rare.
 * It also picks the lines the site shows, src/data/shown.json, with their figures
 * worked out among themselves. The rest stay in the data files, hidden.
 *
 *   npm run frequency              every opening
 *   npm run frequency -- italian   one opening, leaving the others as they are
 *
 * The figure is the percentage of games, among those that reach the opening and in
 * which you play the line's moves, where the opponent's moves lead into the line as
 * far as the point where no other line shares it (for a punished mistake, at least as
 * far as the mistake; other lines ignore those that punish mistakes). Each opponent move counts by its share in
 * club games, topped up with master games where the club sample is small.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { Chess } from 'chess.js'
import { isYourPly, moveLabel, openings, type Line } from '../src/data'
import { askMasters, clubGames, finish, positionKey } from './shared'

const FILE = 'src/data/frequency.json'
const SHOWN_FILE = 'src/data/shown.json'
/** The most lines the site shows for one opening. Raise these and run again to bring hidden lines back. */
const SHOWN_LINES = 15
const SHOWN_MISTAKES = 5
/** How many club games the master database's opinion is worth. */
const MASTERS_WEIGHT = 10

const replies = new Map<string, Map<string, number>>()
for (const moves of await clubGames()) {
  const chess = new Chess()
  for (const san of moves) {
    const key = positionKey(chess.fen())
    try {
      chess.move(san)
    } catch {
      break
    }
    const counts = replies.get(key) ?? new Map<string, number>()
    counts.set(san, (counts.get(san) ?? 0) + 1)
    replies.set(key, counts)
  }
}

async function share(fen: string, san: string): Promise<number> {
  const club = replies.get(positionKey(fen)) ?? new Map<string, number>()
  const sample = [...club.values()].reduce((a, b) => a + b, 0)
  const masters = await askMasters(fen)
  const played = masters.moves.find(([m]) => m === san)?.[1] ?? 0
  const expert = (played + 0.5) / (masters.games + 5)
  return ((club.get(san) ?? 0) + MASTERS_WEIGHT * expert) / (sample + MASTERS_WEIGHT)
}

async function frequencies(lines: Line[]): Promise<[string, number][]> {
  const shared = (a: string[], b: string[]) => {
    let n = 0
    while (n < a.length && a[n] === b[n]) n++
    return n
  }
  const start = Math.min(...lines.map((l) => shared(l.moves, lines[0].moves)))
  const result: [string, number][] = []
  for (const line of lines) {
    const mistake = line.moves.findIndex((m, i) => moveLabel(i, m) === line.mistake) + 1
    const own = Math.max(mistake, ...lines.filter((l) => l !== line && (line.mistake || !l.mistake)).map((l) => shared(l.moves, line.moves))) + 1
    let chance = 1
    for (let ply = start; ply < own; ply++) {
      if (!isYourPly(line, ply)) chance *= await share(line.fens[ply], line.moves[ply])
    }
    result.push([line.id, Number((100 * chance).toPrecision(2))])
  }
  return result
}

/**
 * The main lines, then whichever line adds most of the play you will meet: every move
 * no chosen line has yet counts by the chance of its position. Mistakes go by frequency.
 */
async function choose(lines: Line[], figures: Map<string, number>): Promise<Line[]> {
  const mistakes = lines.filter((l) => l.mistake)
    .sort((a, b) => figures.get(b.id)! - figures.get(a.id)!).slice(0, SHOWN_MISTAKES)
  const ordinary = lines.filter((l) => !l.mistake)
  const chances = new Map<string, number[]>()
  for (const line of ordinary) {
    let chance = 1
    const list: number[] = []
    for (const [ply, san] of line.moves.entries()) {
      if (!isYourPly(line, ply)) chance *= await share(line.fens[ply], san)
      list.push(chance)
    }
    chances.set(line.id, list)
  }
  const covered = new Set<string>()
  const adds = (line: Line) => {
    let path = ''
    return line.moves.reduce((sum, san, ply) => {
      path += ` ${san}`
      return isYourPly(line, ply) || covered.has(path) ? sum : sum + chances.get(line.id)![ply]
    }, 0)
  }
  const chosen: Line[] = []
  const rest = [...ordinary]
  while (rest.length && chosen.length < SHOWN_LINES) {
    const main = rest.filter((l) => l.kind === 'main')
    const best = (main.length ? main : rest).reduce((a, b) => (adds(b) > adds(a) ? b : a))
    let path = ''
    for (const san of best.moves) covered.add((path += ` ${san}`))
    chosen.push(...rest.splice(rest.indexOf(best), 1))
  }
  return [...mistakes, ...chosen]
}

const only = process.argv.slice(2)
const visible: Record<string, number> = existsSync(SHOWN_FILE) ? JSON.parse(readFileSync(SHOWN_FILE, 'utf8')) : {}
const known: Record<string, number> = JSON.parse(readFileSync(FILE, 'utf8'))
for (const opening of openings) {
  if (only.length && !only.includes(opening.id)) continue
  const found = (await frequencies(opening.everyLine)).sort((a, b) => b[1] - a[1])
  console.log(`\n${opening.name}`)
  for (const [id, percent] of found) {
    known[id] = percent
  }
  for (const { id } of opening.everyLine) delete visible[id]
  const shown = (await frequencies(await choose(opening.everyLine, new Map(found)))).sort((a, b) => b[1] - a[1])
  for (const [id, percent] of shown) {
    visible[id] = percent
    console.log(`${String(percent).padStart(6)}%  ${id}`)
  }
  console.log(`${shown.length} shown, ${found.length - shown.length} hidden`)
}
const ids = openings.flatMap((o) => o.everyLine.map((l) => l.id))
const save = (file: string, figures: Record<string, number>) =>
  writeFileSync(file, JSON.stringify(Object.fromEntries(ids.filter((id) => id in figures).map((id) => [id, figures[id]])), null, 2) + '\n')
save(FILE, known)
save(SHOWN_FILE, visible)
finish()
