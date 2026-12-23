import type { OpeningSource } from '../types'

export const scandinavian: OpeningSource = {
  id: 'scandinavian',
  name: 'Scandinavian Defence',
  side: 'black',
  eco: 'B01',
  lines: [
    {
      id: 'scandi-main',
      name: 'Main line, 3...Qa5',
      kind: 'main',
      moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2 e6 Qe2 Bb4 O-O-O Nbd7 a3 Bxc3 Bxc3 Qc7',
      yourPlans: [
        'Castle, usually kingside, and start with ...b5 to gain time on the bishop.',
        'Put a knight on d5 to block the d-file and trade the c3 bishop.',
        'Keep control of e4 with your f5 bishop.',
      ],
      theirPlans: [
        'Play Ne5 and push the kingside pawns.',
        'Break with d5 to open lines for the bishops.',
      ],
      arrows: ['b7b5', 'f6d5'],
    },
    {
      id: 'scandi-nf3',
      name: '3.Nf3, active line',
      kind: 'sideline',
      moves: 'e4 d5 exd5 Qxd5 Nf3 Bg4 Be2 Nc6 d4 O-O-O Be3 Nf6 O-O Qf5 c4 e5 d5 e4 Nd4 Nxd4 Bxd4 Bxe2 Qxe2 Bd6',
      yourPlans: [
        'Play ...Ng4 to threaten h2.',
        'Bring the h8 rook to e8 to support the e4 pawn.',
        'Use the e5 square for a queen or bishop.',
      ],
      theirPlans: [
        'Advance the queenside pawns with b4 and c5.',
        'Develop with Nc3 and attack e4, or trade on f6.',
      ],
      arrows: ['f6g4', 'h8e8'],
      moment: {
        at: '10.Nd4',
        san: 'dxc6',
        then: ['Rxd1', 'Rxd1', 'exf3', 'Rd8+', 'Kxd8'],
        kind: 'punish',
        why: "White takes the knight and misses that the d-pawn was shielding the queen. ...Rxd1 wins her, and White's follow-up doesn't bring enough back.",
      },
    },
    {
      id: 'scandi-advance',
      name: '2.e5 Advance',
      kind: 'sideline',
      moves: 'e4 d5 e5 Bf5 d4 e6 Bd3 Bxd3 Qxd3 c5 c3 Nc6 Nf3 Qb6 O-O Nge7 dxc5 Qxc5 Be3 Qa5',
      yourPlans: [
        'Put the knight on f5 to hit the e3 bishop, or on g6 to attack e5.',
        'Use the c-file with ...Rc8.',
        'Play ...Qa6 to trade queens when the endgame suits you.',
      ],
      theirPlans: [
        'Use d4 for a knight or bishop.',
        'Gain queenside space with b4.',
      ],
      arrows: ['e7f5', 'a8c8'],
      moment: {
        at: '6.c3',
        san: 'dxc5',
        then: ['Nc6', 'Nf3', 'Bxc5'],
        kind: 'punish',
        why: 'Taking on c5 gives up the centre. You develop with tempo, regain the pawn, and the e5 pawn is left without support.',
      },
    },
    {
      id: 'scandi-bc4',
      name: '4.Bc4, quiet set-up',
      kind: 'sideline',
      moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 Bc4 Nf6 d3 c6 Bd2 Qc7 Qe2 b5 Bb3 a5 a4 b4 Ne4 Nxe4 Qxe4 e6',
      yourPlans: [
        'Develop with ...Bd6 or ...Be7 and castle.',
        'Bring the knight to d7 and then c5 or f6 to hit the queen or the bishop.',
        'Play ...c5 later to give the c8 bishop the long diagonal.',
      ],
      theirPlans: [
        'Trade dark-squared bishops with Bf4.',
        'Castle and use the lead in development.',
      ],
      arrows: ['b8d7', 'f8d6'],
    },
    {
      id: 'scandi-d4',
      name: '3.d4 with c4',
      kind: 'sideline',
      moves: 'e4 d5 exd5 Qxd5 d4 Nc6 Nf3 Bg4 Be2 O-O-O c4 Qf5 Be3 Bxf3 Bxf3 Nxd4 Bxd4 Qe6+ Be2 Qe4 O-O Qxd4',
      yourPlans: [
        'Trade queens if you can. The extra pawn counts in an endgame.',
        'Develop with ...e6 and ...Nf6.',
        "Keep an eye on a7, White's first target.",
      ],
      theirPlans: [
        'Attack a7 with Qa4.',
        'Bring rooks to the d-file with gain of time on your queen.',
      ],
      arrows: ['e7e6', 'g8f6', 'd4d1'],
    },
  ],
}
