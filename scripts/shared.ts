/** Data sources used to choose and check lines. Answers are cached in .cache/. */
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { availableParallelism } from 'node:os'
import { dirname, join } from 'node:path'
import { Chess } from 'chess.js'

mkdirSync('.cache', { recursive: true })
const load = <T>(name: string): Record<string, T> =>
  existsSync(`.cache/${name}`) ? JSON.parse(readFileSync(`.cache/${name}`, 'utf8')) : {}
// Merged with what is on disk and swapped in whole, so that two runs at once are safe.
const save = (name: string, data: object) => {
  const draft = `.cache/${name}.${process.pid}`
  writeFileSync(draft, JSON.stringify({ ...load(name), ...data }))
  renameSync(draft, `.cache/${name}`)
}

/** The same position whatever the move order or move number. */
export const positionKey = (fen: string) => fen.split(' ').slice(0, 4).join(' ')
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))

// --- Lichess opening explorer ---

/** How often each move was played in a position, most common first. */
export interface Played {
  games: number
  moves: [san: string, games: number][]
}

let asked = 0

async function askExplorer(query: string, token?: string): Promise<Played> {
  for (let attempt = 1; ; attempt++) {
    const reply = await fetch(`https://explorer.lichess.ovh/${query}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      signal: AbortSignal.timeout(15_000),
    }).catch(() => undefined)
    if (reply?.ok) {
      const j = await reply.json()
      const total = (x: { white: number; draws: number; black: number }) => x.white + x.draws + x.black
      // Lichess allows about 25 questions a minute with a token.
      await wait(token ? 2_400 : 60)
      if (++asked % 25 === 0) saveAnswers()
      return {
        games: total(j),
        moves: j.moves.map((m: { san: string; white: number; draws: number; black: number }) => [m.san, total(m)]),
      }
    }
    if (reply?.status === 401) throw new Error('Lichess did not accept LICHESS_TOKEN')
    if (attempt === 6) throw new Error(`Opening explorer unavailable (${reply?.status ?? 'no reply'})`)
    await wait(reply?.status === 429 ? 60_000 : 2_000)
  }
}

const masters = load<Played>('masters.json')

export async function askMasters(fen: string): Promise<Played> {
  return (masters[positionKey(fen)] ??= await askExplorer(
    `masters?topGames=0&moves=30&fen=${encodeURIComponent(fen)}`,
  ))
}

/**
 * Club games: blitz, rapid and classical on Lichess, average rating 1600 to 2200. This
 * needs a Lichess token in LICHESS_TOKEN (no permissions, never kept in this repository).
 * Without one, positions not already cached come from a sample of about 8,700 games.
 */
const club = load<Played>('club.json')

export async function askClub(fen: string): Promise<Played> {
  const token = process.env.LICHESS_TOKEN
  const key = positionKey(fen)
  if (!club[key] && !token) return (await clubSample()).get(key) ?? { games: 0, moves: [] }
  return (club[key] ??= await askExplorer(
    `lichess?ratings=1600,1800,2000&speeds=blitz,rapid,classical&topGames=0&recentGames=0&moves=30&fen=${encodeURIComponent(fen)}`,
    token,
  ))
}


const GAMES_URL =
  'https://raw.githubusercontent.com/rfordatascience/tidytuesday/main/data/2024/2024-10-01/chess.csv'

async function clubGames(): Promise<string[][]> {
  const file = '.cache/club-games.json'
  if (!existsSync(file)) {
    const [head, ...rows] = (await (await fetch(GAMES_URL)).text()).trim().split('\n')
    const columns = head.split(',')
    const at = (name: string) => columns.indexOf(name)
    const games = rows
      .map((row) => row.split(','))
      .filter((r) => {
        const average = (Number(r[at('white_rating')]) + Number(r[at('black_rating')])) / 2
        return average >= 1600 && average <= 2150
      })
      .map((r) => r[at('moves')].replaceAll('"', '').split(' ').slice(0, 30))
    writeFileSync(file, JSON.stringify(games))
  }
  return JSON.parse(readFileSync(file, 'utf8'))
}

function saveAnswers() {
  save('masters.json', masters)
  save('club.json', club)
}

let sample: Map<string, Played> | undefined

async function clubSample(): Promise<Map<string, Played>> {
  if (sample) return sample
  sample = new Map()
  for (const moves of await clubGames()) {
    const chess = new Chess()
    for (const san of moves) {
      const key = positionKey(chess.fen())
      try {
        chess.move(san)
      } catch {
        break
      }
      const played = sample.get(key) ?? { games: 0, moves: [] }
      played.games++
      const move = played.moves.find(([m]) => m === san)
      if (move) move[1]++
      else played.moves.push([san, 1])
      sample.set(key, played)
    }
  }
  for (const played of sample.values()) played.moves.sort((a, b) => b[1] - a[1])
  return sample
}

// --- Stockfish ---

export interface Verdict {
  /** Centipawns from White's point of view; mate counts as 10,000. */
  score: number
  best: string
}

class Engine {
  private child
  private buffer = ''
  private onLine: (line: string) => void = () => {}

  constructor() {
    const path =
      process.env.STOCKFISH_JS ??
      join(dirname(createRequire(import.meta.url).resolve('stockfish/package.json')), 'bin/stockfish-19-single.js')
    this.child = spawn(process.execPath, [path])
    this.child.on('exit', (code) => code && (console.error('Stockfish crashed'), process.exit(1)))
    this.child.stdout.on('data', (chunk) => {
      this.buffer += chunk
      const rows = this.buffer.split('\n')
      this.buffer = rows.pop()!
      rows.forEach((row) => this.onLine(row.trim()))
    })
    this.child.stdin.write('uci\n')
  }

  evaluate(fen: string, ms: number): Promise<Verdict> {
    return new Promise((resolve) => {
      let score = 0
      let best = ''
      this.onLine = (row) => {
        const m = row.match(/ score (cp|mate) (-?\d+).* pv (.*)/)
        if (m) {
          score = m[1] === 'cp' ? Number(m[2]) : Math.sign(Number(m[2])) * 10_000
          best = m[3].split(' ').slice(0, 6).join(' ')
        }
        if (row.startsWith('bestmove')) {
          resolve({ score: fen.includes(' w ') ? score : -score, best: sanLine(fen, best) })
        }
      }
      this.child.stdin.write(`position fen ${fen}\ngo movetime ${ms}\n`)
    })
  }

  stop() {
    this.child.kill()
  }
}

function sanLine(fen: string, uci: string): string {
  const chess = new Chess(fen)
  return uci.split(' ').filter(Boolean)
    .map((m) => chess.move({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] }).san)
    .join(' ')
}

const engines: Engine[] = []
const evaluations = new Map<number, Record<string, Verdict>>()

/** Evaluates positions in parallel. Results are cached per thinking time. */
export async function evaluateAll(fens: string[], ms: number): Promise<Map<string, Verdict>> {
  const known = evaluations.get(ms) ?? load<Verdict>(`engine-${ms}.json`)
  evaluations.set(ms, known)
  const queue = [...new Set(fens)].filter((fen) => !known[positionKey(fen)])
  const workers = Math.min(4, availableParallelism(), queue.length)
  while (engines.length < workers) engines.push(new Engine())
  await Promise.all(
    engines.slice(0, workers).map(async (engine) => {
      for (let fen = queue.shift(); fen; fen = queue.shift()) {
        const chess = new Chess(fen)
        known[positionKey(fen)] = chess.isGameOver()
          ? { score: chess.isCheckmate() ? (chess.turn() === 'w' ? -10_000 : 10_000) : 0, best: '' }
          : await engine.evaluate(fen, ms)
      }
    }),
  )
  return new Map(fens.map((fen) => [fen, known[positionKey(fen)]]))
}

/** Saves the caches and closes the engines. Call it last. */
export function finish(code = 0): never {
  saveAnswers()
  for (const [ms, known] of evaluations) save(`engine-${ms}.json`, known)
  engines.forEach((engine) => engine.stop())
  process.exit(code)
}
