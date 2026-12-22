import { Chess } from 'chess.js'
import { findOpening, isYourPly, moveLabel, type Line, type Moment } from '../data'

/** Same position regardless of how it was reached (ignores the move counters). */
const positionKey = (fen: string) => fen.split(' ').slice(0, 4).join(' ')

export type Verdict =
  | { type: 'correct' }
  /** Good move, but it belongs to other lines of this opening. Not an error. */
  | { type: 'other-line'; names: string[] }
  /** A mistake the content specifically explains. */
  | { type: 'known-mistake'; moment: Moment }
  | { type: 'wrong' }

export function judgeMove(line: Line, ply: number, san: string): Verdict {
  if (line.moves[ply]?.san === san) return { type: 'correct' }

  const moment = line.moment
  if (
    moment?.kind === 'avoid' &&
    moment.san === san &&
    moment.at === moveLabel(ply, line.moves[ply].san)
  ) {
    return { type: 'known-mistake', moment }
  }

  const here = positionKey(line.fens[ply])
  const names = (findOpening(line.openingId)?.lines ?? [])
    .filter((other) => other.id !== line.id)
    .filter((other) =>
      other.fens.some((fen, i) => positionKey(fen) === here && other.moves[i]?.san === san),
    )
    .map((other) => other.name)
  return names.length ? { type: 'other-line', names } : { type: 'wrong' }
}

/** Tries a board move. Returns its notation, or null when it is illegal. */
export function toSan(fen: string, from: string, to: string): string | null {
  try {
    return new Chess(fen).move({ from, to, promotion: 'q' }).san
  } catch {
    return null
  }
}

export function moveSquares(fen: string, san: string): { from: string; to: string } {
  const { from, to } = new Chess(fen).move(san)
  return { from, to }
}

export const legalTargets = (fen: string, square: string): string[] =>
  new Chess(fen).moves({ square: square as never, verbose: true }).map((m) => m.to)

/** First ply at or after `ply` that the trained side has to play, or the line's end. */
export function nextYourPly(line: Line, ply: number): number {
  let i = ply
  while (i < line.moves.length && !isYourPly(line, i)) i++
  return i
}
