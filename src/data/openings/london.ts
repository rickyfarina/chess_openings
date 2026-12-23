import type { OpeningSource } from '../types'

export const london: OpeningSource = {
  id: 'london',
  name: 'London System',
  side: 'white',
  eco: 'D02, A46-A48',
  lines: [
    {
      id: 'london-main',
      name: 'Main line, ...Bd6',
      kind: 'main',
      moves: 'd4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Bd6 Bg3 O-O Bd3 b6 e4 Be7 e5 Nh5 a3 Nxg3 hxg3',
      yourPlans: [
        'Do not castle kingside. The rook belongs on h1.',
        'Bring the queen to c2 or e2 and increase the pressure on h7.',
        'Hold d4. The attack only works while your centre stands.',
      ],
      theirPlans: [
        'Block the diagonal with ...g6 or ...f5.',
        'Attack your centre with ...cxd4, ...f6 or ...Ba6 to trade the d3 bishop.',
      ],
      arrows: ['d3h7', 'h1h7'],
      moment: {
        at: '9...Be7',
        san: 'Bb7',
        then: ['e5', 'Be7', 'exf6', 'Bxf6'],
        kind: 'punish',
        why: 'Black develops and misses the fork. With the bishop on d6 and the knight on f6, e5 attacks both and wins a piece.',
      },
    },
    {
      id: 'london-qb6',
      name: 'The ...Qb6 challenge',
      kind: 'main',
      moves: 'd4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 Qb6 Qb3 c4 Qc2 g6 Ngf3 Bf5 Qc1 Bg7 Be2 O-O h3 Rfe8 O-O',
      yourPlans: [
        'Play b3 to attack the head of the pawn chain and open a file.',
        'Drop the bishop to h2 and keep control of e5.',
        'Reposition your queen to b2 or d1 once b2 is no longer a target.',
      ],
      theirPlans: [
        'Break with ...e5, which is what the rook on e8 is for.',
        'Support the queenside with ...Rac8 and ...a5.',
      ],
      arrows: ['b2b3', 'f4h2'],
      moment: {
        at: '7...g6',
        san: 'Bf5',
        then: ['Qxf5', 'Qxb2', 'Qb1', 'Qxc3', 'Ne2'],
        kind: 'punish',
        why: 'The usual trick, which works when your knight is on f3 and not d2. Here you can take the bishop, because after ...Qxb2 the queen comes back to b1 and covers the rook.',
      },
    },
    {
      id: 'london-kingside-fianchetto',
      name: "Against the King's Indian set-up",
      kind: 'main',
      moves: 'd4 Nf6 Bf4 g6 e3 Bg7 Nf3 O-O Be2 d6 h3 Nbd7 O-O Qe8 c4 e5 Bh2 Qe7 Nc3',
      yourPlans: [
        'Advance b4 and c5 to open the queenside.',
        'Jump into d5 with the knight if Black weakens it.',
        'Keep the tension on e5, so the h2 bishop ties Black to its defence.',
      ],
      theirPlans: [
        'Push ...e4 to gain space and then bring pieces to the kingside.',
        'Finish development with ...b6 and ...Bb7.',
      ],
      arrows: ['b2b4', 'c4c5', 'c3d5'],
      moment: {
        at: '9.Bh2',
        san: 'dxe5',
        then: ['dxe5', 'Nxe5', 'Nxe5', 'Bxe5', 'Qxe5'],
        kind: 'avoid',
        why: 'The e5 pawn looks loose, but the queen on e8 defends the square through the exchanges. Count the captures: you end up a piece down.',
      },
    },
    {
      id: 'london-bf5',
      name: 'Mirror set-up, 2...Bf5',
      kind: 'sideline',
      moves: 'd4 d5 Bf4 Bf5 e3 e6 c4 Nf6 Nc3 c6 Qb3 Qb6 c5 Qxb3 axb3 Nbd7 b4 Nh5 Bc7 Rc8 Be5',
      yourPlans: [
        'Attack a7 with your rook, and play b5 when it opens more lines.',
        'Develop with Nf3 and Be2, then castle.',
        'Gain space with g4, which hits both the f5 bishop and the h5 knight.',
      ],
      theirPlans: [
        'Protect the queenside with ...a6.',
        'Trade on e5 or play ...f6 to chase your bishop.',
      ],
      arrows: ['b4b5', 'g1f3', 'g2g4'],
      moment: {
        at: '6...Qb6',
        san: 'dxc4',
        then: ['Qxb7'],
        kind: 'punish',
        why: 'Black takes a pawn and forgets b7. Your queen takes it and hits the a8 rook. She can get out again safely.',
      },
    },
    {
      id: 'london-queens-indian',
      name: 'Against ...e6 and ...b6',
      kind: 'sideline',
      moves: 'd4 Nf6 Bf4 e6 e3 b6 Nf3 Bb7 Bd3 Be7 h3 O-O O-O c5 c3 d6 Nbd2 Nbd7 Qe2 a6 a4',
      yourPlans: [
        'Push e4 and then e5 to disturb the f6 knight.',
        'Play Bh2 when needed to stay on the diagonal.',
        'Use a5 to loosen the queenside.',
      ],
      theirPlans: [
        'Open the c-file with ...cxd4 and put a rook there.',
        'Prepare ...e5.',
      ],
      arrows: ['e3e4', 'f4h2'],
    },
  ],
}
