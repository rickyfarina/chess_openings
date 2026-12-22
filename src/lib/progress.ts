import { useSyncExternalStore } from 'react'
import { applyResult, INTERVALS, type LineProgress } from './schedule'

const KEY = 'chess-openings-progress'

export type Progress = Record<string, LineProgress>
interface SaveFile {
  version: 1
  lines: Progress
}

/** Reads a save file. Throws if it isn't one, so a bad import can't wipe progress. */
export function parseSave(text: string): Progress {
  const data = JSON.parse(text) as Partial<SaveFile> | null
  if (data?.version !== 1 || typeof data.lines !== 'object' || !data.lines) {
    throw new Error('Not a progress file')
  }
  for (const p of Object.values(data.lines)) {
    const ok =
      Number.isInteger(p?.level) && p.level >= 0 && p.level <= INTERVALS.length &&
      [p.due, p.lastDrilled, p.drills].every(Number.isFinite)
    if (!ok) throw new Error('Damaged progress file')
  }
  return data.lines
}

export const serialise = (lines: Progress) =>
  JSON.stringify({ version: 1, lines } satisfies SaveFile, null, 2)

/** Combines two devices: for each line, the most recent drill wins. */
export function mergeProgress(a: Progress, b: Progress): Progress {
  const merged = { ...a }
  for (const [id, theirs] of Object.entries(b)) {
    if (!merged[id] || theirs.lastDrilled > merged[id].lastDrilled) merged[id] = theirs
  }
  return merged
}

function load(): Progress {
  try {
    const text = localStorage.getItem(KEY)
    return text ? parseSave(text) : {}
  } catch {
    return {}
  }
}

let current = load()
const listeners = new Set<() => void>()

function set(next: Progress) {
  current = next
  try {
    localStorage.setItem(KEY, serialise(next))
  } catch {
    // Storage blocked or full: progress lasts until the page is closed.
  }
  listeners.forEach((notify) => notify())
}

// Keep two open tabs in step, so one can't overwrite the other's results.
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key !== KEY) return
    current = load()
    listeners.forEach((notify) => notify())
  })
}

export const getProgress = () => current

export const recordResult = (lineId: string, slips: number, now = Date.now()) =>
  set({ ...current, [lineId]: applyResult(current[lineId], slips, now) })

export const importProgress = (text: string) => set(mergeProgress(current, parseSave(text)))

export function useProgress(): Progress {
  return useSyncExternalStore((notify) => {
    listeners.add(notify)
    return () => listeners.delete(notify)
  }, getProgress)
}
