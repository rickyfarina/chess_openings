import { Chess } from 'chess.js'
import { describe, expect, it } from 'vitest'
import { allLines, isYourPly, moveLabel, openings } from './index'

/** Loading ./index already proves that every line is legal: it throws otherwise. */
describe('opening content', () => {
  it('has 18 openings, 7 for White and 11 for Black, with unique ids', () => {
    expect(openings).toHaveLength(18)
    expect(openings.filter((o) => o.side === 'white')).toHaveLength(7)
    expect(new Set(openings.map((o) => o.id)).size).toBe(openings.length)
    expect(new Set(allLines.map((l) => l.id)).size).toBe(allLines.length)
  })

  it('has sidelines for every opening', () => {
    for (const o of openings) expect(o.lines.length, o.id).toBeGreaterThanOrEqual(5)
  })

  it.each(allLines.map((l) => [l.id, l] as const))('%s is complete', (_id, line) => {
    const played = new Chess()
    line.moves.forEach((move, ply) => {
      // Written exactly as chess.js would write it, including checks.
      expect(played.move(move.san).san).toBe(move.san)
      if (isYourPly(line, ply)) {
        // The last move of a set-up may be explained by the middlegame section.
        const last = ply >= line.moves.length - 2
        if (!last && !move.note) missing.push(`${line.id} ${moveLabel(ply, move.san)}`)
      }
    })
    expect(line.moves.length).toBeGreaterThanOrEqual(18)
    expect(line.yourPlans.length).toBeGreaterThanOrEqual(2)
    expect(line.theirPlans.length).toBeGreaterThanOrEqual(2)

    const final = new Chess(line.fens.at(-1)!)
    const yours = line.side === 'white' ? 'w' : 'b'
    for (const arrow of line.arrows) {
      const piece = final.get(arrow.slice(0, 2) as never)
      expect(piece?.color, `arrow ${arrow}`).toBe(yours)
    }
  })

  const missing: string[] = []
  it('explains every move you have to play', () => {
    expect(missing).toEqual([])
  })

  it.each(allLines.filter((l) => l.moment).map((l) => [l.id, l] as const))(
    '%s has a valid critical moment',
    (_id, line) => {
      const { at, san, then, kind } = line.moment!
      const ply = line.moves.findIndex((m, i) => moveLabel(i, m.san) === at)
      expect(ply, at).toBeGreaterThanOrEqual(0)
      expect(line.moves[ply].san).not.toBe(san)
      const chess = new Chess(line.fens[ply])
      for (const move of [san, ...then]) expect(chess.move(move).san).toBe(move)
      if (kind === 'punish') expect(isYourPly(line, ply)).toBe(false)
    },
  )

  it('has no line that is just the start of another', () => {
    for (const { lines } of openings) {
      const played = lines.map((l) => l.moves.map((m) => m.san).join(' '))
      played.forEach((a, i) =>
        played.forEach((b, j) => i !== j && expect(b.startsWith(a)).toBe(false)),
      )
    }
  })
})
