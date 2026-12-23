# Chess Openings Trainer

Learn chess openings, drill them from memory, and see the plans that follow.
18 openings, 324 lines on the site, at most 20 each. Another 1,991 rarer ones stay in the data files, hidden. They are being built out in depth one at a time:
see [docs/ADDING_LINES.md](docs/ADDING_LINES.md). Works on phone and laptop, and
offline after the first visit.

What it does and why: [docs/PRD.md](docs/PRD.md).

**Use it: https://rickyfarina.github.io/chess_openings/**

On an iPhone, open that link in Safari, tap Share, then Add to Home Screen.

Every push to `main` is tested and then published there automatically.

## Run it on your computer

You need [Node.js](https://nodejs.org) (the LTS version). In a terminal, inside this
folder:

```bash
npm install
```

```bash
npm run dev
```

Then open the address it prints, usually http://localhost:5173.

## Where things are

| Folder | What's in it |
| --- | --- |
| `src/data/openings` | The openings, one file each: moves, plans, traps |
| `src/lib` | Drill rules, review schedule, saved progress |
| `src/screens` | Home, opening page, Learn, Drill |
| `src/components` | Board, scoresheet, plans |
| `scripts` | Tools for choosing and checking lines |

## Add or change a line

Copy an existing line in `src/data/openings/<opening>.ts`, give it a new `id`, and
write its moves from move 1, separated by spaces. Then check it:

```bash
npm test
```

This catches illegal moves. To compare the moves with master games and Stockfish:

```bash
npm install --no-save stockfish
```

```bash
npm run verify -- italian
```

How often club players choose each move comes from the Lichess opening explorer. Asking
it needs a free Lichess API token with no permissions, in `LICHESS_TOKEN`. Never commit
the token. Without one, the tools fall back to a sample of about 8,700 games.

Keep the `id` of a line once you have drilled it. Progress is saved under that name.
