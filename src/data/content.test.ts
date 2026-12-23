import { Chess } from 'chess.js'
import { describe, expect, it } from 'vitest'
import { allLines, isYourPly, moveLabel, openings, tiersOf } from './index'

/** Loading ./index already proves that every line is legal: it throws otherwise. */
describe('opening content', () => {
  it('has 18 openings, 7 for White and 11 for Black, with unique ids', () => {
    expect(openings).toHaveLength(18)
    expect(openings.filter((o) => o.side === 'white')).toHaveLength(7)
    expect(new Set(openings.map((o) => o.id)).size).toBe(openings.length)
    expect(new Set(allLines.map((l) => l.id)).size).toBe(allLines.length)
  })

  it('shows at most 20 lines an opening, main lines among them', () => {
    for (const o of openings) {
      expect(o.lines.length, o.id).toBeLessThanOrEqual(20)
      expect(o.everyLine.filter((l) => l.kind === 'main' && l.hidden), o.id).toEqual([])
    }
  })

  it('has sidelines for every opening', () => {
    for (const o of openings) expect(o.lines.length, o.id).toBeGreaterThanOrEqual(5)
  })

  it.each(allLines.map((l) => [l.id, l] as const))('%s is complete', (_id, line) => {
    const played = new Chess()
    line.moves.forEach((san) => {
      // Written exactly as chess.js would write it, including checks.
      expect(played.move(san).san).toBe(san)
    })
    if (line.mistake) {
      const ply = line.moves.findIndex((m, i) => moveLabel(i, m) === line.mistake)
      expect(ply, line.mistake).toBeGreaterThanOrEqual(0)
      expect(isYourPly(line, ply)).toBe(false)
      expect(line.moves.length - ply).toBeGreaterThanOrEqual(6)
      expect(line.yourPlans.length).toBeGreaterThanOrEqual(1)
    } else {
      expect(line.moves.length).toBeGreaterThanOrEqual(18)
      expect(line.yourPlans.length).toBeGreaterThanOrEqual(2)
      expect(line.theirPlans.length).toBeGreaterThanOrEqual(2)
    }

    const final = new Chess(line.fens.at(-1)!)
    const yours = line.side === 'white' ? 'w' : 'b'
    for (const arrow of line.arrows) {
      const piece = final.get(arrow.slice(0, 2) as never)
      expect(piece?.color, `arrow ${arrow}`).toBe(yours)
    }
  })

  it('lists punished mistakes first, then lines from most to least common', () => {
    // A line without a figure means `npm run frequency` has not been run for it.
    for (const l of allLines) expect(l.frequency, l.id).toBeGreaterThan(0)
    for (const o of openings) {
      for (const mistakes of [true, false]) {
        const figures = o.lines.filter((l) => !!l.mistake === mistakes).map((l) => l.frequency)
        expect(figures).toEqual([...figures].sort((a, b) => b - a))
      }
      expect(['Punish mistakes', 'Common', 'Occasional', 'Rare'].filter((t) => tiersOf(o).includes(t as never))).toEqual(tiersOf(o))
    }
  })

  it.each(allLines.filter((l) => l.moment).map((l) => [l.id, l] as const))(
    '%s has a valid critical moment',
    (_id, line) => {
      const { at, san, then, kind } = line.moment!
      const ply = line.moves.findIndex((m, i) => moveLabel(i, m) === at)
      expect(ply, at).toBeGreaterThanOrEqual(0)
      expect(line.moves[ply]).not.toBe(san)
      const chess = new Chess(line.fens[ply])
      for (const move of [san, ...then]) expect(chess.move(move).san).toBe(move)
      if (kind === 'punish') expect(isYourPly(line, ply)).toBe(false)
    },
  )

  it('has no line that is just the start of another', () => {
    for (const { everyLine: lines } of openings) {
      const played = lines.map((l) => l.moves.join(' '))
      played.forEach((a, i) =>
        played.forEach((b, j) => i !== j && expect(b.startsWith(a)).toBe(false)),
      )
    }
  })
})
