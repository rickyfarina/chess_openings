import { Chess } from 'chess.js'
import type { Line, Move, Opening, OpeningSource } from './types'
import { italian, ruyLopez, scotch } from './openings/white-e4'
import { catalan, english, london, queensGambit } from './openings/white-d4'
import { caroKann, french, najdorf, openGames, pirc, scandinavian } from './openings/black-e4'
import { grunfeld, kingsIndian, nimzoIndian, queensGambitDeclined, slav } from './openings/black-d4'

import { clubLevel } from './openings/club-level'
import { deepBlackD4 } from './openings/deep-black-d4'
import { deepBlackE4 } from './openings/deep-black-e4'
import { deepWhite } from './openings/deep-white'

export * from './types'

const sources: OpeningSource[] = [
  italian, ruyLopez, scotch, queensGambit, london, catalan, english,
  openGames, najdorf, caroKann, french, scandinavian, pirc,
  queensGambitDeclined, slav, nimzoIndian, kingsIndian, grunfeld,
]

/** "Bc4 Aims at f7." -> { san: "Bc4", note: "Aims at f7." } */
export function parseMoves(text: string): Move[] {
  return text
    .split('\n')
    .map((row) => row.trim())
    .filter(Boolean)
    .map((row) => {
      const gap = row.indexOf(' ')
      return gap < 0 ? { san: row } : { san: row.slice(0, gap), note: row.slice(gap + 1).trim() }
    })
}

/** Turns the authored text into playable lines. Throws on an illegal move. */
export function buildOpening(source: OpeningSource): Opening {
  const { stem, lines, ...rest } = source
  const stemMoves = parseMoves(stem)
  return {
    ...rest,
    lines: lines.map(({ moves, stemPlies, ...line }): Line => {
      const all = [...stemMoves.slice(0, stemPlies ?? stemMoves.length), ...parseMoves(moves)]
      const chess = new Chess()
      const fens = [chess.fen()]
      for (const [i, move] of all.entries()) {
        try {
          chess.move(move.san)
        } catch {
          throw new Error(`${line.id}: ${moveLabel(i, move.san)} is not legal`)
        }
        fens.push(chess.fen())
      }
      return { ...line, openingId: source.id, side: source.side, moves: all, fens }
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

const deepLines = { ...deepWhite, ...deepBlackE4, ...deepBlackD4 }

export const openings: Opening[] = sources.map((source) =>
  buildOpening({ ...source, lines: [...source.lines, ...(clubLevel[source.id] ?? []), ...(deepLines[source.id] ?? [])] }),
)
export const allLines: Line[] = openings.flatMap((o) => o.lines)

export const findOpening = (id: string) => openings.find((o) => o.id === id)
export const findLine = (id: string) => allLines.find((l) => l.id === id)
