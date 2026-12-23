/**
 * Helps decide which lines to add.
 *
 *   npm run explore -- gaps italian
 *     Replies club players choose that no line on the site covers yet.
 *   npm run explore -- mistakes italian
 *     Bad moves club players make in positions the lines reach: how often you will meet
 *     them, what they cost, and Stockfish's answer. "covered" means a line plays it.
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
import { askClub, askMasters, evaluateAll, finish, positionKey } from './shared'

const [command, ...args] = process.argv.slice(2)
const show = (list: [string, number][], n = 6) => list.slice(0, n).map(([m, c]) => `${m}:${c}`).join(' ')
const percent = (chance: number) => `${(100 * chance).toPrecision(2)}%`
const after = (fen: string, san: string) => {
  const chess = new Chess(fen)
  chess.move(san)
  return chess.fen()
}

interface Spot {
  fen: string
  path: string[]
  /** How often you get here if you always follow the most common line that applies. */
  chance: number
}

/** Follows the opening's lines against everything club players do. */
async function meet(id: string) {
  const { everyLine, lines, side } = findOpening(id)!
  let start = 0
  while (lines.every((l) => l.fens[start + 1] === lines[0].fens[start + 1])) start++
  const answers = new Map<string, string>()
  const covered = new Set<string>()
  for (const line of [...lines].sort((a, b) => b.frequency - a.frequency)) {
    line.fens.forEach((fen, ply) => {
      covered.add(positionKey(fen))
      if (line.moves[ply] && isYourPly(line, ply) && !answers.has(positionKey(fen))) {
        answers.set(positionKey(fen), line.moves[ply])
      }
    })
  }
  const punished = new Set(everyLine.flatMap((l) => l.fens.map(positionKey)))
  const replies: (Spot & { san: string; share: number; next: string; covered: boolean })[] = []
  /** The chance of still being in the lines after each of your moves. */
  const known: number[] = []
  let spots: Spot[] = [{ fen: lines[0].fens[start], path: lines[0].moves.slice(0, start), chance: 1 }]
  while (spots.length) {
    const found = new Map<string, Spot>()
    const add = (fen: string, path: string[], chance: number) => {
      const same = found.get(positionKey(fen))
      if (same) same.chance += chance
      else found.set(positionKey(fen), { fen, path, chance })
    }
    for (const { fen, path, chance } of spots) {
      if ((path.length % 2 === 0) === (side === 'white')) {
        const answer = answers.get(positionKey(fen))
        const move = Math.floor(path.length / 2) + 1
        known[move] = (known[move] ?? 0) + chance
        if (answer) add(after(fen, answer), [...path, answer], chance)
      } else if (chance > 0.002) {
        const { games, moves } = await askClub(fen)
        for (const [san, count] of moves) {
          const next = after(fen, san)
          const share = count / games
          const isCovered = covered.has(positionKey(next))
          replies.push({ fen, path, chance, san, share, next, covered: isCovered || punished.has(positionKey(next)) })
          if (isCovered) add(next, [...path, san], chance * share)
        }
      }
    }
    spots = [...found.values()]
  }
  return { replies, known, side }
}

if (command === 'gaps') {
  const { replies, known } = await meet(args[0])
  console.log(`Still in the lines when it is your turn: ${known.map((k, move) => `move ${move} ${Math.round(100 * k)}%`).filter(Boolean).join(', ')}`)
  replies.filter((r) => !r.covered && r.chance * r.share >= 0.005)
    .sort((a, b) => b.chance * b.share - a.chance * a.share)
    .forEach((r) => console.log(`${percent(r.chance * r.share)} ${r.path.join(' ')} [${r.san}]`))
} else if (command === 'mistakes') {
  const { replies, side } = await meet(args[0])
  const tries = replies.filter((r) => r.chance * r.share >= 0.001 && r.share >= 0.01)
  const verdicts = await evaluateAll(tries.flatMap((t) => [t.fen, t.next]), 400)
  const sign = side === 'white' ? 1 : -1
  tries
    .map((t) => ({ ...t, was: sign * verdicts.get(t.fen)!.score, now: sign * verdicts.get(t.next)!.score }))
    .filter((t) => t.now >= 110 && t.now - t.was >= 60)
    .sort((a, b) => b.chance * b.share - a.chance * a.share)
    .forEach((t) => console.log(
      `${percent(t.chance * t.share)} (${percent(t.share)} of replies) ${t.path.join(' ')} [${t.san}] ${t.was} -> ${t.now}: ${verdicts.get(t.next)!.best}${t.covered ? ' (covered)' : ''}`,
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
      console.log(`club ${show((await askClub(chess.fen())).moves, 12)}\nmasters ${show(m.moves, 12)}\nengine ${v.score} ${v.best}`)
    } else {
      const steps: string[] = []
      while (chess.history().length < Number(length)) {
        const m = await askMasters(chess.fen())
        const { moves: club, games: sample } = await askClub(chess.fen())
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
