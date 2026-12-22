export type Side = 'white' | 'black'

/** One half-move ("ply") and why it is played. */
export interface Move {
  san: string
  note?: string
}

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
  summary: string
  /** How many half-moves of the opening's stem this line shares. Default: all. */
  stemPlies?: number
  /** One half-move per row: the move, a space, then the reason (optional). */
  moves: string
  middlegame: string
  yourPlans: string[]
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
  tagline: string
  overview: string
  ideas: string[]
  structure: string
  stem: string
  lines: LineSource[]
}

export interface Line extends Omit<LineSource, 'moves' | 'stemPlies'> {
  openingId: string
  side: Side
  moves: Move[]
  /** Position before each move, plus the final one. Length is moves.length + 1. */
  fens: string[]
}

export interface Opening extends Omit<OpeningSource, 'lines' | 'stem'> {
  lines: Line[]
}
