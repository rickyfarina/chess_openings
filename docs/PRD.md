# PRD: Chess Openings Trainer

Status: v2.0 · Last updated: 2026-12-23

## 1. Problem

Learning an opening usually fails in one of two ways:

1. **Memorising without understanding.** You know the first eight moves, the
   opponent plays something else, and you have no idea what you were aiming for.
2. **Understanding without recall.** You read or watch something good, and two
   weeks later can't reproduce it at the board.

Existing tools tend to be good at one or the other, and many limit the useful
parts to paying users. This app puts both in one loop: understand a line, prove
you can play it from memory, know what to do when it ends, and see it again
just before you would have forgotten it.

## 2. Who it is for

One player, on the border between intermediate and advanced (~1500-1700), using
a phone and a laptop. That means:

- Lines run about 10-13 moves, not 5.
- Common sidelines are included, not only the main line.
- Almost no text. The board, the moves and short plans carry the content; there are no
  introductions, move-by-move notes or instructions.

It is a personal tool. No accounts, payments or social features.

## 3. Goals and success measures

| Goal | How we know it works |
| --- | --- |
| Recall lines under realistic conditions | A line reaches "solid" (clean recall at 14+ day spacing) |
| Know the plan when theory ends | Every line ends with plans for both sides, not just a final position |
| Easy to use in spare minutes | From opening the app to the first drill move in two taps or fewer |
| Content can be trusted | Every line passes automated legality and engine checks |

## 4. The core loop

1. **Learn.** Step through a line on the board.
2. **Recall.** The app plays the opponent; you play your side from memory.
3. **Plan.** When the line ends, you get the middlegame: your plans, their
   plans, and arrows on the board for the key ideas.
4. **Review.** The line is scheduled to come back. Clean recall pushes it
   further out; mistakes bring it back sooner.

## 5. Requirements for v1

### 5.1 Content

- 18 openings, 351 lines on the site: at most 20 each, the ones that cover most of what is met, plus the five commonest mistakes to punish. 2,019 rarer lines are kept in the data files but hidden. Depth comes before breadth: openings are built out one at a
  time until every reply common in club games is covered (all 18 are done).
  Order and method: [ADDING_LINES.md](ADDING_LINES.md).
  - **White:** Italian, Ruy Lopez, Scotch, Queen's Gambit, London, Catalan,
    English.
  - **Black against 1.e4:** 1...e5, Najdorf Sicilian, Caro-Kann, French,
    Scandinavian, Pirc.
  - **Black against 1.d4:** Queen's Gambit Declined, Slav, Nimzo-Indian, King's
    Indian, Grünfeld.
- An opening's lines run from most to least common under three headings, Common,
  Occasional and Rare, each with its own mixed drill. Above them, Punish
  mistakes lists lines that refute bad moves club players really make. Built-out openings also show each
  line's variation.
- Each line ends with short plans for both sides, and where useful has one critical moment: a
  mistake to avoid, a mistake to punish, or a tactic worth knowing.

### 5.2 Drill behaviour

- Move by dragging or by tapping the piece and then the square.
- **Wrong move:** it is taken back and you are told it isn't the move. A second
  miss at the same point shows the answer. You must then play the
  correct move to continue.
- **Known mistake:** if the wrong move is one the content warns about, the app
  says specifically why it fails.
- **Right move, different line:** if the move belongs to another line of the same
  opening, the app says so and does not count it as an error.
- **Hint:** highlights the piece to move. Counts as a slip.
- **Mixed drill:** picks lines at random and hides the line's name, so you have to
  respond to what is on the board, as in a real game.

### 5.3 Review schedule

Lines move through fixed intervals: **1, 3, 7, 14, 30, 60 days**.

| Result | Effect |
| --- | --- |
| Clean (no mistakes or hints), line was due | Next interval up |
| Clean, but line was not yet due | No change; extra practice doesn't inflate the schedule |
| One slip | Drop one level, back tomorrow |
| Two or more slips | Back to the start, due again immediately |

Fixed intervals are deliberately simpler than an adaptive algorithm. They are
predictable, and with ~120 lines the extra precision would not be noticeable.

### 5.4 Progress

- Home screen shows what is due today and progress for each opening.
- Progress is stored in the browser on that device. It can be exported to a file
  and imported on another device.

### 5.5 Analysis board

- In Learn, playing any move other than the line's opens an analysis board with the engine's verdict on it: how good
  it is, what best play leads to, and why, compared with the better move and the line's move.
- *Analyse* opens the same board from any position. After a miss in a drill, *Why not ...?* does too.
- Any move can be tried from there, and tapping a move in a continuation plays up to it. *Back to the line* returns
  to the same place.
- Stockfish (lite build, 1.8 MB, in `public/engine`) runs in the browser, so it is free and works offline.
- Reasons are worked out from the positions, not written by hand: material, mate, castling, pawn structure, bishop
  pair, development, and pieces that have to move again. When none applies, it says so.

### 5.6 Platform and quality

- Website that works on phone and laptop, installable to the iPhone home screen.
- Works offline after the first load.
- Light and dark mode; keyboard navigation in Learn; reduced-motion respected.
- No running costs: no server and no paid services.

## 6. Out of scope for v1

- Automatic syncing between devices (needs a server and login)
- Playing against an engine from the final position
- Importing your own games or custom lines
- Accounts, sharing, leaderboards

## 7. Content accuracy

Wrong theory is worse than no theory, so content is checked in two ways:

1. **On every change (automated tests):** every move is legal, arrows start on the right pieces, and lines within an
   opening are distinct.
2. **When content is added (`npm run verify`):** every move is looked up in the Lichess
   masters database, and Stockfish evaluates every position. Moves that lose significant
   ground are flagged, as are "mistakes" that are not really mistakes and plans that fail
   if played at once. Moves with no master game behind them are listed.

The engine confirms that moves are sound. It cannot confirm that the written
plans are the best way to explain a position, so those remain editorial.

## 8. Technical approach

| Choice | Reason |
| --- | --- |
| React + TypeScript + Vite | Widely used, well documented, free |
| `chess.js` | Handles the rules of chess |
| `react-chessboard` | Board with touch support |
| Browser storage | No server, no cost |
| Openings as plain data files | New lines can be added without touching app code |

## 9. Roadmap

- **v1:** everything in section 5.
- **v1.1 (done):** Catalan, Slav, Queen's Gambit Declined, 1...e5 for Black, Pirc and
  Scandinavian.
- **v1.2 (done):** 48 more sidelines, with main lines and sidelines separated on each
  opening page and in the mixed drill.
- **v1.3 (done):** coverage for club play. Replies that were common in about 8,000 public
  Lichess games rated 1600-2150 but missing from the app were added, rarely played endings
  were re-routed, and every move was compared with the Lichess masters database.
- **v2.0 (done):** text cut to plans and traps, lines sorted by how often they are met,
  openings built out one at a time.
- **v2 candidates:** play on against an engine from the end of a line; import games
  from Lichess or Chess.com and show where you left your preparation; sync.

## 10. Risks

| Risk | Response |
| --- | --- |
| Progress lost if browser data is cleared (iPhones can do this for sites that go unused) | Export to file; installing to the home screen reduces the risk |
| Several good moves exist but the drill expects one | Sibling lines are recognised; other sound moves are described as "not the line", not as bad |
| Content takes longer than code | Simple data format and automated checks keep each new line cheap |
