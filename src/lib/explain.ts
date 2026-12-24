import { Chess, type Color, type PieceSymbol, type Square } from 'chess.js'
import { moveLabel } from '../data'
import type { EngineLine } from './engine'

export type Grade = 'best' | 'good' | 'inaccuracy' | 'mistake' | 'blunder'

/** Winning chances from -1 to 1, so that half a pawn counts for less when the game is already decided. */
const chances = (cp: number) => 2 / (1 + Math.exp(-0.00368208 * cp)) - 1

export const lossOf = (played: EngineLine, best: EngineLine) =>
  Math.max(0, chances(best.cp) - chances(played.cp))

export function gradeOf(loss: number): Grade {
  if (loss < 0.04) return 'best'
  if (loss < 0.1) return 'good'
  if (loss < 0.2) return 'inaccuracy'
  return loss < 0.3 ? 'mistake' : 'blunder'
}

/** The score as chess sites write it, from White's side: "+0.4", "-1.2", "M5". */
export function scoreLabel(line: EngineLine, turn: Color): string {
  const sign = turn === 'w' ? 1 : -1
  if (line.mate !== undefined) return `${line.mate * sign < 0 ? '-' : ''}M${Math.abs(line.mate)}`
  const pawns = ((line.cp * sign) / 100).toFixed(1)
  return pawns === '0.0' || pawns === '-0.0' ? '0.0' : pawns.startsWith('-') ? pawns : `+${pawns}`
}

export function toSans(fen: string, pv: string[]): string[] {
  const chess = new Chess(fen)
  return pv.map((uci) => chess.move(uci).san)
}

const NAMES: Record<PieceSymbol, string> = {
  p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king',
}
const VALUES: Record<PieceSymbol, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 }
const HOMES: Record<Color, Record<string, PieceSymbol>> = {
  w: { b1: 'n', g1: 'n', c1: 'b', f1: 'b' },
  b: { b8: 'n', g8: 'n', c8: 'b', f8: 'b' },
}
const other = (color: Color): Color => (color === 'w' ? 'b' : 'w')
const nameOf = (color: Color) => (color === 'w' ? 'White' : 'Black')

type Counts = Record<PieceSymbol, number>

interface Facts {
  counts: Record<Color, Counts>
  /** Files holding more than one pawn, per side. */
  doubled: Record<Color, string[]>
  isolated: Record<Color, string[]>
  /** Knights and bishops still on their starting squares. */
  undeveloped: Record<Color, number>
  /** Can still castle, or has castled. */
  kingSafe: Record<Color, boolean>
}

function factsOf(chess: Chess, castled: Record<Color, boolean>): Facts {
  const counts = { w: { p: 0, n: 0, b: 0, r: 0, q: 0, k: 0 }, b: { p: 0, n: 0, b: 0, r: 0, q: 0, k: 0 } }
  const files: Record<Color, string[]> = { w: [], b: [] }
  for (const piece of chess.board().flat()) {
    if (!piece) continue
    counts[piece.color][piece.type]++
    if (piece.type === 'p') files[piece.color].push(piece.square[0])
  }
  const each = <T>(of: (color: Color) => T): Record<Color, T> => ({ w: of('w'), b: of('b') })
  const near = (file: string, step: number) => String.fromCharCode(file.charCodeAt(0) + step)
  return {
    counts,
    doubled: each((c) => [...new Set(files[c].filter((f, i) => files[c].indexOf(f) !== i))]),
    isolated: each((c) =>
      [...new Set(files[c])].filter((f) => !files[c].includes(near(f, -1)) && !files[c].includes(near(f, 1))),
    ),
    undeveloped: each((c) =>
      Object.entries(HOMES[c]).filter(([square, type]) => {
        const piece = chess.get(square as Square)
        return piece?.color === c && piece.type === type
      }).length,
    ),
    kingSafe: each((c) => {
      const rights = chess.getCastlingRights(c)
      return castled[c] || rights.k || rights.q
    }),
  }
}

/** Follows best play and describes the last position in it with no exchange under way. */
function outcome(fen: string, pv: string[]): Facts {
  const chess = new Chess(fen)
  const castled = { w: false, b: false }
  let settled = factsOf(chess, castled)
  let pending: Facts | null = null
  for (const uci of pv.slice(0, 13)) {
    const move = chess.move(uci)
    const loud = move.isCapture() || move.isPromotion()
    if (pending && !loud) settled = pending
    if (move.isKingsideCastle() || move.isQueensideCastle()) castled[move.color] = true
    pending = loud || chess.inCheck() ? null : factsOf(chess, castled)
  }
  return settled
}

const worth = (counts: Counts) =>
  (Object.keys(VALUES) as PieceSymbol[]).reduce((sum, p) => sum + VALUES[p] * counts[p], 0)

/** Material won by a side since the start, in pawns. */
const swing = (before: Facts, after: Facts, side: Color) =>
  worth(after.counts[side]) - worth(before.counts[side]) -
  (worth(after.counts[other(side)]) - worth(before.counts[other(side)]))

/** "a knight for a pawn": what `side` gives up between two positions, and what it gets. */
function trade(before: Facts, after: Facts, side: Color): string {
  const lost = (color: Color, p: PieceSymbol) => Math.max(0, before.counts[color][p] - after.counts[color][p])
  const list = (color: Color) => {
    const parts: string[] = []
    // A knight and a bishop are an even trade.
    let spareMinors = lost(other(color), 'n') + lost(other(color), 'b')
    for (const p of ['q', 'r', 'b', 'n', 'p'] as PieceSymbol[]) {
      let n = lost(color, p)
      if (p === 'b' || p === 'n') {
        const cancelled = Math.min(n, spareMinors)
        spareMinors -= cancelled
        n -= cancelled
      } else {
        n = Math.max(0, n - lost(other(color), p))
      }
      if (n === 1) parts.push(`a ${NAMES[p]}`)
      else if (n > 1) parts.push(`${['two', 'three'][n - 2] ?? n} ${NAMES[p]}s`)
    }
    return parts.join(', ').replace(/, ([^,]*)$/, ' and $1')
  }
  const given = list(side)
  const got = list(other(side))
  return got ? `${given} for ${got}` : given
}

export interface Question {
  /** Position before the move. */
  fen: string
  /** Half-moves played before it. */
  ply: number
  played: EngineLine
  best: EngineLine
}

/**
 * Says what is wrong with a move, by comparing where best play leads after it
 * and after the better move. Every statement is read off those two positions.
 */
export function explain({ fen, ply, played, best }: Question): string[] {
  const start = new Chess(fen)
  const me = start.turn()
  const them = other(me)
  const rights = start.getCastlingRights(me)
  const [san, reply] = toSans(fen, played.pv.slice(0, 2))
  const [bestSan] = toSans(fen, best.pv.slice(0, 1))
  const reasons: string[] = []

  if (played.mate !== undefined && played.mate < 0) {
    return [`${nameOf(them)} mates in ${Math.abs(played.mate)}.`]
  }
  if (best.mate !== undefined && best.mate > 0) {
    return [`${bestSan} mates in ${best.mate}.`]
  }

  const before = factsOf(start, { w: false, b: false })
  const after = outcome(fen, played.pv)
  const wanted = outcome(fen, best.pv)
  const mine = swing(before, after, me)
  const could = swing(before, wanted, me)
  const lost = trade(before, after, me)
  const missed = trade(before, wanted, them)
  if (mine <= -1 && mine < could && lost) {
    reasons.push(`${nameOf(me)} loses ${lost}.`)
    // Losing a piece is the whole story; pawn structure would only be noise.
    if (could - mine >= 2) return reasons
  } else if (could >= 1 && could > mine && missed && lossOf(played, best) >= 0.1) {
    const behind = worth(before.counts[me]) < worth(before.counts[them])
    reasons.push(`${san} misses a chance: ${bestSan} wins ${behind ? 'back ' : ''}${missed}.`)
  }

  // The reply hits the piece that just moved, and it has to move again.
  if (played.pv.length >= 3) {
    const chess = new Chess(fen)
    const move = chess.move(played.pv[0])
    const answer = chess.move(played.pv[1])
    if (
      move.piece !== 'p' && played.pv[2].startsWith(move.to) && !answer.isCapture() &&
      chess.attackers(move.to, them).includes(answer.to)
    ) {
      reasons.push(`${moveLabel(ply + 1, reply)} attacks the ${NAMES[move.piece]}, which has to move again.`)
    }
  }

  if ((rights.k || rights.q) && !after.kingSafe[me] && wanted.kingSafe[me]) {
    reasons.push(`${nameOf(me)} can no longer castle.`)
  }
  const fresh = (kind: 'doubled' | 'isolated') =>
    after[kind][me].filter((f) => !before[kind][me].includes(f) && !wanted[kind][me].includes(f))
  if (fresh('doubled').length) {
    reasons.push(`${nameOf(me)} gets doubled pawns on the ${fresh('doubled')[0]}-file.`)
  } else if (fresh('isolated').length) {
    reasons.push(`${nameOf(me)} gets an isolated ${fresh('isolated')[0]}-pawn.`)
  }
  if (after.counts[me].b < 2 && wanted.counts[me].b === 2 && after.counts[them].b === 2) {
    reasons.push(`${nameOf(them)} keeps both bishops and ${nameOf(me)} doesn't.`)
  }
  const lead = (facts: Facts) => facts.undeveloped[me] - facts.undeveloped[them]
  if (lead(after) >= 1 && lead(after) - lead(wanted) >= 1) {
    reasons.push(`${nameOf(them)} gets ahead in development.`)
  }
  return reasons.slice(0, 3)
}
