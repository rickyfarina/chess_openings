import type { OpeningSource } from '../types'

export const ruyLopez: OpeningSource = {
  id: 'ruy-lopez',
  name: 'Ruy Lopez',
  side: 'white',
  eco: 'C60-C99',
  lines: [
    {
      id: 'ruy-chigorin',
      name: 'Closed, Chigorin',
      kind: 'main',
      moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Na5 Bc2 c5 d4 Qc7 Nbd2 cxd4 cxd4 Nc6 Nb3',
      yourPlans: [
        'Develop with Be3 and Rc1 to contest the c-file.',
        'Push d5 when it gains time on the c6 knight, then play on both wings.',
        'Bring pieces towards the kingside, where the c2 bishop is waiting for the centre to open.',
      ],
      theirPlans: [
        'Push ...a5-a4 to chase your b3 knight.',
        'Use the c-file, often with ...Bd7 and ...Rfc8.',
      ],
      arrows: ['c1e3', 'd4d5'],
      moment: {
        at: '8.c3',
        san: 'd4',
        then: ['Nxd4', 'Nxd4', 'exd4', 'Qxd4', 'c5', 'Qd5', 'Be6', 'Qc6+', 'Bd7', 'Qd5', 'c4'],
        kind: 'avoid',
        why: "The Noah's Ark Trap. Pushing d4 before c3 tempts you to recapture with the queen, and then the c-pawn traps your bishop on b3. This is why c3 comes first.",
      },
    },
    {
      id: 'ruy-berlin',
      name: 'Berlin Defence, 4.d3',
      kind: 'main',
      moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 c3 O-O O-O d6 h3 Ne7 d4 Bb6 Bd3 Ng6 Nbd2 Re8 Re1',
      yourPlans: [
        'Use Nc4 to challenge the b6 bishop, or Nf1-g3 to head for f5.',
        'Gain queenside space with a4, which also bothers the bishop.',
        'Keep the d4-e5 tension until a trade or a push clearly helps you.',
      ],
      theirPlans: [
        'Play ...c6 and then ...d5 to break the centre.',
        'Use the g6 knight to jump to f4.',
      ],
      arrows: ['d2c4', 'a2a4'],
      moment: {
        at: '4...Bc5',
        san: 'Ne7',
        then: ['Nxe5', 'c6', 'Nc4', 'd6', 'Ba4', 'b5'],
        kind: 'avoid',
        why: 'The Mortimer Trap. Black seems to leave e5 hanging. If you grab it, ...c6 hits the bishop and ...d6 leaves the pieces with too few squares, so one of them falls. Just carry on with a normal move such as d4 or O-O.',
      },
    },
    {
      id: 'ruy-open',
      name: 'Open Variation',
      kind: 'sideline',
      moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 d4 b5 Bb3 d5 dxe5 Be6 Nbd2 Nc5 c3 d4 Bxe6 Nxe6 cxd4 Ncxd4 a4',
      yourPlans: [
        'Put the knight on e4, where it eyes c5, d6 and f6.',
        'Open the a-file with axb5 and pressure a6.',
        'Use the e5 pawn as cover for a kingside build-up.',
      ],
      theirPlans: [
        'Castle quickly and trade a pair of knights.',
        'Push ...c5 to turn the queenside majority into something useful.',
      ],
      arrows: ['d2e4', 'a4b5'],
      moment: {
        at: '6...b5',
        san: 'exd4',
        then: ['Re1', 'd5', 'Nxd4', 'Bd6', 'Nxc6', 'Bxh2+', 'Kh1', 'Qh4', 'Rxe4+', 'dxe4', 'Qd8+', 'Qxd8', 'Nxd8+', 'Kxd8', 'Kxh2'],
        kind: 'punish',
        why: 'The Riga Variation looks frightening because of the bishop sacrifice on h2. Know the answer: Rxe4+ and Qd8+ force the queens off, and you come out ahead with two minor pieces for a rook and pawns.',
      },
    },
    {
      id: 'ruy-old-steinitz',
      name: 'Steinitz, 3...d6',
      kind: 'sideline',
      moves: 'e4 e5 Nf3 Nc6 Bb5 d6 d4 Bd7 Nc3 exd4 Nxd4 g6 Be3 Bg7 Qd2 Nf6 Bxc6 bxc6 Bh6',
      yourPlans: [
        'Castle long and put pressure on d6.',
        'Push h4-h5 later if Black castles short.',
        'After the trade on h6, answer ...Ng4 with Qd2.',
      ],
      theirPlans: [
        'Break with ...c5 to chase the d4 knight.',
        'Use the open b-file against a king on c1.',
      ],
      arrows: ['e1c1'],
    },
    {
      id: 'ruy-classical',
      name: 'Classical, 3...Bc5',
      kind: 'sideline',
      moves: 'e4 e5 Nf3 Nc6 Bb5 Bc5 O-O d6 c3 Bd7 d4 Bb6 Bg5 f6 Be3 Nge7 a4 O-O Na3',
      yourPlans: [
        'Bring the knight to c4 to trade the b6 bishop.',
        'Put a bishop on c4 to use the diagonal towards g8.',
        'Push a5 when it gains time.',
      ],
      theirPlans: [
        'Trade on d4 and play ...d5 to free the position.',
        'Prepare ...f5.',
      ],
      arrows: ['a3c4', 'b5c4', 'a4a5'],
    },
    {
      id: 'ruy-zaitsev',
      name: 'Early ...b5 and ...Bb7',
      kind: 'sideline',
      moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 b5 Bb3 Nf6 O-O Be7 Re1 d6 c3 O-O h3 Bb7 d4 Re8 Nbd2',
      yourPlans: [
        'Continue Nf1 and Ng3, or play a4 to test b5.',
        'Keep the bishop with Bc2 when ...Na5 comes.',
        'Push d5 when it shuts out the b7 bishop.',
      ],
      theirPlans: [
        'Regroup with ...Bf8 and add pressure on e4.',
        'Hit back with ...Na5 and ...c5.',
      ],
      arrows: ['d2f1', 'a2a4', 'd4d5'],
    },
    {
      id: 'ruy-anti-marshall',
      name: 'Anti-Marshall, 8.a4',
      kind: 'sideline',
      moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O a4 Bb7 d3 d6 Nbd2 Na5 Ba2 c5 Nf1 b4 Ne3',
      yourPlans: [
        'Put a knight on f5.',
        'Use the c4 square, for example with Nc4.',
        'Later play c3 to open queenside lines.',
      ],
      theirPlans: [
        'Bring the a5 knight back through c6 to d4.',
        'Expand with ...c4 at a good moment.',
      ],
      arrows: ['e3f5'],
    },
    {
      id: 'ruy-schliemann',
      name: 'Schliemann, 3...f5',
      kind: 'sideline',
      moves: 'e4 e5 Nf3 Nc6 Bb5 f5 d3 fxe4 dxe4 Nf6 O-O Bc5 Bxc6 bxc6 Nxe5 O-O Bg5 Qe8 Bxf6 Rxf6 Nd3 Bb6 Nd2',
      yourPlans: [
        'Bring the d2 knight to f3 to cover the king.',
        'Advance with e5 when it gains time on the rook.',
        'Trade the dark-squared bishop or limit it with c3 and Kh1.',
      ],
      theirPlans: [
        'Play ...d5 to open lines for the bishops.',
        'Bring the queen and rook against f2 and h2.',
      ],
      arrows: ['d2f3', 'e4e5'],
    },
    {
      id: 'ruy-steinitz-deferred',
      name: 'Steinitz Deferred, 4...d6',
      kind: 'sideline',
      moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 c3 Bd7 d4 Nf6 O-O Be7 Re1 O-O Nbd2 Re8 Nf1 h6 Ng3 Bf8 Bc2',
      yourPlans: [
        'Play h3 and Be3 to complete development.',
        "Jump to f5 when it can't be easily traded.",
        'Push d5 when it gains time on the c6 knight.',
      ],
      theirPlans: [
        'Regroup with ...g6 and ...Bg7.',
        'Expand with ...b5 and ...a5.',
      ],
      arrows: ['c1e3', 'h2h3'],
      moment: {
        at: '5.c3',
        san: 'd4',
        then: ['b5', 'Bb3', 'Nxd4', 'Nxd4', 'exd4', 'Qxd4', 'c5', 'Qd5', 'Be6', 'Qc6+', 'Bd7', 'Qd5', 'c4'],
        kind: 'avoid',
        why: "The Noah's Ark Trap again, in the move order where it appears most often. If you play d4 before c3 and recapture with the queen, your bishop gets trapped on b3.",
      },
    },
  ],
}
