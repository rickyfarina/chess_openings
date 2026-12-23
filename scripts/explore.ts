/**
 * Helps decide which lines to add.
 *
 *   npm run explore -- gaps italian
 *     Replies met in club games that no line of the opening covers yet.
 *   npm run explore -- mistakes italian
 *     Bad moves opponents made in club games from positions the lines reach: how often,
 *     what they cost, and Stockfish's answer. "covered" means a line already plays it.
 *   npm run explore -- tree white 1 e4 e5 Nf3 Nc6 Bc4
 *     What club players and masters play in one position, with an engine verdict.
 *   npm run explore -- walk white 22 e4 e5 Nf3 Nc6 Bc4 Nd4
 *     Extends moves to 22 half-moves: your most played master move, and the reply
 *     club players choose most (masters' favourite when the sample is small).
 *     Where fewer than 5 master games remain it follows Stockfish, marked "~".
 *   Several positions can be given to tree and walk, separated by commas.
 */
import { Chess } from 'chess.js'
import { findOpening, isYourPly } from '../src/data'
import { askMasters, clubGames, evaluateAll, finish, positionKey } from './shared'

const [command, ...args] = process.argv.slice(2)
const games = (await clubGames()).map((moves) => {
  const chess = new Chess()
  const keys = [positionKey(chess.fen())]
  for (const san of moves) {
    try {
      chess.move(san)
    } catch {
      break
    }
    keys.push(positionKey(chess.fen()))
  }
  return { moves, keys }
})

/** Club replies from a position, most common first. */
function clubReplies(fen: string): [string, number][] {
  const key = positionKey(fen)
  const counts = new Map<string, number>()
  for (const g of games) {
    const i = g.keys.indexOf(key)
    if (i >= 0 && g.moves[i]) counts.set(g.moves[i], (counts.get(g.moves[i]) ?? 0) + 1)
  }
  return [...counts].sort((a, b) => b[1] - a[1])
}
const show = (list: [string, number][], n = 6) => list.slice(0, n).map(([m, c]) => `${m}:${c}`).join(' ')

if (command === 'gaps') {
  const opening = findOpening(args[0])!
  const { lines } = opening
  let start = 0
  while (lines.every((l) => l.fens[start + 1] === lines[0].fens[start + 1])) start++
  const startKey = positionKey(lines[0].fens[start])
  const covered = new Set(lines.flatMap((l) => l.fens.map(positionKey)))
  const missing = new Map<string, { count: number; path: string }>()
  let faced = 0
  let known = 0
  for (const g of games) {
    let i = g.keys.indexOf(startKey)
    if (i < 0) continue
    faced++
    while (i + 1 < g.keys.length && covered.has(g.keys[i + 1])) i++
    if (i + 1 >= g.keys.length || isYourPly(lines[0], i)) {
      known++
      continue
    }
    const entry = missing.get(g.keys[i + 1]) ?? { count: 0, path: `${g.moves.slice(0, i).join(' ')} [${g.moves[i]}]` }
    entry.count++
    missing.set(g.keys[i + 1], entry)
  }
  console.log(`${faced} club games reach it. In ${known} (${Math.round((100 * known) / faced)}%) the opponent never leaves the covered moves before you do.`)
  const limit = Math.max(2, faced * 0.005)
  ;[...missing.values()].filter((m) => m.count >= limit).sort((a, b) => b.count - a.count)
    .forEach((m) => console.log(`${((100 * m.count) / faced).toFixed(1)}% (${m.count}) ${m.path}`))
} else if (command === 'mistakes') {
  const { lines } = findOpening(args[0])!
  const covered = new Set(lines.flatMap((l) => l.fens.map(positionKey)))
  const spots = new Map<string, { fen: string; path: string }>()
  for (const l of lines) {
    l.moves.forEach((_, ply) => {
      const key = positionKey(l.fens[ply])
      if (!isYourPly(l, ply) && !spots.has(key)) spots.set(key, { fen: l.fens[ply], path: l.moves.slice(0, ply).join(' ') })
    })
  }
  const tries = [...spots.values()].flatMap(({ fen, path }) => {
    const replies = clubReplies(fen)
    const sample = replies.reduce((n, [, c]) => n + c, 0)
    return replies.map(([san, count]) => {
      const chess = new Chess(fen)
      chess.move(san)
      return { fen, path, san, count, sample, after: chess.fen() }
    })
  })
  const verdicts = await evaluateAll(tries.flatMap((t) => [t.fen, t.after]), 400)
  const sign = lines[0].side === 'white' ? 1 : -1
  tries
    .map((t) => ({ ...t, was: sign * verdicts.get(t.fen)!.score, now: sign * verdicts.get(t.after)!.score }))
    .filter((t) => t.now >= 120 && t.now - t.was >= 70)
    .sort((a, b) => b.count - a.count || b.now - a.now)
    .forEach((t) => console.log(
      `${t.count}/${t.sample} ${t.path} [${t.san}] ${t.was} -> ${t.now}: ${verdicts.get(t.after)!.best}${covered.has(positionKey(t.after)) ? ' (covered)' : ''}`,
    ))
} else {
  const [side, length, ...rest] = args
  for (const start of rest.join(' ').split(',')) {
    console.log(`\n# ${start.trim()}`)
    const chess = new Chess()
    start.trim().split(/\s+/).forEach((san) => chess.move(san))
    if (command === 'tree') {
      const m = await askMasters(chess.fen())
      const v = (await evaluateAll([chess.fen()], 700)).get(chess.fen())!
      console.log(`club ${show(clubReplies(chess.fen()), 12)}\nmasters ${show(m.moves, 12)}\nengine ${v.score} ${v.best}`)
    } else {
      const steps: string[] = []
      while (chess.history().length < Number(length)) {
        const m = await askMasters(chess.fen())
        const club = clubReplies(chess.fen())
        const sample = club.reduce((n, [, c]) => n + c, 0)
        const yours = (chess.turn() === 'w') === (side === 'white')
        const inMasters = m.moves.find(([san]) => san === club[0]?.[0])?.[1] ?? 0
        const top = m.moves[0]?.[1] >= 5 ? m.moves[0][0] : undefined
        let pick = !yours && sample >= 10 && inMasters >= 5 ? club[0][0] : top
        let mark = ''
        if (!pick) {
          pick = (await evaluateAll([chess.fen()], 700)).get(chess.fen())!.best.split(' ')[0]
          mark = '~'
        }
        if (!pick) break
        steps.push(`${mark}${pick} (${show(m.moves, 3)}${sample >= 5 ? ` | club ${show(club, 4)}` : ''})`)
        chess.move(pick)
      }
      const v = (await evaluateAll([chess.fen()], 700)).get(chess.fen())!
      console.log(`${steps.join('  ')}\n= ${chess.history().join(' ')}\nengine ${v.score}`)
    }
  }
}
finish()
