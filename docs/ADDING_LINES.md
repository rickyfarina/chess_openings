# Building out an opening

The goal is about 20 lines an opening: 15 that cover most of what turns up in club games
(about 1600-2150 on Lichess) and the 5 commonest mistakes to punish. Don't write more than
that, and leave niche sidelines out. The answers must fit together. One opening is done at a time, in the order below.

## Queue

| Opening | Status |
| --- | --- |
| Italian | done: 66 lines |
| Ruy Lopez | done: 67 lines |
| Scotch | done: 51 lines |
| London | done: 84 lines |
| Queen's Gambit | done: 161 lines |
| 1...e5 (Black) | done: 220 lines |
| Caro-Kann | done: 289 lines |
| French | done: 281 lines |
| Najdorf | done: 398 lines |
| Scandinavian | done: 294 lines |
| Slav | done: 295 lines |
| Queen's Gambit Declined | done: 19 lines |
| Nimzo-Indian | done: 18 lines |
| King's Indian | done: 20 lines |
| Grünfeld | done: 20 lines |
| Pirc | done: 22 lines |
| Italian: add 2...d6 and 2...Nf6 | next (15% and 11% of replies to 2.Nf3, no line for either) |
| English | |
| Catalan | |

The larger counts are from before the limit of 20. The extra lines are still in the data files,
hidden from the site. `npm run frequency` picks the 20 and writes `src/data/shown.json`; to show
more, raise `SHOWN_LINES` or `SHOWN_MISTAKES` in `scripts/frequency.ts` and run it again.

## Steps

1. `npm install`, then `npm install --no-save stockfish`. Set `LICHESS_TOKEN` (see the README)
   to use millions of club games instead of the small sample. Lichess allows about 25
   questions a minute; answers are kept in `.cache`.
2. `npm run explore -- gaps <opening>` lists replies nobody has prepared for. Add the
   standard theory branches it misses. Take the most common ones only.
3. `npm run explore -- walk <side> 23 <moves>, <moves>` extends each candidate. It uses
   master games while at least 5 remain and Stockfish after that. Read the result: end a
   line in a settled position, not in the middle of an exchange, and don't use a move
   that only one weak game supports.
4. Write the lines in `src/data/openings/<opening>.ts`. Give every line a `group` (its
   variation, shown above its name), name it by its moves, and keep existing `id`s, since saved progress depends on them. Prefer one
   answer per position for your side over several.
5. Plans are short and written from the final position. No other prose: no move notes,
   summaries or introductions. Add a `moment` only for a real trap, and never state
   something in it that hasn't been checked.
6. Punish mistakes. This matters as much as the theory: most opponents leave it early and
   badly. `npm run explore -- mistakes <opening>` lists the bad moves club players really
   make from positions the lines reach, what each costs, and Stockfish's answer. Write a
   line for the five most likely ones, extended with `walk` until the
   advantage is clear and settled. Set `mistake` to the bad move (such as `4...Na5`), put
   the reasons it works in `yourPlans` (one or two short points) and leave `theirPlans`
   empty. Lines already written that answer a mistake get `mistake` too. `verify` checks
   that the move really is a mistake, that your answers keep the advantage, and that you
   end at least 1.2 pawns up. If a line fails that, it is not a punishment: list it as
   an ordinary line.
7. `npm run frequency -- <opening>` works out how often each line is met. The site uses
   it to order the lines and list them under Common (3% of games or more), Occasional
   (1-3%) and Rare. The tests fail for a line without a figure. Run it again whenever
   lines are added or their moves change.
8. Check, and fix whatever is flagged:

   ```bash
   npm test && npm run build
   npm run verify -- <opening>
   npm run browser-check -- <opening>
   npm run explore -- gaps <opening>
   ```

   An opening is done when it has about 20 lines, `verify` reports 0 problems and `gaps` lists no
   reply at 5% or more.

   If the only flag left names the played move itself as the better one (Scandinavian
   5...Bxf3 at the default 0.7 seconds a move), re-run the whole opening with
   `MOVE_TIME_MS=1500`. That run must report 0 problems; fix anything new it finds.
9. Update the queue above and the line count in `README.md`, commit, push to `main`, and
   check that the published site has the new lines.
