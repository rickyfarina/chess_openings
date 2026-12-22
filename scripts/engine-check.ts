/**
 * Checks opening content with Stockfish. Run it after adding or editing lines:
 *
 *   npm install --no-save stockfish
 *   npm run check:engine            (all lines)
 *   npm run check:engine -- london  (only lines whose id contains "london")
 *
 * It lists moves that lose noticeable ground, final positions that favour the
 * opponent too much, and "critical moments" that don't do what they claim.
 * Stockfish is not a project dependency because it is large and only needed here.
 */
import { spawn } from 'node:child_process'
import { createRequire } from 'node:module'
import { availableParallelism } from 'node:os'
import { dirname, join } from 'node:path'
import { Chess } from 'chess.js'
import { allLines, moveLabel } from '../src/data'

const MOVE_TIME_MS = Number(process.env.MOVE_TIME_MS ?? 250)
const LOSS_LIMIT = 50 // centipawns lost by a single move
const FINAL_LIMIT = 75 // centipawns against you in the final position

const enginePath =
  process.env.STOCKFISH_JS ??
  join(
    dirname(createRequire(import.meta.url).resolve('stockfish/package.json')),
    'bin/stockfish-19-single.js',
  )

class Engine {
  private child = spawn(process.execPath, [enginePath])
  private buffer = ''
  private onLine: (line: string) => void = () => {}

  constructor() {
    this.child.stdout.on('data', (chunk) => {
      this.buffer += chunk
      const rows = this.buffer.split('\n')
      this.buffer = rows.pop()!
      rows.forEach((row) => this.onLine(row.trim()))
    })
    this.child.stdin.write('uci\n')
  }

  /** Evaluation in centipawns from White's point of view. */
  evaluate(fen: string): Promise<number> {
    return new Promise((resolve) => {
      let score = 0
      this.onLine = (row) => {
        const m = row.match(/score (cp|mate) (-?\d+)/)
        if (m) score = m[1] === 'cp' ? Number(m[2]) : Math.sign(Number(m[2])) * 10_000
        if (row.startsWith('bestmove')) resolve(fen.includes(' w ') ? score : -score)
      }
      this.child.stdin.write(`position fen ${fen}\ngo movetime ${MOVE_TIME_MS}\n`)
    })
  }

  stop() {
    this.child.kill()
  }
}

const filter = process.argv.slice(2).find((a) => !a.startsWith('-')) ?? ''
const lines = allLines.filter((l) => l.id.includes(filter))
const scores = new Map<string, number>()

const moments = lines.flatMap((line) => {
  if (!line.moment) return []
  const { at, san, then, kind } = line.moment
  const ply = line.moves.findIndex((m, i) => moveLabel(i, m.san) === at)
  const chess = new Chess(line.fens[ply])
  for (const move of [san, ...then]) chess.move(move)
  return [{ line, san, kind, end: chess.fen(), mate: chess.isCheckmate() }]
})

for (const line of lines) line.fens.forEach((fen) => scores.set(fen, 0))
for (const m of moments) if (!m.mate) scores.set(m.end, 0)

const queue = [...scores.keys()]
await Promise.all(
  Array.from({ length: Math.min(4, availableParallelism()) }, async () => {
    const engine = new Engine()
    for (let fen = queue.shift(); fen; fen = queue.shift()) scores.set(fen, await engine.evaluate(fen))
    engine.stop()
  }),
)

let warnings = 0
const warn = (text: string) => (warnings++, console.log(`  ! ${text}`))

for (const line of lines) {
  const you = line.side === 'white' ? 1 : -1
  const final = scores.get(line.fens.at(-1)!)! * you
  console.log(`${line.id}: ends at ${(final / 100).toFixed(2)} for you`)
  if (final < -FINAL_LIMIT) warn('final position is clearly worse for you')
  line.moves.forEach((move, ply) => {
    const before = scores.get(line.fens[ply])!
    const after = scores.get(line.fens[ply + 1])!
    const lost = (before - after) * (ply % 2 ? -1 : 1)
    if (lost > LOSS_LIMIT) warn(`${moveLabel(ply, move.san)} loses ${(lost / 100).toFixed(2)}`)
  })
}

for (const { line, san, kind, end, mate } of moments) {
  if (mate) continue
  const score = scores.get(end)! * (line.side === 'white' ? 1 : -1)
  const ok = kind === 'avoid' ? score < -50 : kind === 'punish' ? score > 50 : Math.abs(score) < 50
  if (!ok) warn(`${line.id}: "${kind}" ${san} ends at ${(score / 100).toFixed(2)} for you`)
}

console.log(`\n${lines.length} lines, ${scores.size} positions, ${warnings} warning(s)`)
process.exit(0)
