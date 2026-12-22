# Chess Openings Trainer

Learn chess openings, drill them from memory, and know what to do in the
middlegame that follows. 18 openings, 102 lines. Works on phone and laptop, and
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
| `src/data/openings` | The openings: moves, explanations, plans. Files starting `deep-` hold the extra sidelines |
| `src/lib` | Drill rules, review schedule, saved progress |
| `src/screens` | Home, opening page, Learn, Drill |
| `src/components` | Board, scoresheet, middlegame panel |

## Add or change a line

Lines are plain text: one move per row, then the reason.

```
Bc4 Puts the bishop on its most active diagonal, facing f7.
Nf6
```

Copy an existing line in `src/data/openings`, give it a new `id`, and check it:

```bash
npm test
```

This catches illegal moves and missing explanations. To have Stockfish check that
the moves are good (about a minute):

```bash
npm install --no-save stockfish
```

```bash
npm run check:engine
```

Keep the `id` of a line once you have drilled it. Progress is saved under that name.
