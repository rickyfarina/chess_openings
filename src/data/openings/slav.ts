import type { OpeningSource } from '../types'

export const slav: OpeningSource = {
  id: 'slav',
  name: 'Slav Defence',
  side: 'black',
  eco: 'D10-D19',
  lines: [
    {
      id: 'slav-czech',
      name: 'Main line, 4...dxc4',
      kind: 'main',
      moves: 'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6 Bxc4 Bb4 O-O Nbd7 Qe2 Bg6 e4 O-O Bd3 Bh5',
      yourPlans: [
        'Break with ...e5 to challenge the centre at once.',
        'Use ...c5 instead if White pushes e5 first.',
        'Trade on f3 if it helps you win control of d4.',
      ],
      theirPlans: [
        'Push e5 to gain kingside space.',
        'Break the pin with h3 or Qe3.',
      ],
      arrows: ['e6e5', 'c6c5'],
      moment: {
        at: '5.a4',
        san: 'e3',
        then: ['b5', 'a4', 'b4'],
        kind: 'know',
        why: 'If White lets you play ...b5, take the space. When a4 comes, push past with ...b4. White will get the c4 pawn back, but you gain time on the knight and stand well.',
      },
    },
    {
      id: 'slav-exchange',
      name: 'Exchange Variation',
      kind: 'main',
      moves: 'd4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 Nf3 Nc6 Bf4 Bf5 e3 e6 Bd3 Bxd3 Qxd3 Bd6 Bxd6 Qxd6 O-O O-O',
      yourPlans: [
        'Take the c-file with ...Rfc8.',
        'Bring a knight to c4 through a5.',
        "Gain queenside space with ...a6 and ...b5 when it doesn't give up c5.",
      ],
      theirPlans: [
        'Contest the c-file with a rook on c1.',
        'Plant a knight on e5 and support it with f4.',
      ],
      arrows: ['f8c8', 'c6a5'],
    },
    {
      id: 'slav-quiet',
      name: 'Slow Slav, 4.e3',
      kind: 'main',
      moves: 'd4 d5 c4 c6 Nf3 Nf6 e3 Bf5 Nc3 e6 Nh4 Bg6 Nxg6 hxg6 Bd3 Nbd7 O-O Bd6 h3 dxc4 Bxc4 Nb6 Bb3 e5',
      yourPlans: [
        'Play ...Qe7 to support e5, which lets you castle queenside.',
        'Trade on d4 to leave White with an isolated pawn when it suits you.',
        'Keep the h8 rook where it is until the attack is clearly not working.',
      ],
      theirPlans: [
        'Open the position further for the two bishops.',
        'Trade on e5 and develop quickly with e4 and Be3.',
      ],
      arrows: ['d8e7', 'e5d4'],
    },
    {
      id: 'slav-nc3-e3',
      name: '3.Nc3 with e3',
      kind: 'sideline',
      moves: 'd4 d5 c4 c6 Nc3 Nf6 e3 e6 Nf3 Nbd7 Qc2 Bd6 Bd3 O-O O-O dxc4 Bxc4 b5 Be2 Bb7 Rd1 Qc7',
      yourPlans: [
        'Break with ...c5 after ...a6, or with ...e5.',
        'Put rooks on c8 and e8.',
        'Push ...b4 to drive the c3 knight away.',
      ],
      theirPlans: [
        'Push e4 and e5 to chase your pieces.',
        'Stop ...c5 by controlling the square.',
      ],
      arrows: ['e6e5', 'a7a6', 'b5b4'],
    },
    {
      id: 'slav-nc3-bg5',
      name: '3.Nc3 with 4.Bg5',
      kind: 'sideline',
      moves: 'd4 d5 c4 c6 Nc3 Nf6 Bg5 Ne4 Nxe4 dxe4 Qd2 Bf5 e3 Nd7 Ne2 h6 Bh4 g5 Bg3 Bg7 Nc3 e5',
      yourPlans: [
        'Trade on d4 to open the g7 bishop.',
        'Play ...Bg6 so e4 stays protected.',
        'Castle short once the centre is clear.',
      ],
      theirPlans: [
        'Attack e4 with Be2 and Qc2.',
        'Hit the kingside pawns with h4.',
      ],
      arrows: ['e5d4', 'f5g6', 'e8g8'],
    },
    {
      id: 'slav-qc2',
      name: '4.Qc2',
      kind: 'sideline',
      moves: 'd4 d5 c4 c6 Nf3 Nf6 Qc2 dxc4 Qxc4 Bf5 g3 e6 Bg2 Nbd7 O-O Be7 Nc3 O-O Re1 Ne4 Qb3 Qb6',
      yourPlans: [
        'Trade on c3 or b3 when it helps your structure.',
        'Break with ...c5 or ...e5.',
        'Keep the f5 bishop on its diagonal.',
      ],
      theirPlans: [
        'Win e4 back with Nh4 or Nd2.',
        'Expand with e4 if the knight is traded.',
      ],
      arrows: ['e4c3', 'b6b3', 'c6c5'],
    },
    {
      id: 'slav-geller',
      name: 'Geller Gambit, 5.e4',
      kind: 'sideline',
      moves: 'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e4 b5 e5 Nd5 a4 e6 axb5 Nxc3 bxc3 cxb5 Ng5 Bb7 Qh5 g6 Qg4 Be7',
      yourPlans: [
        'Put a bishop or knight on d5, where nothing can move it.',
        'Trade the g5 knight to ease the pressure.',
        'Advance the queenside pawns later with ...a5 and ...b4.',
      ],
      theirPlans: [
        'Push h4-h5 to open the kingside.',
        'Use the f6 and h6 squares.',
      ],
      arrows: ['b7d5', 'e7g5', 'a7a5'],
    },
  ],
}
