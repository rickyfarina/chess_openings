import { useRef, useState } from 'react'
import { MiniBoard } from '../components/Board'
import { allLines, openings, type Opening } from '../data'
import { getProgress, importProgress, serialise, useProgress } from '../lib/progress'
import { dueLabel, isDue, statusOf } from '../lib/schedule'

export function Home() {
  const progress = useProgress()
  const now = Date.now()
  const started = allLines.filter((l) => progress[l.id])
  const due = started.filter((l) => isDue(progress[l.id], now))
  const next = started.map((l) => progress[l.id]).sort((a, b) => a.due - b.due)[0]

  return (
    <main className="page">
      <h1>Chess openings</h1>

      <section className="today">
        {due.length > 0 ? (
          <>
            <p>
              <strong>{due.length === 1 ? '1 line' : `${due.length} lines`}</strong> to review today
            </p>
            <a className="button primary" href="#/review">Start review</a>
          </>
        ) : next ? (
          <p>
            Nothing to review today. Your next line is <strong>{dueLabel(next, now)}</strong>, so
            this is a good time to learn a new one.
          </p>
        ) : (
          <p>
            Pick an opening below. Learn a line, play it from memory, and it will come back here
            for review just before you would forget it.
          </p>
        )}
      </section>

      <OpeningList title="Playing White" list={openings.filter((o) => o.side === 'white')} />
      <OpeningList title="Playing Black against 1.e4" list={blackAgainst('e4')} />
      <OpeningList title="Playing Black against 1.d4" list={blackAgainst('d4')} />

      <ul className="legend" aria-label="What the squares mean">
        <li><i className="pip new" /> New</li>
        <li><i className="pip learning" /> Learning</li>
        <li><i className="pip reviewing" /> In review</li>
        <li><i className="pip solid" /> Solid (2+ weeks)</li>
      </ul>

      <TransferProgress />
    </main>
  )
}

const blackAgainst = (firstMove: string) =>
  openings.filter((o) => o.side === 'black' && o.lines[0].moves[0].san === firstMove)

function OpeningList({ title, list }: { title: string; list: Opening[] }) {
  const progress = useProgress()
  return (
    <section>
      <h2>{title}</h2>
      <ul className="openings">
        {list.map((opening) => {
          const statuses = opening.lines.map((l) => statusOf(progress[l.id]))
          const begun = statuses.filter((s) => s !== 'new').length
          return (
            <li key={opening.id}>
              <a href={`#/opening/${opening.id}`}>
                <MiniBoard fen={previewFen(opening)} side={opening.side} />
                <div>
                  <h3>{opening.name}</h3>
                  <p>{opening.tagline}</p>
                  <span className="pips">
                    {statuses.map((s, i) => <i key={i} className={`pip ${s}`} />)}
                    <span className="sr-only">{begun} of {statuses.length} lines started</span>
                  </span>
                </div>
              </a>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/** The last position the main lines share, but at least two full moves in. */
function previewFen({ lines }: Opening): string {
  const main = lines.filter((l) => l.kind === 'main')
  let ply = 0
  while (main.every((l) => l.fens[ply + 1] === main[0].fens[ply + 1]) && ply < 10) ply++
  return main[0].fens[Math.max(ply, 4)]
}

function TransferProgress() {
  const file = useRef<HTMLInputElement>(null)
  const [message, setMessage] = useState('')

  const save = () => {
    const url = URL.createObjectURL(
      new Blob([serialise(getProgress())], { type: 'application/json' }),
    )
    const link = document.createElement('a')
    link.href = url
    link.download = 'chess-openings-progress.json'
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  const load = async (chosen: File | undefined) => {
    if (!chosen) return
    try {
      importProgress(await chosen.text())
      setMessage('Progress loaded. Where both devices had a line, the most recent drill was kept.')
    } catch {
      setMessage("That file isn't a progress file from this app. Nothing was changed.")
    }
  }

  return (
    <section className="transfer">
      <h2>Move progress between devices</h2>
      <p>
        Progress is stored in this browser only. Save it to a file here, then load the file on your
        other device.
      </p>
      <div className="row">
        <button type="button" className="button" onClick={save}>Save to file</button>
        <button type="button" className="button" onClick={() => file.current?.click()}>
          Load from file
        </button>
        <input
          ref={file}
          type="file"
          accept=".json,application/json"
          hidden
          onChange={(e) => {
            void load(e.target.files?.[0])
            e.target.value = '' // lets the same file be chosen again
          }}
        />
      </div>
      <p role="status">{message}</p>
    </section>
  )
}
