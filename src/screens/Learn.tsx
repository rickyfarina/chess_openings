import { Chess } from 'chess.js'
import { useEffect, useMemo, useState } from 'react'
import { Board } from '../components/Board'
import { Middlegame, MomentCard } from '../components/Middlegame'
import { Scoresheet } from '../components/Scoresheet'
import { findOpening, isYourPly, moveLabel, type Line } from '../data'
import { moveSquares } from '../lib/drill'

export function Learn({ line }: { line: Line }) {
  /** Number of half-moves played: 0 is the starting position. */
  const [step, setStep] = useState(0)
  /** Position within the critical moment while it is being shown, else null. */
  const [aside, setAside] = useState<number | null>(null)

  const moment = line.moment
  const momentPly = moment
    ? line.moves.findIndex((m, i) => moveLabel(i, m.san) === moment.at)
    : -1
  const momentTrack = useMemo(() => {
    if (!moment) return { sans: [], fens: [] }
    const chess = new Chess(line.fens[momentPly])
    const sans = [moment.san, ...moment.then]
    return { sans, fens: [chess.fen(), ...sans.map((san) => (chess.move(san), chess.fen()))] }
  }, [line, moment, momentPly])

  const inMoment = aside !== null
  const fens = inMoment ? momentTrack.fens : line.fens
  const at = inMoment ? aside : step
  const last = fens.length - 1
  const go = (to: number) => (inMoment ? setAside : setStep)(Math.min(last, Math.max(0, to)))

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === 'ArrowRight') go(at + 1)
      else if (e.key === 'ArrowLeft') go(at - 1)
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const san = at > 0 ? (inMoment ? momentTrack.sans[at - 1] : line.moves[at - 1].san) : null
  const ply = inMoment ? momentPly + at - 1 : at - 1
  const finished = !inMoment && step === last

  return (
    <main className="workspace">
      <header>
        <a className="back" href={`#/opening/${line.openingId}`}>
          {findOpening(line.openingId)?.name}
        </a>
        <h1>{line.name}</h1>
      </header>

      <div className="board-column">
        <Board
          fen={fens[at]}
          side={line.side}
          lastMove={san ? moveSquares(fens[at - 1], san) : undefined}
          arrows={finished ? line.arrows : []}
        />
        <div className="row controls">
          <button type="button" className="button" disabled={at === 0} onClick={() => go(at - 1)}>
            Back
          </button>
          {finished ? (
            <a className="button primary" href={`#/drill/${line.id}`}>Play it from memory</a>
          ) : (
            <button
              type="button"
              className="button primary"
              disabled={at === last}
              onClick={() => go(at + 1)}
            >
              {at === 0 && !inMoment ? 'Start' : 'Next move'}
            </button>
          )}
        </div>
      </div>

      <div className="panel">
        <div className="note" aria-live="polite">
          {san ? (
            <>
              <h2>{moveLabel(ply, san)}</h2>
              {!inMoment && (
                <p>
                  {line.moves[ply].note ??
                    (isYourPly(line, ply) ? 'Completes the set-up.' : "Your opponent's move.")}
                </p>
              )}
            </>
          ) : inMoment ? (
            <h2>Before {moment?.at}</h2>
          ) : (
            <p>{line.summary}</p>
          )}
          {inMoment && moment && <p>{moment.why}</p>}
        </div>

        {inMoment ? (
          <button type="button" className="button" onClick={() => setAside(null)}>
            Return to the main line
          </button>
        ) : (
          <>
            {finished && <Middlegame line={line} />}
            {(finished || step === momentPly + 1) && (
              <MomentCard line={line} onPlay={() => setAside(1)} />
            )}
            <Scoresheet moves={line.moves} current={step - 1} onSelect={(p) => setStep(p + 1)} />
          </>
        )}
      </div>
    </main>
  )
}
