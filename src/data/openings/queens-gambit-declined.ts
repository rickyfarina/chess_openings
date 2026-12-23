import type { OpeningSource } from '../types'

export const queensGambitDeclined: OpeningSource = {
  id: 'queens-gambit-declined',
  name: "Queen's Gambit Declined",
  side: 'black',
  eco: 'D30-D69',
  lines: [
    {
      id: 'qgd-tartakower',
      name: 'Tartakower Variation',
      kind: 'main',
      moves: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6 cxd5 Nxd5 Bxe7 Qxe7 Nxd5 exd5 Rc1 Be6 Qa4 c5 Qa3 Rc8',
      yourPlans: [
        'Develop the knight to d7 and then f6 to support d5.',
        'Unpin with ...Qf8 or ...Kf8 if c5 comes under pressure.',
        'Use ...a5 and ...c4 to turn the pawns into a queenside majority.',
      ],
      theirPlans: [
        'Pile up on c5 with dxc5 and a rook on c1.',
        'Blockade the pawns by putting a piece on d4.',
      ],
      arrows: ['b8d7', 'a7a5'],
    },
    {
      id: 'qgd-exchange',
      name: 'Exchange Variation',
      kind: 'main',
      moves: 'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Nbd7 e3 c6 Bd3 Be7 Qc2 O-O Nf3 Re8 O-O Nf8 Rab1 a5 a3 Ng6',
      yourPlans: [
        'Occupy e4 with a knight, which also trades bishops.',
        'Bring the c8 bishop to g4, or trade it for the d3 bishop.',
        'After b4 and axb4, use the open a-file.',
      ],
      theirPlans: [
        'Carry out the minority attack with b4 and b5.',
        'Trade minor pieces so that c6 is harder for you to defend.',
      ],
      arrows: ['f6e4', 'c8g4'],
      moment: {
        at: '6.e3',
        san: 'Nxd5',
        then: ['Nxd5', 'Bxd8', 'Bb4+', 'Qd2', 'Kxd8'],
        kind: 'punish',
        why: 'The Elephant Trap. White thinks your knight is pinned and takes the pawn. Recapture anyway: the check on b4 wins the queen back and you are a piece up.',
      },
    },
    {
      id: 'qgd-bf4',
      name: '5.Bf4 System',
      kind: 'main',
      moves: 'd4 d5 c4 e6 Nc3 Nf6 Nf3 Be7 Bf4 O-O e3 c5 dxc5 Bxc5 Qc2 Nc6 a3 Qa5 Rd1 Be7 Nd2 e5 Bg5 d4 Nb3 Qd8',
      yourPlans: [
        'Play ...a5 to push the b3 knight away with ...a4.',
        'Develop the c8 bishop to e6 or g4 with tempo.',
        'Keep the pawns on d4 and e5 together while they restrict White.',
      ],
      theirPlans: [
        'Undermine d4 with exchanges and Be2 followed by castling.',
        'Take on f6 to win control of d5 and e4.',
      ],
      arrows: ['a7a5', 'c8e6'],
    },
    {
      id: 'qgd-colle',
      name: 'Against the Colle System',
      kind: 'sideline',
      moves: 'd4 d5 Nf3 Nf6 e3 e6 Bd3 c5 c3 Nc6 Nbd2 Bd6 O-O O-O dxc5 Bxc5 e4 Qc7 Qe2 h6 Bc2 Bb6',
      yourPlans: [
        "Trade on e4 when it leaves White's pieces awkward.",
        'Develop with ...Bd7 and bring rooks to the centre.',
        'Use ...Nh5 to jump to f4.',
      ],
      theirPlans: [
        'Push e5 to chase the f6 knight.',
        'Attack h7 with the queen and c2 bishop.',
      ],
      arrows: ['d5e4', 'c8d7', 'f6h5'],
    },
    {
      id: 'qgd-catalan',
      name: 'Against the Catalan',
      kind: 'sideline',
      moves: 'd4 d5 c4 e6 Nf3 Nf6 g3 Be7 Bg2 O-O O-O dxc4 Qc2 a6 Qxc4 b5 Qc2 Bb7 Bd2 Be4 Qc1 Nbd7',
      yourPlans: [
        'Play ...c5 as soon as it works.',
        'Put a rook on c8 to support it.',
        'Trade the light-squared bishops.',
      ],
      theirPlans: [
        'Stop ...c5 with Ba5 or Rc1.',
        'Chase the e4 bishop with Nbd2 or Nc3.',
      ],
      arrows: ['c7c5', 'a8c8'],
    },
    {
      id: 'qgd-london',
      name: 'Against the London System',
      kind: 'sideline',
      moves: 'd4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Bd6 Bg3 O-O Bd3 b6 Ne5 Bb7 f4 Ne7 O-O Ne4',
      yourPlans: [
        'Win the bishop pair with ...Nxg3.',
        'Kick the knight with ...f6.',
        'Bring the other knight to f5.',
      ],
      theirPlans: [
        'Trade on e4 and attack with Qh5.',
        'Swing a rook to h3 through f3.',
      ],
      arrows: ['e4g3', 'f7f6', 'e7f5'],
    },
  ],
}
