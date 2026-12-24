/** Runs Stockfish inside the browser, one search at a time. */

export interface EngineLine {
  /** Hundredths of a pawn for the side to move. */
  cp: number
  /** Moves to mate: positive when the side to move mates, negative when it is mated. */
  mate?: number
  /** Best play from here, e.g. ["e2e4", "e7e5"]. */
  pv: string[]
}

const DEPTH = 16
const MAX_MS = 4000

/** Reads one line of engine output. Returns null when it holds no complete result. */
export function parseInfo(text: string): { rank: number; line: EngineLine } | null {
  if (!text.startsWith('info ') || / (lower|upper)bound /.test(text)) return null
  const score = / score (cp|mate) (-?\d+)/.exec(text)
  const pv = / pv (.+)$/.exec(text)
  if (!score || !pv) return null
  const value = Number(score[2])
  const mate = score[1] === 'mate' ? value : undefined
  return {
    rank: Number(/ multipv (\d+)/.exec(text)?.[1] ?? 1),
    line: { cp: mate === undefined ? value : mate > 0 ? 10_000 : -10_000, mate, pv: pv[1].trim().split(' ') },
  }
}

let worker: Worker | null = null
let onText: (text: string) => void = () => {}
let onFail: (error: Error) => void = () => {}
let queue: Promise<unknown> = Promise.resolve()
const known = new Map<string, EngineLine[]>()

function start(): Worker {
  if (!worker) {
    worker = new Worker(new URL('engine/stockfish-19-lite-single.js', document.baseURI))
    worker.onmessage = (e) => onText(String(e.data))
    worker.onerror = () => {
      worker?.terminate()
      worker = null
      onFail(new Error('The engine did not load'))
    }
    worker.postMessage('uci')
  }
  return worker
}

function search(fen: string, moves: string[], count: number, signal: AbortSignal): Promise<EngineLine[]> {
  return new Promise((resolve, reject) => {
    const engine = start()
    const found: EngineLine[] = []
    const stop = () => engine.postMessage('stop')
    signal.addEventListener('abort', stop)
    onFail = (error) => {
      signal.removeEventListener('abort', stop)
      reject(error)
    }
    onText = (text) => {
      const info = parseInfo(text)
      if (info) found[info.rank - 1] = info.line
      // Even a stopped search ends with this, so the next one always starts clean.
      if (text.startsWith('bestmove')) {
        signal.removeEventListener('abort', stop)
        resolve(found)
      }
    }
    engine.postMessage(`setoption name MultiPV value ${count}`)
    engine.postMessage(`position fen ${fen}`)
    engine.postMessage(
      `go depth ${DEPTH} movetime ${MAX_MS}${moves.length ? ` searchmoves ${moves.join(' ')}` : ''}`,
    )
  })
}

/** The best lines from a position, best first. With `only`, looks at that one move. */
export function analyse(
  fen: string,
  signal: AbortSignal,
  { count = 1, only }: { count?: number; only?: string } = {},
): Promise<EngineLine[]> {
  const key = `${fen}|${only ?? count}`
  const run = queue.then(async () => {
    signal.throwIfAborted()
    const before = known.get(key)
    if (before) return before
    const lines = await search(fen, only ? [only] : [], only ? 1 : count, signal)
    signal.throwIfAborted()
    known.set(key, lines)
    return lines
  })
  queue = run.catch(() => {})
  return run
}
