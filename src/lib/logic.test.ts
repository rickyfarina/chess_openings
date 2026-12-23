import { describe, expect, it } from 'vitest'
import { findLine } from '../data'
import { judgeMove, nextYourPly, toSan } from './drill'
import { mergeProgress, parseSave, serialise } from './progress'
import { applyResult, dueLabel, isDue, statusOf } from './schedule'

const now = new Date(2026, 0, 10, 15).getTime()
const day = (n: number) => new Date(2026, 0, 10 + n).getTime()

describe('review schedule', () => {
  it('lengthens the gap after each clean, due recall', () => {
    const first = applyResult(undefined, 0, now)
    expect(first).toMatchObject({ level: 1, due: day(1), drills: 1 })
    const second = applyResult(first, 0, day(1))
    expect(second).toMatchObject({ level: 2, due: day(4) })
  })

  it('does not reward cramming the same line on one day', () => {
    const first = applyResult(undefined, 0, now)
    const again = applyResult(first, 0, now + 60_000)
    expect(again).toMatchObject({ level: 1, due: first.due, drills: 2 })
  })

  it('drops one level after one slip, and resets after two', () => {
    const p = { level: 4, due: now - 1, lastDrilled: 0, drills: 4 }
    expect(applyResult(p, 1, now)).toMatchObject({ level: 3, due: day(1) })
    const reset = applyResult(p, 2, now)
    expect(reset.level).toBe(0)
    expect(isDue(reset, now)).toBe(true)
  })

  it('caps the gap at 60 days', () => {
    const p = applyResult({ level: 6, due: now, lastDrilled: 0, drills: 9 }, 0, now)
    expect(p).toMatchObject({ level: 6, due: day(60) })
  })

  it('names statuses and due dates', () => {
    expect(statusOf(undefined)).toBe('new')
    expect(statusOf({ level: 4, due: 0, lastDrilled: 0, drills: 4 })).toBe('solid')
    expect(dueLabel(applyResult(undefined, 0, now), now)).toBe('due tomorrow')
  })
})

describe('judging a move', () => {
  const quiet = findLine('italian-pianissimo')!

  it('accepts the move of the line', () => {
    expect(judgeMove(quiet, 8, 'd3')).toEqual({ type: 'correct' })
  })

  it('recognises a move from a sibling line', () => {
    expect(judgeMove(quiet, 8, 'd4')).toEqual({
      type: 'other-line',
      names: ['5.d4, 7...Bxd2+', '5.d4, 7...Nxe4'],
    })
  })

  it('explains a known mistake', () => {
    const ruy = findLine('ruy-chigorin')!
    expect(judgeMove(ruy, 14, 'd4').type).toBe('known-mistake')
  })

  it('rejects anything else', () => {
    expect(judgeMove(quiet, 0, 'h4')).toEqual({ type: 'wrong' })
  })

  it('refuses illegal moves and finds whose turn it is', () => {
    expect(toSan(quiet.fens[0], 'e2', 'e5')).toBeNull()
    expect(toSan(quiet.fens[0], 'g1', 'f3')).toBe('Nf3')
    expect(nextYourPly(findLine('caro-panov')!, 0)).toBe(1)
  })
})

describe('save files', () => {
  const p = (lastDrilled: number) => ({ level: 1, due: 5, lastDrilled, drills: 1 })

  it('round-trips', () => {
    expect(parseSave(serialise({ a: p(1) }))).toEqual({ a: p(1) })
  })

  it('rejects other files', () => {
    expect(() => parseSave('{"hello":1}')).toThrow()
    expect(() => parseSave('{"version":1,"lines":{"a":{"level":"x"}}}')).toThrow()
  })

  it('keeps the most recent result for each line', () => {
    expect(mergeProgress({ a: p(1), b: p(9) }, { a: p(2), b: p(3) })).toEqual({ a: p(2), b: p(9) })
  })
})
