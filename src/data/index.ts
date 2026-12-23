import { Chess } from 'chess.js'
import frequency from './frequency.json'
import shown from './shown.json'
import type { Line, Opening, OpeningSource, Tier } from './types'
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

const tierOf = (percent: number, mistake?: string): Tier =>
  mistake ? 'Punish mistakes' : percent >= 3 ? 'Common' : percent >= 1 ? 'Occasional' : 'Rare'

/** Turns the authored text into playable lines in the order they are listed. Throws on an illegal move. */
export function buildOpening(source: OpeningSource): Opening {
  const everyLine = source.lines.map((line): Line => {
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
    const visible = (shown as Record<string, number>)[line.id]
    const percent = visible ?? (frequency as Record<string, number>)[line.id] ?? 0
    return {
      ...line, openingId: source.id, side: source.side, moves, fens,
      frequency: percent, tier: tierOf(percent, line.mistake), hidden: visible === undefined,
    }
  }).sort((a, b) => Number(!!b.mistake) - Number(!!a.mistake) || b.frequency - a.frequency)
  return { ...source, everyLine, lines: everyLine.filter((l) => !l.hidden) }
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
/** Every line, hidden ones included. */
export const allLines: Line[] = openings.flatMap((o) => o.everyLine)
/** The lines on the site. */
export const shownLines: Line[] = openings.flatMap((o) => o.lines)

export const findOpening = (id: string) => openings.find((o) => o.id === id)
/** How a heading appears in an address, e.g. "punish". */
export const slugOf = (tier: Tier) => tier.split(' ')[0].toLowerCase()
/** The headings an opening's lines are listed under, in order. */
export const tiersOf = (opening: Opening) => [...new Set(opening.lines.map((l) => l.tier))]

export const findLine = (id: string) => allLines.find((l) => l.id === id)
