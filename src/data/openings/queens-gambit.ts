import type { OpeningSource } from '../types'

export const queensGambit: OpeningSource = {
  id: 'queens-gambit',
  name: "Queen's Gambit",
  side: 'white',
  eco: 'D06-D69',
  lines: [
    {
      id: 'qg-exchange',
      name: 'Declined, Exchange Variation',
      kind: 'main',
      moves: 'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 e3 Be7 Bd3 Nbd7 Qc2 O-O Nge2 Re8 O-O Nf8 f3',
      yourPlans: [
        'Centralise with Rad1, then play e4 when it is fully supported.',
        'Drop the bishop to f2 via h4 to protect d4.',
        'Switch to the minority attack with b4-b5 if the centre is locked down.',
      ],
      theirPlans: [
        'Hit the centre with ...c5 as soon as you commit to e4.',
        'Trade dark-squared bishops with ...Nh5 or ...N6d7.',
      ],
      arrows: ['a1d1', 'e2g3'],
      moment: {
        at: '5...c6',
        san: 'Nbd7',
        then: ['Nxd5', 'Nxd5', 'Bxd8', 'Bb4+', 'Qd2', 'Kxd8'],
        kind: 'avoid',
        why: "The Elephant Trap. The f6 knight looks pinned, so d5 seems free. It isn't: Black takes anyway, and the check on b4 wins back the queen with an extra piece. Play e3 instead.",
      },
    },
    {
      id: 'qg-accepted',
      name: "Queen's Gambit Accepted",
      kind: 'main',
      moves: 'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3 c5 O-O a6 Bb3 Nc6 Nc3 Be7 Qe2 cxd4 Rd1 O-O exd4',
      yourPlans: [
        'Look for d5 on every move. It opens the game when Black is least ready.',
        'Put a knight on e5 and build an attack on the king.',
        'Bring the c1 bishop to g5 to loosen the control of d5.',
      ],
      theirPlans: [
        'Blockade d5 with a knight.',
        'Hit the b3 bishop with ...Na5 and expand with ...b5 and ...Bb7.',
      ],
      arrows: ['d4d5', 'f3e5', 'c1g5'],
      moment: {
        at: '3...Nf6',
        san: 'b5',
        then: ['a4', 'c6', 'axb5', 'cxb5', 'Qf3'],
        kind: 'punish',
        why: 'Trying to keep the extra pawn fails. Once the pawns are pulled apart, Qf3 attacks the rook on a8 along the open diagonal and wins material.',
      },
    },
    {
      id: 'qg-slav',
      name: 'Slav Defence',
      kind: 'main',
      moves: 'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6 Bxc4 Bb4 O-O O-O Qe2 Nbd7 e4 Bg6 Bd3',
      yourPlans: [
        'Push e5 to gain kingside space and drive away the f6 knight.',
        'Develop the bishop to f4 to support e5.',
        'Trade light-squared bishops on your terms, then use your extra space.',
      ],
      theirPlans: [
        'Pin your knight with ...Bh5.',
        'Strike back with ...e5 or ...c5 before you are fully set up.',
      ],
      arrows: ['e4e5', 'c1f4'],
      moment: {
        at: '5...Bf5',
        san: 'b5',
        then: ['axb5', 'cxb5', 'Nxb5'],
        kind: 'punish',
        why: 'After a4 the pawn can no longer be held this way. You win a pawn back immediately and keep the better centre.',
      },
    },
    {
      id: 'qg-marshall',
      name: 'Marshall Defence, 2...Nf6',
      kind: 'sideline',
      moves: 'd4 d5 c4 Nf6 cxd5 Nxd5 Nf3 g6 e4 Nb6 h3 Bg7 Nc3 O-O Be2 Nc6 Be3 f5 exf5 Bxf5',
      yourPlans: [
        'Castle, then put a rook on e1 to use the half-open e-file.',
        'Push d5 to gain time on the c6 knight and open e6.',
        'Later, use e6 for a knight. Going to g5 at once drops the d4 pawn.',
      ],
      theirPlans: [
        'Pressure d4 with the g7 bishop.',
        'Play ...Nb4 to look at c2 and d5.',
      ],
      arrows: ['e1g1', 'd4d5'],
    },
    {
      id: 'qg-tarrasch',
      name: 'Tarrasch Defence',
      kind: 'sideline',
      moves: 'd4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 Nf6 Bg2 Be7 O-O O-O Bg5 cxd4 Nxd4 h6 Be3 Re8 Rc1',
      yourPlans: [
        'Trade on c6 at a good moment, then play against the c6 and d5 pawns.',
        'After trading on c6, use the c5 square for a bishop or knight.',
        'Add pressure on d5 with Qb3 and a rook on d1.',
      ],
      theirPlans: [
        'Use the e-file and the e4 square.',
        'Attack with ...Bg4 and ...Qd7, aiming at h3.',
      ],
      arrows: ['d4c6', 'd1b3'],
    },
    {
      id: 'qg-albin',
      name: 'Albin Countergambit',
      kind: 'sideline',
      moves: 'd4 d5 c4 e5 dxe5 d4 Nf3 Nc6 g3 Nge7 Bg2 Ng6 O-O Ngxe5 Nxe5 Nxe5 b3 Bc5 Bb2 O-O Nd2',
      yourPlans: [
        'Bring the knight to e4 to hit the c5 bishop, or to f3 to hit e5 and d4.',
        'Undermine d4 with e3.',
        'Expand with a3 and b4.',
      ],
      theirPlans: [
        'Support d4 with ...c5 after moving the bishop.',
        'Use the d3 square if you play e3 carelessly.',
      ],
      arrows: ['d2e4', 'd2f3', 'e2e3'],
      moment: {
        at: '4.Nf3',
        san: 'e3',
        then: ['Bb4+', 'Bd2', 'dxe3', 'Bxb4', 'exf2+', 'Ke2', 'fxg1=N+'],
        kind: 'avoid',
        why: 'The Lasker Trap. Attacking d4 with the e-pawn runs into a pawn that promotes to a knight with check on g1. It is one of the few openings where underpromotion wins.',
      },
    },
    {
      id: 'qg-semi-slav',
      name: 'Semi-Slav, Meran',
      kind: 'sideline',
      moves: 'd4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7 Bd3 dxc4 Bxc4 b5 Bd3 Bb7 O-O a6 e4 c5 d5',
      yourPlans: [
        'Take on e6 to expose the king and the e-file.',
        'Keep the bishop with Bc2 after ...c4.',
      ],
      theirPlans: [
        'Push ...c4 and use c5 for a knight.',
        'Close the centre with ...e5.',
      ],
      arrows: ['d5e6'],
    },
  ],
}
