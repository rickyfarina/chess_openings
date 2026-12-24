import { useState, type CSSProperties } from 'react'
import { Chessboard, defaultPieces } from 'react-chessboard'
import { legalTargets, toSan } from '../lib/drill'
import type { Side } from '../data'

const LIGHT = '#e9ecd8'
const DARK = '#6b9478'

interface BoardProps {
  fen: string
  side: Side
  /** Squares of the last move played. */
  lastMove?: { from: string; to: string }
  /** e.g. "d3d4" */
  arrows?: string[]
  /** Square to point out, for hints. */
  highlight?: string
  /** When set, pieces can be moved: the trained side's, or those of `mover`. */
  onMove?: (san: string) => void
  mover?: Side
}

const reducedMotion =
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

export function Board({ fen, side, lastMove, arrows = [], highlight, onMove, mover = side }: BoardProps) {
  const [picked, setPicked] = useState<{ square: string; fen: string } | null>(null)
  // A selection only counts for the position it was made in.
  const selected = onMove && picked?.fen === fen ? picked.square : null
  const own = mover === 'white' ? 'w' : 'b'

  const attempt = (from: string, to: string) => {
    const san = toSan(fen, from, to)
    setPicked(null)
    if (san) onMove?.(san)
  }

  const styles: Record<string, CSSProperties> = {}
  const tint = (square: string, color: string) => {
    styles[square] = { ...styles[square], boxShadow: `inset 0 0 0 100px ${color}` }
  }
  if (lastMove) {
    tint(lastMove.from, 'rgb(218 178 40 / 0.38)')
    tint(lastMove.to, 'rgb(218 178 40 / 0.52)')
  }
  if (highlight) tint(highlight, 'rgb(38 84 184 / 0.5)')
  if (selected) {
    tint(selected, 'rgb(38 84 184 / 0.42)')
    for (const target of legalTargets(fen, selected)) {
      styles[target] = {
        ...styles[target],
        backgroundImage: 'radial-gradient(circle, rgb(23 32 27 / 0.38) 17%, transparent 19%)',
      }
    }
  }

  return (
    <div className="board">
      <Chessboard
        options={{
          id: 'main',
          position: fen,
          boardOrientation: side,
          squareStyles: styles,
          lightSquareStyle: { backgroundColor: LIGHT },
          darkSquareStyle: { backgroundColor: DARK },
          lightSquareNotationStyle: { color: '#3f6650' },
          darkSquareNotationStyle: { color: '#f4f6ea' },
          arrows: arrows.map((a) => ({
            startSquare: a.slice(0, 2),
            endSquare: a.slice(2, 4),
            color: '#2654b8',
          })),
          allowDrawingArrows: false,
          showAnimations: !reducedMotion,
          animationDurationInMs: 180,
          allowDragging: !!onMove,
          allowDragOffBoard: false,
          canDragPiece: ({ piece }) => piece.pieceType.startsWith(own),
          onPieceDrop: ({ sourceSquare, targetSquare }) => {
            if (targetSquare && targetSquare !== sourceSquare) attempt(sourceSquare, targetSquare)
            // The position comes from `fen`, so a rejected move snaps back by itself.
            return false
          },
          onSquareClick: ({ piece, square }) => {
            if (!onMove) return
            if (piece?.pieceType.startsWith(own)) {
              setPicked(selected === square ? null : { square, fen })
            } else if (selected) {
              attempt(selected, square)
            }
          },
        }}
      />
    </div>
  )
}

/** Small static picture of a position, for lists. */
export function MiniBoard({ fen, side }: { fen: string; side: Side }) {
  let squares = fen
    .split(' ')[0]
    .replaceAll('/', '')
    .replace(/\d/g, (n) => ' '.repeat(Number(n)))
    .split('')
    .map((piece, i) => ({ piece, dark: (Math.floor(i / 8) + i) % 2 === 1 }))
  if (side === 'black') squares = squares.reverse()

  return (
    <div className="mini-board" aria-hidden="true">
      {squares.map(({ piece, dark }, i) => {
        const Piece =
          piece !== ' ' &&
          defaultPieces[(piece === piece.toUpperCase() ? 'w' : 'b') + piece.toUpperCase()]
        return (
          <div key={i} style={{ background: dark ? DARK : LIGHT }}>
            {Piece && <Piece />}
          </div>
        )
      })}
    </div>
  )
}
