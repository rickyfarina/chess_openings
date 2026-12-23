import type { OpeningSource } from '../types'

export const english: OpeningSource = {
  id: 'english',
  name: 'English Opening',
  side: 'white',
  eco: 'A10-A39',
  lines: [
    {
      id: 'english-reversed-dragon',
      name: 'Reversed Dragon',
      kind: 'main',
      moves: 'c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 cxd5 Nxd5 Bg2 Nb6 O-O Be7 a3 O-O b4 Be6 Rb1 f6 d3',
      yourPlans: [
        'Put a knight on e4 and then c5.',
        "Push b5 to chase the c6 knight and increase the g2 bishop's reach.",
        'Trade the c1 bishop on e3 for the b6 knight if it helps you control c5.',
      ],
      theirPlans: [
        'Occupy d4 with the knight.',
        'Undermine your queenside with ...a5.',
      ],
      arrows: ['c3e4', 'b4b5', 'c1e3'],
      moment: {
        at: '6...Nb6',
        san: 'Be7',
        then: ['Nxe5', 'Nxc3', 'Nxc6', 'Nxd1', 'Nxd8'],
        kind: 'punish',
        why: 'If Black delays, the e5 pawn falls. The d5 knight is loose against your bishop, and in the string of captures that follows you come out a pawn ahead.',
      },
    },
    {
      id: 'english-symmetrical',
      name: 'Symmetrical, 7.d4',
      kind: 'main',
      moves: 'c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nf3 Nf6 O-O O-O d4 cxd4 Nxd4 Nxd4 Qxd4 d6 Qd3 a6 Bd2 Rb8 Rac1',
      yourPlans: [
        'Keep c4 supported with b3 and make ...b5 hard to achieve.',
        'Use Nd5 to provoke exchanges when they favour you.',
        'If ...b5 is stopped, expand with b4 yourself.',
      ],
      theirPlans: [
        'Break with ...b5 to open the b-file and the long diagonal.',
        'Develop with ...Be6 or ...Bf5 and gain time on your queen.',
      ],
      arrows: ['b2b3'],
    },
    {
      id: 'english-four-knights',
      name: 'Four Knights, 4...Bb4',
      kind: 'sideline',
      moves: 'c4 e5 Nc3 Nf6 Nf3 Nc6 g3 Bb4 Bg2 O-O O-O e4 Ng5 Bxc3 bxc3 Re8 f3 exf3 Nxf3 d5 d4',
      yourPlans: [
        'Use the f-file and put a knight on e5.',
        'Pin the f6 knight with Bg5 to increase the pressure.',
        'Resolve the centre with cxd5 when it opens lines for your bishops.',
      ],
      theirPlans: [
        'Occupy e4 with a knight.',
        'Target the c4 and c3 pawns, for example with ...Na5.',
      ],
      arrows: ['f3e5', 'c1g5'],
      moment: {
        at: '7.Ng5',
        san: 'Nd4',
        then: ['Nxd4'],
        kind: 'avoid',
        why: 'The knight looks centralised on d4, but nothing defends it. Your own d2 pawn blocks the queen, so it is simply lost.',
      },
    },
    {
      id: 'english-reti',
      name: 'Against ...e6 and ...d5',
      kind: 'sideline',
      moves: 'c4 e6 Nf3 d5 g3 Nf6 Bg2 Be7 O-O O-O b3 c5 Bb2 Nc6 e3 b6 Nc3 Bb7 cxd5 Nxd5 Nxd5 Qxd5 d4',
      yourPlans: [
        'Use a discovered attack on the queen with Ne5.',
        'Take on c5 and use the open d- and c-files.',
        'Bring the queen to e2 and rooks to c1 and d1.',
      ],
      theirPlans: [
        'Trade pieces along the d-file.',
        'Trade the light-squared bishops.',
      ],
      arrows: ['f3e5', 'd4c5'],
    },
    {
      id: 'english-botvinnik',
      name: 'Botvinnik set-up',
      kind: 'sideline',
      moves: 'c4 Nf6 Nc3 g6 g3 Bg7 Bg2 O-O e4 d6 Nge2 e5 O-O Nc6 d3 Nh5 Be3 f5 exf5 Bxf5 d4',
      yourPlans: [
        'Push d5 to drive the c6 knight away.',
        'Play h3 to prepare g4, which attacks two pieces.',
        'Put a knight on e4 or d5.',
      ],
      theirPlans: [
        'Trade on d4 and use the f-file.',
        'Bring the knight back with ...Nf6.',
      ],
      arrows: ['d4d5', 'h2h3', 'c3e4'],
    },
  ],
}
