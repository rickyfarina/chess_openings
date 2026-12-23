import type { OpeningSource } from '../types'

export const caroKann: OpeningSource = {
  id: 'caro-kann',
  name: 'Caro-Kann Defence',
  side: 'black',
  eco: 'B10-B19',
  lines: [
    {
      id: 'caro-classical',
      name: 'Classical, 4...Bf5',
      kind: 'main',
      moves: 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Nf3 Nd7 h5 Bh7 Bd3 Bxd3 Qxd3 e6 Bd2 Ngf6 O-O-O Be7 Kb1 O-O',
      yourPlans: [
        'Break with ...c5 to open the c-file towards the white king.',
        'Support it with ...Qb6 or ...Qc7 and put your rooks on c8 and d8.',
        'Trade knights on e4 when offered, because it eases your position.',
      ],
      theirPlans: [
        'Plant a knight on e5 and support it with f4.',
        'Open the g-file with g4 and g5.',
      ],
      arrows: ['c6c5', 'a8c8'],
      moment: {
        at: '4...Bf5',
        san: 'Nd7',
        then: ['Qe2', 'Ngf6', 'Nd6#'],
        kind: 'avoid',
        why: 'The move ...Nd7 is playable, but after Qe2 the natural ...Ngf6 allows smothered mate, because the e7 pawn is pinned. If you ever go this way, answer Qe2 with ...Ndf6 instead.',
      },
    },
    {
      id: 'caro-advance',
      name: 'Advance, Short Variation',
      kind: 'main',
      moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3 cxd4 Nxd4 Ne7 Nd2 Nbc6 N2f3 Bg4 O-O Bxf3 Nxf3 Nf5 Bf4 Be7',
      yourPlans: [
        'Use the c-file with ...Rc8 and play ...Qb6 to hit b2.',
        'Castle, then consider ...f6 to dissolve the e5 pawn.',
        'Keep the knights on f5 and c6, where they restrict the bishops.',
      ],
      theirPlans: [
        'Solidify with c3 and use the bishops.',
        "Chase the f5 knight with g4, which loosens White's own king.",
      ],
      arrows: ['a8c8', 'd8b6'],
      moment: {
        at: '4.Nf3',
        san: 'h4',
        then: ['e6', 'g4', 'Be4', 'f3', 'Bg6', 'h5'],
        kind: 'avoid',
        why: 'Against 4.h4 the automatic ...e6 loses the bishop to a pawn hunt. Answer h4 with ...h5, which stops the pawns from running.',
      },
    },
    {
      id: 'caro-panov',
      name: 'Panov Attack',
      kind: 'sideline',
      moves: 'e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 e6 Nf3 Bb4 cxd5 Nxd5 Bd2 Nc6 Bd3 Be7 O-O O-O',
      yourPlans: [
        'Start with ...Nf6 or ...Bf6. The immediate ...b6 leaves the d5 knight short of support.',
        'Then develop with ...b6 and ...Bb7, or ...Bd7 and ...Rc8.',
        'Trade minor pieces and aim for an endgame against the d4 pawn.',
      ],
      theirPlans: [
        'Build an attack with Qe2-e4 and Bd3 against h7.',
        'Use e5 as a knight outpost.',
      ],
      arrows: ['c6b4', 'd5f6'],
    },
    {
      id: 'caro-nf3',
      name: '2.Nf3 and an early exchange',
      kind: 'sideline',
      moves: 'e4 c6 Nf3 d5 exd5 cxd5 d4 Nc6 c3 Nf6 Bf4 Bf5 Qb3 Qc8 Nbd2 e6 Nh4 Be4 Nxe4 Nxe4 Nf3 Bd6',
      yourPlans: [
        'Castle and support e4 with ...f5 if it is challenged.',
        'Take on f4 if White leaves the bishop there.',
        'Play on the queenside with ...a6 and ...b5.',
      ],
      theirPlans: [
        'Play Bd3 to challenge the e4 knight.',
        'Trade on d6 and use e5 for a knight.',
      ],
      arrows: ['e8g8', 'f7f5', 'd6f4'],
    },
    {
      id: 'caro-two-knights',
      name: 'Two Knights Attack',
      kind: 'sideline',
      moves: 'e4 c6 Nc3 d5 Nf3 Bg4 h3 Bxf3 Qxf3 e6 Be2 Nf6 O-O Nbd7 d4 dxe4 Nxe4 Nxe4 Qxe4 Nf6 Qd3 Be7',
      yourPlans: [
        'Castle, then put a knight on d5.',
        'Break with ...c5 after castling. Before that, Bb5+ is awkward.',
        'Gain some queenside space with ...a5.',
      ],
      theirPlans: [
        'Open the position for the two bishops with c4 and d5.',
        'Put rooks on d1 and e1.',
      ],
      arrows: ['e8g8', 'f6d5'],
      moment: {
        at: '3...Bg4',
        san: 'dxe4',
        then: ['Nxe4', 'Bf5', 'Ng3', 'Bg6', 'h4', 'h6', 'Ne5'],
        kind: 'avoid',
        why: "The automatic main-line plan fails here. White hasn't spent a move on d4, so Ne5 arrives a move early and your bishop on g6 is in trouble.",
      },
    },
    {
      id: 'caro-fantasy',
      name: 'Fantasy Variation, 3.f3',
      kind: 'sideline',
      moves: 'e4 c6 d4 d5 f3 e6 Nc3 Bb4 Bf4 Ne7 Qd3 b6 Ne2 Ba6 Qe3 O-O O-O-O c5 a3 Bxc3 Qxc3 Nd7',
      yourPlans: [
        'Put a rook on c8 to line up against the queen and king.',
        'Trade on d4 or e4 when it opens lines for you.',
        'Use the a6 bishop, which controls the light squares.',
      ],
      theirPlans: [
        'Pin the e7 knight with Bg5.',
        'Open the centre with exd5 or push e5.',
      ],
      arrows: ['a8c8', 'c5d4'],
    },
    {
      id: 'caro-exchange',
      name: 'Exchange, 4.Bd3',
      kind: 'sideline',
      moves: 'e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Nf6 Bf4 Bg4 Qb3 Qd7 Nd2 e6 Ngf3 Bxf3 Nxf3 Bd6 Bxd6 Qxd6 O-O O-O',
      yourPlans: [
        'Play ...Rab8 first, because ...b5 needs its support. Then push ...b5 and ...b4.',
        'Put a knight on e4 when it is well supported.',
        'Trade minor pieces and aim at the c3 pawn.',
      ],
      theirPlans: [
        'Use e5 for a knight and attack on the kingside.',
        'Stop your pawns with a4.',
      ],
      arrows: ['a8b8'],
    },
  ],
}
