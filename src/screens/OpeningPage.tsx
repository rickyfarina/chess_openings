import { slugOf, tiersOf, type Line, type Opening } from '../data'
import { useProgress } from '../lib/progress'
import { dueLabel, statusOf } from '../lib/schedule'

export function OpeningPage({ opening }: { opening: Opening }) {
  return (
    <main className="page">
      <a className="back" href="#/">All openings</a>
      <h1>{opening.name}</h1>
      <div className="row">
        <a className="button primary" href={`#/mixed/${opening.id}`}>
          Drill all {opening.lines.length}
        </a>
      </div>
      {tiersOf(opening).map((tier) => {
        const lines = opening.lines.filter((l) => l.tier === tier)
        return (
          <section key={tier}>
            <div className="group-head">
              <h2>{tier}</h2>
              {lines.length > 1 && (
                <a className="button small" href={`#/mixed/${opening.id}/${slugOf(tier)}`}>
                  Drill these {lines.length}<span className="sr-only">: {tier}</span>
                </a>
              )}
            </div>
            <LineList lines={lines} />
          </section>
        )
      })}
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
              {line.group && <p className="meta">{line.group}</p>}
              <h3>
                <i className={`pip ${statusOf(p)}`} aria-hidden="true" /> {line.name}
              </h3>
              {p && <p className="meta">{dueLabel(p, now)}</p>}
            </div>
            <div className="row">
              <a className="button" href={`#/learn/${line.id}`}>
                Learn<span className="sr-only"> {line.name}</span>
              </a>
              <a className="button" href={`#/drill/${line.id}`}>
                Drill<span className="sr-only"> {line.name}</span>
              </a>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
