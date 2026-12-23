import { moveLabel, type Line, type Moment } from '../data'

const MOMENT_TITLES: Record<Moment['kind'], string> = {
  avoid: 'Avoid',
  punish: 'Punish',
  know: 'Playable',
}

export function MomentCard({ line, onPlay }: { line: Line; onPlay?: () => void }) {
  const { moment } = line
  if (!moment) return null
  const start = line.moves.findIndex((san, i) => moveLabel(i, san) === moment.at)
  const text = [moment.san, ...moment.then]
    .map((san, i) => (i === 0 || (start + i) % 2 === 0 ? moveLabel(start + i, san) : san))
    .join(' ')
  return (
    <section className={`moment moment-${moment.kind}`}>
      <h2>{MOMENT_TITLES[moment.kind]}</h2>
      <p className="moves"><strong>{text}</strong></p>
      <p>{moment.why}</p>
      {onPlay && (
        <button type="button" className="button small" onClick={onPlay}>
          Show on board
        </button>
      )}
    </section>
  )
}

export function Plans({ line }: { line: Line }) {
  return (
    <section className="plans">
      <div>
        <h2>{line.theirPlans.length === 0 ? 'Why it wins' : 'Your plans'}</h2>
        <ul>{line.yourPlans.map((plan) => <li key={plan}>{plan}</li>)}</ul>
      </div>
      {line.theirPlans.length > 0 && (
        <div>
          <h2>Their plans</h2>
          <ul>{line.theirPlans.map((plan) => <li key={plan}>{plan}</li>)}</ul>
        </div>
      )}
    </section>
  )
}
