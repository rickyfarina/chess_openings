import { Chess } from 'chess.js'
import { useEffect, useMemo, useState } from 'react'
import { Analysis } from '../components/Analysis'
import { Board } from '../components/Board'
import { MomentCard, Plans } from '../components/Middlegame'
import { Scoresheet } from '../components/Scoresheet'
import { findOpening, moveLabel, type Line } from '../data'
import { moveSquares } from '../lib/drill'

export function Learn({ line }: { line: Line }) {
  /** Number of half-moves played: 0 is the starting position. */
  const [step, setStep] = useState(0)
  /** Position within the critical moment while it is being shown, else null. */
  const [aside, setAside] = useState<number | null>(null)

  const moment = line.moment
  const momentPly = moment
    ? line.moves.findIndex((m, i) => moveLabel(i, m) === moment.at)
    : -1
  const momentTrack = useMemo(() => {
    if (!moment) return { sans: [], fens: [] }
    const chess = new Chess(line.fens[momentPly])
    const sans = [moment.san, ...moment.then]
    return { sans, fens: [chess.fen(), ...sans.map((san) => (chess.move(san), chess.fen()))] }
  }, [line, moment, momentPly])

  /** Moves on the analysis board while it is open, else null. */
  const [analysing, setAnalysing] = useState<string[] | null>(null)

  const inMoment = aside !== null
  const fens = inMoment ? momentTrack.fens : line.fens
  const at = inMoment ? aside : step
  const last = fens.length - 1
  const go = (to: number) => (inMoment ? setAside : setStep)(Math.min(last, Math.max(0, to)))

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (analysing || e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === 'ArrowRight') go(at + 1)
      else if (e.key === 'ArrowLeft') go(at - 1)
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const san = at > 0 ? (inMoment ? momentTrack.sans[at - 1] : line.moves[at - 1]) : null
  const ply = inMoment ? momentPly + at - 1 : at - 1
  const finished = !inMoment && step === last
  const played = inMoment
    ? [...line.moves.slice(0, momentPly), ...momentTrack.sans.slice(0, at)]
    : line.moves.slice(0, at)

  if (analysing) {
    return <Analysis line={line} start={analysing} onClose={() => setAnalysing(null)} />
  }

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
          mover={played.length % 2 ? 'black' : 'white'}
          onMove={(move) => {
            const next = inMoment ? momentTrack.sans[at] : line.moves[at]
            if (move === next) go(at + 1)
            else setAnalysing([...played, move])
          }}
        />
        <div className="row controls">
          <button type="button" className="button" disabled={at === 0} onClick={() => go(at - 1)}>
            Back
          </button>
          {finished ? (
            <a className="button primary" href={`#/drill/${line.id}`}>Drill</a>
          ) : (
            <button
              type="button"
              className="button primary"
              disabled={at === last}
              onClick={() => go(at + 1)}
            >
              Next
            </button>
          )}
          <button type="button" className="button" onClick={() => setAnalysing(played)}>
            Analyse
          </button>
        </div>
      </div>

      <div className="panel">
        <p className="sr-only" aria-live="polite">{san && moveLabel(ply, san)}</p>
        {inMoment && moment && (
          <div className="note">
            <h2>{san ? moveLabel(ply, san) : `Before ${moment.at}`}</h2>
            <p>{moment.why}</p>
          </div>
        )}

        {inMoment ? (
          <button type="button" className="button" onClick={() => setAside(null)}>
            Back to the line
          </button>
        ) : (
          <>
            {finished && <Plans line={line} />}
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
