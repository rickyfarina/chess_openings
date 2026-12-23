/**
 * Estimates how often each line is met and writes src/data/frequency.json, which
 * orders the lines on the site and sorts them into Common, Occasional and Rare.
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
import { readFileSync, writeFileSync } from 'node:fs'
import { Chess } from 'chess.js'
import { isYourPly, moveLabel, openings, type Opening } from '../src/data'
import { askMasters, clubGames, finish, positionKey } from './shared'

const FILE = 'src/data/frequency.json'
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

async function frequencies({ lines }: Opening): Promise<[string, number][]> {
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

const only = process.argv.slice(2)
const known: Record<string, number> = JSON.parse(readFileSync(FILE, 'utf8'))
for (const opening of openings) {
  if (only.length && !only.includes(opening.id)) continue
  const found = (await frequencies(opening)).sort((a, b) => b[1] - a[1])
  console.log(`\n${opening.name}`)
  for (const [id, percent] of found) {
    known[id] = percent
    console.log(`${String(percent).padStart(6)}%  ${id}`)
  }
}
const ids = openings.flatMap((o) => o.lines.map((l) => l.id))
writeFileSync(FILE, JSON.stringify(Object.fromEntries(ids.filter((id) => id in known).map((id) => [id, known[id]])), null, 2) + '\n')
finish()
