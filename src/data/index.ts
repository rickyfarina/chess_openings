import { Chess } from 'chess.js'
import type { Line, Opening, OpeningSource } from './types'
import { italian } from './openings/italian'
import { ruyLopez } from './openings/ruy-lopez'
import { scotch } from './openings/scotch'
import { queensGambit } from './openings/queens-gambit'
import { london } from './openings/london'
import { catalan } from './openings/catalan'
import { english } from './openings/english'
import { openGames } from './openings/open-games'
import { najdorf } from './openings/najdorf'
import { caroKann } from './openings/caro-kann'
import { french } from './openings/french'
import { scandinavian } from './openings/scandinavian'
import { pirc } from './openings/pirc'
import { queensGambitDeclined } from './openings/queens-gambit-declined'
import { slav } from './openings/slav'
import { nimzoIndian } from './openings/nimzo-indian'
import { kingsIndian } from './openings/kings-indian'
import { grunfeld } from './openings/grunfeld'

export * from './types'

const sources: OpeningSource[] = [
  italian, ruyLopez, scotch, queensGambit, london, catalan, english,
  openGames, najdorf, caroKann, french, scandinavian, pirc,
  queensGambitDeclined, slav, nimzoIndian, kingsIndian, grunfeld,
]

/** Turns the authored text into playable lines. Throws on an illegal move. */
export function buildOpening(source: OpeningSource): Opening {
  return {
    ...source,
    lines: source.lines.map((line): Line => {
      const moves = line.moves.split(' ')
      const chess = new Chess()
      const fens = [chess.fen()]
      moves.forEach((san, ply) => {
        try {
          chess.move(san)
        } catch {
          throw new Error(`${line.id}: ${moveLabel(ply, san)} is not legal`)
        }
        fens.push(chess.fen())
      })
      const group = line.group ?? (line.kind === 'main' ? 'Main lines' : 'Sidelines')
      return { ...line, group, openingId: source.id, side: source.side, moves, fens }
    }),
  }
}

/** Move label with its number: ply 0 "e4" -> "1.e4", ply 1 "e5" -> "1...e5". */
export function moveLabel(ply: number, san: string): string {
  return `${Math.floor(ply / 2) + 1}${ply % 2 ? '...' : '.'}${san}`
}

/** Whether the ply is played by the side being trained. */
export function isYourPly(line: Pick<Line, 'side'>, ply: number): boolean {
  return (ply % 2 === 0) === (line.side === 'white')
}

export const openings: Opening[] = sources.map(buildOpening)
export const allLines: Line[] = openings.flatMap((o) => o.lines)

export const findOpening = (id: string) => openings.find((o) => o.id === id)
/** The headings an opening's lines are listed under, in order. */
export const groupsOf = (opening: Opening) => [...new Set(opening.lines.map((l) => l.group))]

export const findLine = (id: string) => allLines.find((l) => l.id === id)
