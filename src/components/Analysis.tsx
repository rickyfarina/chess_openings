import { Chess } from 'chess.js'
import { useEffect, useMemo, useState } from 'react'
import { moveLabel, type Line } from '../data'
import { moveSquares } from '../lib/drill'
import { analyse, type EngineLine } from '../lib/engine'
import { explain, gradeOf, lossOf, scoreLabel, toSans, type Grade } from '../lib/explain'
import { Board } from './Board'
import { Scoresheet } from './Scoresheet'

interface AnalysisProps {
  line: Line
  /** Moves from the start of the game; the last one is judged straight away. */
  start: string[]
  onClose: () => void
}

interface Review {
  played: EngineLine
  best: EngineLine
  /** The move of the line being studied, when a different move was played in its position. */
  book?: { san: string; line: EngineLine }
}

const TITLES: Record<Grade, string> = {
  best: 'is a good move',
  good: 'is playable, but not the best',
  inaccuracy: 'is an inaccuracy',
  mistake: 'is a mistake',
  blunder: 'is a blunder',
}

function positions(moves: string[]): string[] {
  const chess = new Chess()
  return [chess.fen(), ...moves.map((san) => (chess.move(san), chess.fen()))]
}

/** A board where any move can be tried, with the engine's verdict on the last one. */
export function Analysis({ line, start, onClose }: AnalysisProps) {
  const [moves, setMoves] = useState(start)
  const [at, setAt] = useState(start.length)
  const [result, setResult] = useState<{ key: string; review?: Review; candidates?: EngineLine[] }>()
  const [failed, setFailed] = useState(false)
  const [tries, setTries] = useState(0)

  const fens = useMemo(() => positions(moves), [moves])
  const fen = fens[at]
  const before = at > 0 ? fens[at - 1] : null
  const san = at > 0 ? moves[at - 1] : null
  const onBook = at > 0 && moves.slice(0, at - 1).every((move, i) => move === line.moves[i])
  const bookSan = onBook ? line.moves[at - 1] : undefined
  const over = useMemo(() => new Chess(fen).isGameOver(), [fen])

  // Results only count for the position they were worked out for.
  const key = moves.slice(0, at).join(' ')
  const { review = null, candidates = null } = result?.key === key ? result : {}

  useEffect(() => {
    // Braces matter: newer browsers return a promise here, which React would try to call.
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    const abort = new AbortController()
    const { signal } = abort
    setFailed(false)
    const run = async () => {
      let judged: Review | undefined
      if (before && san) {
        const uciOf = (move: string) => new Chess(before).move(move).lan
        const top = await analyse(before, signal, { count: 3 })
        const look = async (uci: string) =>
          top.find((l) => l.pv[0] === uci) ?? (await analyse(before, signal, { only: uci }))[0]
        const played = await look(uciOf(san))
        const book = bookSan && bookSan !== san
          ? { san: bookSan, line: await look(uciOf(bookSan)) }
          : undefined
        // A move searched on its own can come out ahead of the general search.
        const best = [played, ...(book ? [book.line] : []), ...top]
          .reduce((a, b) => (b.cp > a.cp ? b : a), top[0])
        judged = { played, best, book }
        setResult({ key, review: judged })
      }
      const found = over ? [] : await analyse(fen, signal, { count: 3 })
      if (!signal.aborted) setResult({ key, review: judged, candidates: found })
    }
    run().catch(() => {
      if (!signal.aborted) setFailed(true)
    })
    return () => abort.abort()
  }, [key, fen, before, san, bookSan, over, tries])

  const go = (to: number) => setAt(Math.min(moves.length, Math.max(0, to)))
  /** Plays moves on from an earlier point, dropping whatever followed it. */
  const playFrom = (ply: number, sans: string[]) => {
    if (sans.every((move, i) => moves[ply + i] === move)) {
      setAt(ply + sans.length)
      return
    }
    setMoves([...moves.slice(0, ply), ...sans])
    setAt(ply + sans.length)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === 'ArrowRight') go(at + 1)
      else if (e.key === 'ArrowLeft') go(at - 1)
      else if (e.key === 'Escape') onClose()
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const turn = at % 2 ? 'b' : 'w'
  const top = candidates?.[0]?.pv[0]

  return (
    <main className="workspace">
      <header>
        <button type="button" className="back" onClick={onClose}>Back to the line</button>
        <h1>Analysis</h1>
      </header>

      <div className="board-column">
        <Board
          fen={fen}
          side={line.side}
          mover={turn === 'w' ? 'white' : 'black'}
          lastMove={before && san ? moveSquares(before, san) : undefined}
          arrows={top ? [top.slice(0, 4)] : []}
          onMove={(move) => playFrom(at, [move])}
        />
        <div className="row controls">
          <button type="button" className="button" disabled={at === 0} onClick={() => go(at - 1)}>
            Back
          </button>
          <button
            type="button"
            className="button"
            disabled={at === moves.length}
            onClick={() => go(at + 1)}
          >
            Next
          </button>
        </div>
      </div>

      <div className="panel">
        {failed && (
          <div className="note bad" role="alert">
            <h2>The engine didn't load</h2>
            <p>It needs a connection the first time you use it.</p>
            <button type="button" className="button small" onClick={() => setTries(tries + 1)}>
              Try again
            </button>
          </div>
        )}
        {!failed && before && san && (
          <Verdict
            fen={before}
            ply={at - 1}
            san={san}
            bookSan={bookSan}
            review={review}
            onPlay={(sans) => playFrom(at - 1, sans)}
          />
        )}
        {!failed && (
          <section className="candidates">
            <h2>Best moves for {turn === 'w' ? 'White' : 'Black'}</h2>
            {over ? (
              <p>The game is over.</p>
            ) : candidates ? (
              <ul>
                {candidates.map((candidate) => (
                  <li key={candidate.pv[0]}>
                    <span className="score">{scoreLabel(candidate, turn)}</span>
                    <Sequence
                      sans={toSans(fen, candidate.pv.slice(0, 6))}
                      ply={at}
                      onPlay={(sans) => playFrom(at, sans)}
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="meta">Thinking…</p>
            )}
          </section>
        )}
        <Scoresheet moves={moves} current={at - 1} onSelect={(ply) => setAt(ply + 1)} />
      </div>
    </main>
  )
}

interface VerdictProps {
  fen: string
  ply: number
  san: string
  bookSan?: string
  review: Review | null
  onPlay: (sans: string[]) => void
}

function Verdict({ fen, ply, san, bookSan, review, onPlay }: VerdictProps) {
  const label = moveLabel(ply, san)
  if (!review) {
    return (
      <div className="note" aria-live="polite">
        <h2>{label}</h2>
        <p className="meta">Thinking…</p>
      </div>
    )
  }
  const { played, best, book } = review
  const turn = ply % 2 ? 'b' : 'w'
  const grade = gradeOf(lossOf(played, best))
  const sound = grade === 'best'
  const reasons = sound ? [] : explain({ fen, ply, played, best })
  const bestSan = toSans(fen, best.pv.slice(0, 1))[0]
  const tone = sound ? 'good' : grade === 'good' ? 'info' : 'bad'

  return (
    <div className={`note ${tone}`} aria-live="polite">
      <h2>{label} {TITLES[grade]}</h2>
      <p>
        <span className="score">{scoreLabel(played, turn)}</span> after {san}
        {bestSan !== san && <>, <span className="score">{scoreLabel(best, turn)}</span> after {bestSan}</>}
        {book && book.san !== bestSan && (
          <>, <span className="score">{scoreLabel(book.line, turn)}</span> after {book.san}, the line's move</>
        )}
        .
      </p>
      {book && book.san === bestSan && !sound && <p>{book.san} is the line's move.</p>}
      {bookSan === san && <p>It's the line's move.</p>}
      {!sound && (
        <ul>
          {(reasons.length ? reasons : ['No single reason stands out. The moves below show how it gets worse.'])
            .map((reason) => <li key={reason}>{reason}</li>)}
        </ul>
      )}
      <h3>What happens next</h3>
      <Sequence
        sans={toSans(fen, played.pv.slice(0, 10))}
        ply={ply}
        onPlay={onPlay}
      />
      {!sound && (
        <>
          <h3>Better</h3>
          <Sequence sans={toSans(fen, best.pv.slice(0, 8))} ply={ply} onPlay={onPlay} />
        </>
      )}
    </div>
  )
}

/** Moves in a row; tapping one plays up to it. */
function Sequence({ sans, ply, onPlay }: { sans: string[]; ply: number; onPlay: (sans: string[]) => void }) {
  return (
    <div className="sequence">
      {sans.map((san, i) => (
        <button key={i} type="button" onClick={() => onPlay(sans.slice(0, i + 1))}>
          {i === 0 || (ply + i) % 2 === 0 ? moveLabel(ply + i, san) : san}
        </button>
      ))}
    </div>
  )
}
