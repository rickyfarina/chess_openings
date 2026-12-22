import { useEffect, useRef, useState } from 'react'
import { Board } from '../components/Board'
import { Middlegame, MomentCard } from '../components/Middlegame'
import { Scoresheet } from '../components/Scoresheet'
import { findOpening, isYourPly, moveLabel, type Line } from '../data'
import { judgeMove, moveSquares } from '../lib/drill'
import { recordResult, useProgress } from '../lib/progress'
import { dueLabel } from '../lib/schedule'

interface SessionProps {
  queue: Line[]
  back: string
  hideNames?: boolean
}

/** Runs one or more lines in a row. */
export function DrillSession({ queue, back, hideNames }: SessionProps) {
  const [index, setIndex] = useState(0)
  const [attempt, setAttempt] = useState(0)
  return (
    <Drill
      key={`${index}-${attempt}`}
      line={queue[index]}
      back={back}
      hideName={hideNames}
      position={queue.length > 1 ? `Line ${index + 1} of ${queue.length}` : undefined}
      onRepeat={() => setAttempt(attempt + 1)}
      onNext={index + 1 < queue.length ? () => setIndex(index + 1) : undefined}
    />
  )
}

interface DrillProps {
  line: Line
  back: string
  hideName?: boolean
  position?: string
  onRepeat: () => void
  onNext?: () => void
}

type Feedback = { tone: 'good' | 'bad' | 'info'; title: string; text?: string }

function Drill({ line, back, hideName, position, onRepeat, onNext }: DrillProps) {
  const [ply, setPly] = useState(0)
  const [missed, setMissed] = useState<ReadonlySet<number>>(new Set())
  const [help, setHelp] = useState<'none' | 'hint' | 'answer'>('none')
  const [feedback, setFeedback] = useState<Feedback>()
  const recorded = useRef(false)

  const done = ply === line.moves.length
  const yourTurn = !done && isYourPly(line, ply)
  const expected = line.moves[ply]
  const opening = findOpening(line.openingId)

  // The opponent answers after a short pause.
  useEffect(() => {
    if (done || yourTurn) return
    const timer = setTimeout(() => setPly(ply + 1), 450)
    return () => clearTimeout(timer)
  }, [ply, done, yourTurn])

  useEffect(() => {
    if (!done || recorded.current) return
    recorded.current = true
    recordResult(line.id, missed.size)
  }, [done, line.id, missed])

  const markMissed = () => setMissed((before) => new Set(before).add(ply))

  const showAnswer = (title: string) => {
    markMissed()
    setHelp('answer')
    setFeedback({ tone: 'bad', title, text: expected.note })
  }

  const onMove = (san: string) => {
    const verdict = judgeMove(line, ply, san)
    if (verdict.type === 'correct') {
      setFeedback({ tone: 'good', title: moveLabel(ply, san), text: expected.note })
      setHelp('none')
      setPly(ply + 1)
    } else if (verdict.type === 'other-line') {
      setFeedback({
        tone: 'info',
        title: `${san} is a good move`,
        text: `It belongs to ${verdict.names.join(' and ')}. This line goes another way, so try again. This doesn't count as a miss.`,
      })
    } else if (missed.has(ply)) {
      showAnswer(`The move is ${expected.san}`)
    } else {
      markMissed()
      setFeedback(
        verdict.type === 'known-mistake'
          ? { tone: 'bad', title: `${san} is a mistake here`, text: verdict.moment.why }
          : {
              tone: 'bad',
              title: `${san} isn't the move in this line`,
              text: 'Try once more. After that you will see the answer.',
            },
      )
    }
  }

  const onHint = () => {
    markMissed()
    setHelp('hint')
    setFeedback({ tone: 'info', title: 'Move the highlighted piece' })
  }

  const answer = yourTurn && help !== 'none' ? moveSquares(line.fens[ply], expected.san) : null

  return (
    <main className="workspace">
      <header>
        <a className="back" href={back}>{back === '#/' ? 'All openings' : opening?.name}</a>
        <h1>{hideName && !done ? 'Mixed drill' : line.name}</h1>
        <p className="meta">
          {[position, `You play ${line.side === 'white' ? 'White' : 'Black'}`]
            .filter(Boolean)
            .join(' · ')}
        </p>
      </header>

      <div className="board-column">
        <Board
          fen={line.fens[ply]}
          side={line.side}
          lastMove={ply > 0 ? moveSquares(line.fens[ply - 1], line.moves[ply - 1].san) : undefined}
          highlight={help === 'hint' ? answer?.from : undefined}
          arrows={
            done ? line.arrows : help === 'answer' && answer ? [answer.from + answer.to] : []
          }
          onMove={yourTurn ? onMove : undefined}
        />
        <div className="row controls">
          {done ? (
            <>
              <button type="button" className={`button ${onNext ? '' : 'primary'}`} onClick={onRepeat}>
                Drill again
              </button>
              {onNext ? (
                <button type="button" className="button primary" onClick={onNext}>Next line</button>
              ) : (
                <a className="button" href={back}>Finish</a>
              )}
            </>
          ) : (
            <>
              <button
                type="button"
                className="button"
                disabled={!yourTurn || help !== 'none'}
                onClick={onHint}
              >
                Hint
              </button>
              <button
                type="button"
                className="button"
                disabled={!yourTurn || help === 'answer'}
                onClick={() => showAnswer(`The move is ${expected.san}`)}
              >
                Show move
              </button>
            </>
          )}
        </div>
      </div>

      <div className="panel">
        {done ? (
          <Result line={line} missed={missed} />
        ) : (
          <div className={`note ${feedback?.tone ?? ''}`} aria-live="polite">
            {feedback ? (
              <>
                <h2>{feedback.title}</h2>
                {feedback.text && <p>{feedback.text}</p>}
              </>
            ) : (
              <p>Play your side from memory. Drag a piece, or tap it and then its square.</p>
            )}
          </div>
        )}
        {done && <Middlegame line={line} />}
        {done && <MomentCard line={line} />}
        <Scoresheet moves={line.moves.slice(0, ply)} current={ply - 1} missed={missed} />
      </div>
    </main>
  )
}

function Result({ line, missed }: { line: Line; missed: ReadonlySet<number> }) {
  const progress = useProgress()[line.id]
  const plies = [...missed].sort((a, b) => a - b)
  return (
    <div className={`note ${plies.length ? 'bad' : 'good'}`} aria-live="polite">
      <h2>
        {plies.length === 0
          ? 'Clean recall'
          : plies.length === 1
            ? '1 move to fix'
            : `${plies.length} moves to fix`}
      </h2>
      {plies.length > 0 && (
        <ul>
          {plies.map((ply) => (
            <li key={ply}>
              <strong>{moveLabel(ply, line.moves[ply].san)}</strong> {line.moves[ply].note}
            </li>
          ))}
        </ul>
      )}
      {progress && <p>Next review: {dueLabel(progress, Date.now())}.</p>}
    </div>
  )
}
