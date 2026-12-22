import { useEffect, useRef } from 'react'
import type { Move } from '../data'

interface ScoresheetProps {
  moves: Move[]
  /** Highlighted half-move, if any. */
  current?: number
  /** Half-moves missed during a drill, marked in red pen. */
  missed?: ReadonlySet<number>
  onSelect?: (ply: number) => void
}

/** The move list, laid out like a tournament scoresheet. */
export function Scoresheet({ moves, current, missed, onSelect }: ScoresheetProps) {
  const box = useRef<HTMLDivElement>(null)

  // Scroll only this list, never the page: on a phone the board must stay put.
  useEffect(() => {
    const cell = box.current?.querySelector<HTMLElement>('[aria-current]')
    if (box.current && cell) {
      box.current.scrollTop = cell.offsetTop - box.current.clientHeight / 2
    }
  }, [current, moves.length])

  const cell = (ply: number) => {
    const move = moves[ply]
    if (!move) return <td />
    const marks = {
      'aria-current': ply === current ? ('step' as const) : undefined,
      className: missed?.has(ply) ? 'missed' : undefined,
    }
    return (
      <td>
        {onSelect ? (
          <button type="button" {...marks} onClick={() => onSelect(ply)}>
            {move.san}
          </button>
        ) : (
          <span {...marks}>{move.san}</span>
        )}
      </td>
    )
  }

  return (
    <div className="scoresheet" ref={box}>
      <table>
        <thead>
          <tr>
            <th scope="col"><span className="sr-only">Move</span></th>
            <th scope="col">White</th>
            <th scope="col">Black</th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: Math.ceil(moves.length / 2) }, (_, i) => (
            <tr key={i}>
              <th scope="row">{i + 1}</th>
              {cell(i * 2)}
              {cell(i * 2 + 1)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
