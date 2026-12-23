/**
 * Checks lines against the Lichess masters database and Stockfish:
 *
 *   npm install --no-save stockfish
 *   npm run verify -- italian        (one opening)
 *   npm run verify                   (everything; slow the first time)
 *
 * A line passes when every move has been played from that position in a master
 * game (or, where master games run out, is close to Stockfish's first choice),
 * none of your moves gives up much, the final position is playable, each critical
 * moment does what it claims, each punished mistake really costs the opponent and is
 * answered well, and each plan arrow is a sound move.
 * Exits with an error if anything is flagged that isn't listed in ACCEPTED.
 */
import { Chess } from 'chess.js'
import { allLines, isYourPly, moveLabel, type Line } from '../src/data'
import { askMasters, evaluateAll, finish, positionKey } from './shared'

/** Flags reviewed by hand and kept on purpose, e.g. 'london-main 12.hxg3 not in masters'. */
const ACCEPTED = new Set<string>([])
const MS = Number(process.env.MOVE_TIME_MS ?? 700)
const wanted = process.argv[2]
const lines = allLines.filter((l) => !wanted || l.openingId === wanted || l.id === wanted)
if (!lines.length) throw new Error(`No opening or line called "${wanted}"`)

let flagged = 0
let moves = 0
const thin: string[] = []
const engineOnly: { line: Line; ply: number }[] = []
const flag = (key: string, detail = '') => {
  const known = ACCEPTED.has(key)
  if (!known) flagged++
  console.log(`${known ? '  (accepted)' : '!'} ${key} ${detail}`)
}

// 1. Master games
const seen = new Set<string>()
for (const line of lines) {
  for (const [ply, san] of line.moves.entries()) {
    const id = positionKey(line.fens[ply]) + san
    if (seen.has(id)) continue
    seen.add(id)
    moves++
    const games = (await askMasters(line.fens[ply])).moves.find(([m]) => m === san)?.[1] ?? 0
    if (!games) engineOnly.push({ line, ply })
    else if (games < 5) thin.push(`${line.id} ${moveLabel(ply, san)} (${games})`)
  }
}

// 2. Stockfish
const play = (fen: string, sans: string[]) => {
  const chess = new Chess(fen)
  sans.forEach((san) => chess.move(san))
  return chess.fen()
}
const moments = lines.flatMap((line) => {
  if (!line.moment) return []
  const { at, san, then, kind } = line.moment
  const from = line.fens[line.moves.findIndex((m, i) => moveLabel(i, m) === at)]
  return [{ line, kind, san, end: play(from, [san, ...then]) }]
})
/** Each arrow played at once, as if it were your move in the final position. */
const arrows = lines.flatMap((line) => {
  const parts = line.fens.at(-1)!.split(' ')
  const yours = line.side === 'white' ? 'w' : 'b'
  if (parts[1] !== yours) {
    if (new Chess(parts.join(' ')).isCheck()) return []
    parts[1] = yours
    parts[3] = '-'
  }
  const before = parts.join(' ')
  return line.arrows.flatMap((arrow) => {
    try {
      const chess = new Chess(before)
      const { san } = chess.move({ from: arrow.slice(0, 2), to: arrow.slice(2, 4), promotion: 'q' })
      return [{ line, san, before, after: chess.fen() }]
    } catch {
      return [] // a longer-term idea, not playable at once
    }
  })
})

const verdicts = await evaluateAll(
  [...lines.flatMap((l) => l.fens), ...moments.map((m) => m.end), ...arrows.flatMap((a) => [a.before, a.after])],
  MS,
)
const score = (fen: string, side: string) => verdicts.get(fen)!.score * (side === 'white' ? 1 : -1)

for (const { line, ply } of engineOnly) {
  const mover = ply % 2 ? 'black' : 'white'
  const lost = score(line.fens[ply], mover) - score(line.fens[ply + 1], mover)
  // Opponents may err, so they get more room than you do.
  if (moveLabel(ply, line.moves[ply]) === line.mistake) continue
  const winning = score(line.fens[ply + 1], line.side) >= 150
  if (isYourPly(line, ply) ? lost > 40 && !winning : lost > 150) {
    flag(`${line.id} ${moveLabel(ply, line.moves[ply])} not in masters`, `and loses ${lost}`)
  }
}

const losses = new Set<string>()
for (const line of lines) {
  line.moves.forEach((san, ply) => {
    if (!isYourPly(line, ply) || losses.has(positionKey(line.fens[ply]) + san)) return
    losses.add(positionKey(line.fens[ply]) + san)
    const before = score(line.fens[ply], line.side)
    const after = score(line.fens[ply + 1], line.side)
    if (before - after > 60 && after < 150) {
      flag(`${line.id} ${moveLabel(ply, san)} loses ground`, `${before} -> ${after}, better ${verdicts.get(line.fens[ply])!.best}`)
    }
  })
  const final = score(line.fens.at(-1)!, line.side)
  if (line.mistake) {
    const ply = line.moves.findIndex((m, i) => moveLabel(i, m) === line.mistake)
    const [was, now] = [score(line.fens[ply], line.side), score(line.fens[ply + 1], line.side)]
    if (now - was < 60 || now < 110) flag(`${line.id} ${line.mistake} is not much of a mistake`, `${was} -> ${now}`)
    if (final < 120) flag(`${line.id} does not punish enough`, String(final))
    line.moves.forEach((san, i) => {
      if (i <= ply || !isYourPly(line, i)) return
      const lost = score(line.fens[i], line.side) - score(line.fens[i + 1], line.side)
      // Above +3 the engine's figures swing too much to mean anything.
      if (lost > 80 && score(line.fens[i + 1], line.side) < 300) flag(`${line.id} ${moveLabel(i, san)} lets the opponent off`, `loses ${lost}, better ${verdicts.get(line.fens[i])!.best}`)
    })
  }
  if (final < -75) flag(`${line.id} ends badly`, String(final))
  if (process.env.SHOW) console.log(`  ${line.id} ${final}`)
}
for (const { line, kind, san, end } of moments) {
  const s = score(end, line.side)
  if (!(kind === 'avoid' ? s < -50 : kind === 'punish' ? s > 40 : s > -60)) flag(`${line.id} ${kind} ${san} unconvincing`, String(s))
}
for (const { line, san, before, after } of arrows) {
  const [b, a] = [score(before, line.side), score(after, line.side)]
  if (b - a > 90 && a < -60) flag(`${line.id} plan ${san} fails`, `${b} -> ${a}, reply ${verdicts.get(after)!.best}`)
}

if (engineOnly.length) {
  const list = engineOnly.map(({ line, ply }) => `${line.id} ${moveLabel(ply, line.moves[ply])}`)
  console.log(`Engine-checked only, no master game: ${list.join(', ')}`)
}
if (thin.length) console.log(`Rare (under 5 master games): ${thin.join(', ')}`)
console.log(`${lines.length} lines, ${moves} different moves, ${flagged} problem(s)`)
finish(flagged ? 1 : 0)
