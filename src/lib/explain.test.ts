import { Chess } from 'chess.js'
import { describe, expect, it } from 'vitest'
import { parseInfo, type EngineLine } from './engine'
import { explain, gradeOf, lossOf, scoreLabel } from './explain'

/** Position after some moves, and engine lines written as ordinary notation. */
function setUp(moves: string) {
  const sans = moves.split(' ')
  const chess = new Chess()
  sans.forEach((san) => chess.move(san))
  const fen = chess.fen()
  const line = (cp: number, pv: string): EngineLine => {
    const copy = new Chess(fen)
    return { cp, pv: pv.split(' ').map((san) => copy.move(san).lan) }
  }
  return { fen, ply: sans.length, line }
}

describe('engine output', () => {
  it('reads scores, mates and ranks', () => {
    expect(parseInfo('info depth 9 seldepth 12 multipv 2 score cp -31 nodes 5 pv e7e5 g1f3')).toEqual({
      rank: 2, line: { cp: -31, mate: undefined, pv: ['e7e5', 'g1f3'] },
    })
    expect(parseInfo('info depth 9 score mate -3 pv e7e5')?.line).toMatchObject({ mate: -3, cp: -10_000 })
    expect(parseInfo('info depth 9 score cp 20 lowerbound nodes 1 pv e2e4')).toBeNull()
    expect(parseInfo('bestmove e2e4')).toBeNull()
  })

  it('writes scores from White\'s side', () => {
    expect(scoreLabel({ cp: 42, pv: [] }, 'w')).toBe('+0.4')
    expect(scoreLabel({ cp: 42, pv: [] }, 'b')).toBe('-0.4')
    expect(scoreLabel({ cp: -3, pv: [] }, 'w')).toBe('0.0')
    expect(scoreLabel({ cp: 10_000, mate: 3, pv: [] }, 'b')).toBe('-M3')
  })

  it('grades by winning chances', () => {
    const grade = (played: number, best: number) =>
      gradeOf(lossOf({ cp: played, pv: [] }, { cp: best, pv: [] }))
    expect([grade(20, 30), grade(0, 40), grade(-50, 30), grade(-100, 30), grade(-300, 30)]).toEqual([
      'best', 'good', 'inaccuracy', 'mistake', 'blunder',
    ])
    expect(grade(900, 1000)).toBe('best')
  })
})

describe('explaining a move', () => {
  it('names the material lost', () => {
    const { fen, ply, line } = setUp('e4 e5 Nf3 Nc6 Bc4 Nf6')
    const played = line(-400, 'Nxe5 Nxe5 Bb3 Bc5')
    expect(explain({ fen, ply, played, best: line(20, 'd3 Bc5 O-O O-O') })).toEqual([
      'White loses a knight for a pawn.',
    ])
  })

  it('says when a pawn is only being won back', () => {
    const { fen, ply, line } = setUp('e4 e5 Nf3 Nc6 d4 exd4')
    const reasons = explain({ fen, ply, played: line(-90, 'Bf4 Nf6 Bd3 d6'), best: line(20, 'Nxd4 Nf6 Nc3 Bb4') })
    expect(reasons).toContain('Bf4 misses a chance: Nxd4 wins back a pawn.')
  })

  it('spots a piece that has to move again', () => {
    const { fen, ply, line } = setUp('d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Be7')
    const reasons = explain({ fen, ply, played: line(-20, 'Ne5 d6 Nf3 O-O'), best: line(20, 'O-O O-O Nc3 Ne4') })
    expect(reasons[0]).toBe('6...d6 attacks the knight, which has to move again.')
  })

  it('reports mates', () => {
    const { fen, ply, line } = setUp('f3 e5')
    const played = { ...line(-10_000, 'g4 Qh4#'), mate: -1 }
    expect(explain({ fen, ply, played, best: line(-20, 'e4 Nc6') })).toEqual(['Black mates in 1.'])
  })
})
