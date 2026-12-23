/**
 * Plays lines through the built site in a real browser, move by move:
 *
 *   npm run build && npm run browser-check -- italian
 *
 * Needs Playwright with Chromium, which is not a project dependency.
 */
import { createRequire } from 'node:module'
import { Chess } from 'chess.js'
import { preview } from 'vite'
import { allLines, isYourPly } from '../src/data'

const { chromium } = createRequire(import.meta.url)('playwright')
const wanted = process.argv[2]
const lines = allLines.filter((l) => !wanted || l.openingId === wanted)
const server = await preview({ preview: { port: 4179, strictPort: true }, logLevel: 'error' })
const site = 'http://localhost:4179/#/'
const browser = await chromium.launch()
const problems: string[] = []
let passed = 0

const queue = [...lines]
await Promise.all(
  Array.from({ length: 6 }, async () => {
    const context = await browser.newContext({ viewport: { width: 1000, height: 750 }, reducedMotion: 'reduce' })
    const page = await context.newPage()
    page.setDefaultTimeout(30_000)
    page.on('pageerror', (e: Error) => problems.push(e.message))
    await page.clock.install()
    for (let line = queue.shift(); line; line = queue.shift()) {
      try {
        await page.goto(`${site}drill/${line.id}`)
        for (const [ply, san] of line.moves.entries()) {
          if (!isYourPly(line, ply)) {
            await page.clock.runFor(500)
            continue
          }
          const { from, to } = new Chess(line.fens[ply]).move(san)
          await page.locator('.controls button:has-text("Show move"):not([disabled])').waitFor()
          await page.locator(`[data-square="${from}"]`).click()
          await page.locator(`[data-square="${to}"]`).click()
        }
        await page.clock.runFor(500)
        await page.getByText('Clean recall').waitFor()
        passed++
      } catch (e) {
        problems.push(`${line.id}: ${(e as Error).message.split('\n')[0]}`)
      }
    }
  }),
)
console.log(`${passed} of ${lines.length} lines play through`)
problems.forEach((p) => console.log(`! ${p}`))
await browser.close()
await server.close()
process.exit(problems.length ? 1 : 0)
