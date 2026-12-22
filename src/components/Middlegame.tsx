import { moveLabel, type Line, type Moment } from '../data'

const MOMENT_TITLES: Record<Moment['kind'], string> = {
  avoid: 'Avoid this',
  punish: 'Punish this',
  know: "Don't be scared of this",
}

export function MomentCard({ line, onPlay }: { line: Line; onPlay?: () => void }) {
  const { moment } = line
  if (!moment) return null
  const start = line.moves.findIndex((m, i) => moveLabel(i, m.san) === moment.at)
  const text = [moment.san, ...moment.then]
    .map((san, i) => (i === 0 || (start + i) % 2 === 0 ? moveLabel(start + i, san) : san))
    .join(' ')
  return (
    <section className={`moment moment-${moment.kind}`}>
      <h3>{MOMENT_TITLES[moment.kind]}</h3>
      <p>
        Instead of {moment.at}: <strong className="moves">{text}</strong>
      </p>
      <p>{moment.why}</p>
      {onPlay && (
        <button type="button" className="button small" onClick={onPlay}>
          Play it on the board
        </button>
      )}
    </section>
  )
}

export function Middlegame({ line }: { line: Line }) {
  return (
    <section className="middlegame">
      <h2>The middlegame</h2>
      <p>{line.middlegame}</p>
      <div className="plans">
        <div>
          <h3>Your plans</h3>
          <ul>{line.yourPlans.map((plan) => <li key={plan}>{plan}</li>)}</ul>
        </div>
        <div>
          <h3>Their plans</h3>
          <ul>{line.theirPlans.map((plan) => <li key={plan}>{plan}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}
