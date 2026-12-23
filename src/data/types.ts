export type Side = 'white' | 'black'

/** A critical moment: a tempting alternative at one point in the line. */
export interface Moment {
  /** The line's own move it replaces, e.g. "7.Qc1" or "5...c6". */
  at: string
  /** The alternative move. */
  san: string
  /** Moves that follow, showing the point. */
  then: string[]
  /** avoid: goes badly for you. punish: opponent's error. know: looks scary, is fine. */
  kind: 'avoid' | 'punish' | 'know'
  why: string
}

/** A line as written in the data files. */
export interface LineSource {
  id: string
  name: string
  kind: 'main' | 'sideline'
  /** The variation it belongs to, shown above its name, e.g. "Two Knights". */
  group?: string
  /** Every move from move 1, separated by spaces. */
  moves: string
  /** The opponent's bad move this line punishes, e.g. "4...Na5". */
  mistake?: string
  yourPlans: string[]
  /** Empty when the line punishes a mistake. */
  theirPlans: string[]
  /** Arrows on the final position, e.g. "d3d4". */
  arrows: string[]
  moment?: Moment
}

export interface OpeningSource {
  id: string
  name: string
  side: Side
  eco: string
  lines: LineSource[]
}

/** The headings of an opening page: punished mistakes, then the rest by how often they are met. */
export type Tier = 'Punish mistakes' | 'Common' | 'Occasional' | 'Rare'

export interface Line extends Omit<LineSource, 'moves'> {
  openingId: string
  side: Side
  /** Estimated percentage of games, from frequency.json. */
  frequency: number
  tier: Tier
  /** Kept in the data but left off the site: too rare to be worth learning now. */
  hidden: boolean
  moves: string[]
  /** Position before each move, plus the final one. Length is moves.length + 1. */
  fens: string[]
}

export interface Opening extends Omit<OpeningSource, 'lines'> {
  /** The lines on the site. Punished mistakes first, then the rest; most common first in each. */
  lines: Line[]
  /** Those and the hidden ones. */
  everyLine: Line[]
}
