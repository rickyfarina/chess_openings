import type { OpeningSource } from '../types'

export const french: OpeningSource = {
  id: 'french',
  name: 'French Defence',
  side: 'black',
  eco: 'C00-C19',
  lines: [
    {
      id: 'french-winawer',
      name: 'Winawer, 7.Qg4 O-O',
      kind: 'main',
      moves: 'e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4 O-O Bd3 Nbc6 Qh5 Ng6 Nf3 Qc7 Be3 c4 Bxg6 fxg6 Qg4 Qf7',
      yourPlans: [
        'Play ...Qf5 to trade queens or gain activity on the light squares.',
        'Reroute the bishop with ...Bd7 and target the a4 square.',
        "With queens off, White's doubled c-pawns become a lasting problem.",
      ],
      theirPlans: [
        'Use the dark squares, for example with a4 and a bishop on a3.',
        'Attack on the kingside with h4-h5.',
      ],
      arrows: ['f7f5', 'c8d7'],
    },
    {
      id: 'french-advance',
      name: 'Advance Variation',
      kind: 'main',
      moves: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 Nh6 b4 cxd4 cxd4 Nf5 Bb2 Bd7 Be2 Be7 O-O O-O',
      yourPlans: [
        'Take the c-file with ...Rfc8 or ...Rac8.',
        'Hit the b4 pawn with ...a5 to win the b5 or c4 squares.',
        "Break with ...f6 when White's pieces are busy guarding d4.",
      ],
      theirPlans: [
        'Chase the f5 knight with g4.',
        'Finish development with Nc3-a4 and use c5.',
      ],
      arrows: ['f8c8', 'a7a5', 'f7f6'],
      moment: {
        at: '6.a3',
        san: 'Bd3',
        then: ['cxd4', 'cxd4', 'Nxd4', 'Nxd4', 'Qxd4', 'Bb5+'],
        kind: 'avoid',
        why: 'White seems to leave d4 hanging. If you take it straight away, Bb5+ uncovers an attack on your queen and wins it. Play ...Bd7 first, and then the pawn is a real target.',
      },
    },
    {
      id: 'french-tarrasch',
      name: 'Tarrasch, 3...c5',
      kind: 'main',
      moves: 'e4 e6 d4 d5 Nd2 c5 exd5 exd5 Ngf3 Nc6 Bb5 Bd6 dxc5 Bxc5 O-O Ne7 Nb3 Bd6 Re1 O-O',
      yourPlans: [
        'Pin the f3 knight with ...Bg4 to loosen the grip on d4.',
        'Put rooks on c8 and e8 and a knight on e4 when possible.',
        'Use the b8-h2 diagonal to create threats against the king.',
      ],
      theirPlans: [
        'Blockade d4 with a knight.',
        'Trade dark-squared bishops with Bg5-h4-g3 or Be3-d4.',
      ],
      arrows: ['c8g4', 'f8e8'],
    },
    {
      id: 'french-nf3-exchange',
      name: '2.Nf3, Exchange with h3',
      kind: 'sideline',
      moves: 'e4 e6 Nf3 d5 exd5 exd5 d4 Nf6 Bd3 Bd6 O-O O-O h3 h6 Nc3 c6 Re1 Re8 Ne5 Nbd7 Bf4 Qc7',
      yourPlans: [
        'Trade on e5 when the count favours you.',
        'Reroute with ...Nf8 to e6 to hit the f4 bishop.',
        "Don't rush ...Ne4. For now it just loses a pawn.",
      ],
      theirPlans: [
        'Support e5 and add Qf3 for kingside pressure.',
        'Trade rooks along the e-file.',
      ],
      arrows: ['d7e5', 'd7f8'],
    },
    {
      id: 'french-nf3-e5',
      name: '2.Nf3 with e5 and c3',
      kind: 'sideline',
      moves: 'e4 e6 Nf3 d5 e5 c5 c3 d4 Bd3 Nc6 O-O Nge7 Re1 Ng6 g3 Be7 h4 f6',
      yourPlans: [
        'Castle and use the f-file.',
        'Put a knight on e5 after the pawns are traded.',
        'Develop with ...Bd7.',
      ],
      theirPlans: [
        'Push h5 to disturb the g6 knight.',
        'Use the e4 square for a bishop or knight.',
      ],
      arrows: ['e8g8', 'c8d7'],
    },
    {
      id: 'french-exchange',
      name: 'Exchange Variation',
      kind: 'sideline',
      moves: 'e4 e6 d4 d5 exd5 exd5 Nf3 Nf6 Bd3 Bd6 O-O O-O Bg5 Bg4 Nbd2 Nbd7 c3 c6 Qc2 Qc7 Rfe1 Rfe8',
      yourPlans: [
        "Reroute the bishop with ...Bh5 and ...Bg6 to trade White's best piece.",
        'Use the f4 square for a bishop or knight.',
        'Start a queenside minority attack with ...b5 if the kingside is quiet.',
      ],
      theirPlans: [
        'Use the same plans, starting with Bh4 and Bg3.',
        'Trade rooks on the e-file and play for a draw.',
      ],
      arrows: ['g4h5', 'd6f4'],
    },
    {
      id: 'french-kia',
      name: "King's Indian Attack, 2.d3",
      kind: 'sideline',
      moves: 'e4 e6 d3 d5 Nd2 Nf6 Ngf3 Be7 g3 O-O Bg2 c5 O-O Nc6 Re1 b5 e5 Nd7 Nf1 a5 h4 b4',
      yourPlans: [
        'Push ...a4 and ...a3 to weaken the long diagonal.',
        'Play ...Ba6 to pressure d3 and c4.',
        'Trade pieces that head for your king, especially on f4 and g5.',
      ],
      theirPlans: [
        'Bring a knight to g4 and push h5-h6.',
        'Place a bishop on f4 to support e5.',
      ],
      arrows: ['a5a4', 'c8a6'],
    },
  ],
}
