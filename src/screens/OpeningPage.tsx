import type { Opening } from '../data'
import { useProgress } from '../lib/progress'
import { dueLabel, statusOf } from '../lib/schedule'

export function OpeningPage({ opening }: { opening: Opening }) {
  const progress = useProgress()
  const now = Date.now()

  return (
    <main className="page">
      <a className="back" href="#/">All openings</a>
      <h1>{opening.name}</h1>
      <p className="meta">
        You play {opening.side === 'white' ? 'White' : 'Black'} · ECO {opening.eco}
      </p>
      <p className="lead">{opening.overview}</p>

      <section>
        <h2>Lines</h2>
        <ul className="lines">
          {opening.lines.map((line) => {
            const p = progress[line.id]
            return (
              <li key={line.id}>
                <div>
                  <h3>
                    <i className={`pip ${statusOf(p)}`} aria-hidden="true" /> {line.name}
                  </h3>
                  <p>{line.summary}</p>
                  <p className="meta">
                    {line.kind === 'main' ? 'Main line' : 'Sideline'} ·{' '}
                    {Math.ceil(line.moves.length / 2)} moves · {p ? dueLabel(p, now) : 'not started'}
                  </p>
                </div>
                <div className="row">
                  <a className={`button ${p ? '' : 'primary'}`} href={`#/learn/${line.id}`}>
                    Learn<span className="sr-only"> {line.name}</span>
                  </a>
                  <a className={`button ${p ? 'primary' : ''}`} href={`#/drill/${line.id}`}>
                    Drill<span className="sr-only"> {line.name}</span>
                  </a>
                </div>
              </li>
            )
          })}
        </ul>
        <div className="mixed">
          <p>
            <strong>Mixed drill.</strong> All {opening.lines.length} lines in random order, without
            telling you which one it is. Closest to a real game.
          </p>
          <a className="button" href={`#/mixed/${opening.id}`}>Start mixed drill</a>
        </div>
      </section>

      <section>
        <h2>What you are trying to do</h2>
        <ul className="ideas">{opening.ideas.map((idea) => <li key={idea}>{idea}</li>)}</ul>
      </section>
      <section>
        <h2>The pawn structure</h2>
        <p>{opening.structure}</p>
      </section>
    </main>
  )
}
