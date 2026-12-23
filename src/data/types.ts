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
  /** Heading it is listed under, e.g. "Two Knights". Default: main lines / sidelines. */
  group?: string
  /** Every move from move 1, separated by spaces. */
  moves: string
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
  lines: LineSource[]
}

export interface Line extends Omit<LineSource, 'moves' | 'group'> {
  openingId: string
  side: Side
  group: string
  moves: string[]
  /** Position before each move, plus the final one. Length is moves.length + 1. */
  fens: string[]
}

export interface Opening extends Omit<OpeningSource, 'lines'> {
  lines: Line[]
}
