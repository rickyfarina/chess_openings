import type { OpeningSource } from '../types'

export const grunfeld: OpeningSource = {
  id: 'grunfeld',
  name: 'Grünfeld Defence',
  side: 'black',
  eco: 'D70-D99',
  lines: [
    {
      id: 'grunfeld-exchange',
      name: 'Exchange, Classical 7.Bc4',
      kind: 'main',
      moves: 'd4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2 Nc6 Be3 O-O O-O Bg4 f3 Na5 Bd3 cxd4 cxd4 Be6',
      yourPlans: [
        'Occupy c4 with the bishop or the knight.',
        'Take the c-file with ...Rc8.',
        'After d5 Bxa1 Qxa1, play ...f6 to blunt the pressure on the long diagonal.',
      ],
      theirPlans: [
        'Push d5, either as an exchange sacrifice or after preparation with Rc1.',
        'Attack the king with f4-f5 and Qd2-h6.',
      ],
      arrows: ['e6c4', 'a8c8'],
    },
    {
      id: 'grunfeld-russian',
      name: 'Russian System, 5.Qb3',
      kind: 'main',
      moves: 'd4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3 dxc4 Qxc4 O-O e4 Nc6 Be2 e5 d5 Nd4 Nxd4 exd4 Qxd4 c6',
      yourPlans: [
        'Open the centre with ...cxd5.',
        'Put a rook on e8 to pressure e4.',
        'Gain time on the queen with discovered attacks by the f6 knight.',
      ],
      theirPlans: [
        'Step out of the diagonal with Qc4 or Qd3 and castle.',
        'Return the pawn to reach a calmer position.',
      ],
      arrows: ['c6d5', 'f8e8'],
    },
    {
      id: 'grunfeld-bf4',
      name: '4.Bf4 System',
      kind: 'sideline',
      moves: 'd4 Nf6 c4 g6 Nc3 d5 Bf4 Bg7 e3 c5 dxc5 Qa5 Rc1 dxc4 Bxc4 O-O Nf3 Qxc5 Bb3 Nc6 O-O Qa5 h3 Bf5',
      yourPlans: [
        'Jump into e4 with the knight to trade pieces and open your g7 bishop.',
        'Bring a rook to d8 to contest the open file.',
        'Pressure the queenside pawns, especially b2 and a2.',
      ],
      theirPlans: [
        'Use the d5 square with a knight.',
        'Push e4 to gain time on the f5 bishop.',
      ],
      arrows: ['f6e4', 'a8d8'],
      moment: {
        at: '7.Rc1',
        san: 'cxd5',
        then: ['Nxd5', 'Qxd5', 'Bxc3+', 'bxc3', 'Qxc3+', 'Ke2', 'Qxa1'],
        kind: 'punish',
        why: 'Grabbing d5 opens the diagonal. Give up the knight, take on c3 with check, and you win the rook on a1.',
      },
    },
    {
      id: 'grunfeld-rb1',
      name: 'Modern Exchange, 8.Rb1',
      kind: 'sideline',
      moves: 'd4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5 Rb1 O-O Be2 cxd4 cxd4 Qa5+ Bd2 Qxa2 O-O Bg4',
      yourPlans: [
        'Trade on f3 to weaken d4.',
        'Bring the queen back to e6.',
        'Develop with ...Nc6 or ...b6, then push the a-pawn.',
      ],
      theirPlans: [
        'Take on b7 and use the seventh rank.',
        'Push d5 to restrict your pieces.',
      ],
      arrows: ['g4f3', 'a2e6', 'b7b6'],
    },
    {
      id: 'grunfeld-quiet',
      name: 'Quiet System, e3',
      kind: 'sideline',
      moves: 'd4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 e3 O-O Be2 c5 O-O cxd4 exd4 Nc6 h3 dxc4 Bxc4 Na5 Be2 Be6',
      yourPlans: [
        'Blockade with ...Nd5 or ...Bd5.',
        'Use the c-file with ...Rc8.',
        'Trade minor pieces, then add pressure on d4.',
      ],
      theirPlans: [
        'Use e5 and the e-file for activity.',
        'Push d5 if you lose control of it.',
      ],
      arrows: ['e6d5', 'a8c8'],
    },
    {
      id: 'grunfeld-fianchetto',
      name: 'Fianchetto, g3',
      kind: 'sideline',
      moves: 'd4 Nf6 c4 g6 g3 Bg7 Bg2 d5 cxd5 Nxd5 Nf3 O-O O-O Nb6 Nc3 Nc6 e3 Re8 Re1 e5 d5 Na5',
      yourPlans: [
        'Undermine d5 with ...c6.',
        'Bring a knight to c4.',
        'Develop with ...Bg4 or ...Bf5.',
      ],
      theirPlans: [
        'Support d5 with e4.',
        'Trade your b6 knight and push the d-pawn.',
      ],
      arrows: ['c7c6', 'a5c4'],
    },
  ],
}
