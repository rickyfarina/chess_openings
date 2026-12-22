/** Review schedule. See "Review schedule" in docs/PRD.md for the reasoning. */

export const INTERVALS = [1, 3, 7, 14, 30, 60] // days
const DAY = 24 * 60 * 60 * 1000

export interface LineProgress {
  /** 0 = still learning; n = passed n times on schedule, next gap INTERVALS[n - 1]. */
  level: number
  /** Timestamp from which the line is due. */
  due: number
  lastDrilled: number
  drills: number
}

export type Status = 'new' | 'learning' | 'reviewing' | 'solid'

/** Midnight at the start of the day, so "tomorrow" means the calendar day. */
export function startOfDay(time: number): number {
  const d = new Date(time)
  d.setHours(0, 0, 0, 0)
  return d.getTime()
}

/** Calendar days later at midnight. Rounding absorbs daylight-saving changes. */
function daysLater(now: number, days: number): number {
  return startOfDay(startOfDay(now) + days * DAY + DAY / 2)
}

export function isDue(progress: LineProgress | undefined, now: number): boolean {
  return !!progress && progress.due <= now
}

export function applyResult(
  previous: LineProgress | undefined,
  slips: number,
  now: number,
): LineProgress {
  const base = { lastDrilled: now, drills: (previous?.drills ?? 0) + 1 }
  const level = previous?.level ?? 0

  if (slips >= 2) return { ...base, level: 0, due: now }
  if (slips === 1) return { ...base, level: Math.max(0, level - 1), due: daysLater(now, 1) }

  // Clean, but ahead of schedule: good practice, no change to the schedule.
  if (previous && !isDue(previous, now)) return { ...base, level, due: previous.due }

  const next = Math.min(level + 1, INTERVALS.length)
  return { ...base, level: next, due: daysLater(now, INTERVALS[next - 1]) }
}

export function statusOf(progress: LineProgress | undefined): Status {
  if (!progress) return 'new'
  if (progress.level === 0) return 'learning'
  return INTERVALS[progress.level - 1] >= 14 ? 'solid' : 'reviewing'
}

export function dueLabel(progress: LineProgress, now: number): string {
  if (isDue(progress, now)) return 'due now'
  const days = Math.round((startOfDay(progress.due) - startOfDay(now)) / DAY)
  return days <= 1 ? 'due tomorrow' : `due in ${days} days`
}
