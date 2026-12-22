import type { Line, Opening } from '../data'
import { useProgress } from '../lib/progress'
import { dueLabel, statusOf } from '../lib/schedule'

export function OpeningPage({ opening }: { opening: Opening }) {
  const main = opening.lines.filter((l) => l.kind === 'main')
  const sidelines = opening.lines.filter((l) => l.kind === 'sideline')

  return (
    <main className="page">
      <a className="back" href="#/">All openings</a>
      <h1>{opening.name}</h1>
      <p className="meta">
        You play {opening.side === 'white' ? 'White' : 'Black'} · ECO {opening.eco}
      </p>
      <p className="lead">{opening.overview}</p>

      <section>
        <h2>Main lines</h2>
        <p>Start here. These are the positions you will see most often.</p>
        <LineList lines={main} />
      </section>

      <section>
        <h2>Sidelines</h2>
        <p>For a deeper dive: less common tries, gambits and offbeat replies.</p>
        <LineList lines={sidelines} />
      </section>

      <section>
        <h2>Mixed drill</h2>
        <p>
          Lines in random order, without telling you which one it is. This is the closest to a real
          game.
        </p>
        <div className="row">
          {main.length > 1 && (
            <a className="button" href={`#/mixed-main/${opening.id}`}>
              Main lines ({main.length})
            </a>
          )}
          <a className="button" href={`#/mixed/${opening.id}`}>
            Everything ({opening.lines.length})
          </a>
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

function LineList({ lines }: { lines: Line[] }) {
  const progress = useProgress()
  const now = Date.now()
  return (
    <ul className="lines">
      {lines.map((line) => {
        const p = progress[line.id]
        return (
          <li key={line.id}>
            <div>
              <h3>
                <i className={`pip ${statusOf(p)}`} aria-hidden="true" /> {line.name}
              </h3>
              <p>{line.summary}</p>
              <p className="meta">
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
  )
}
