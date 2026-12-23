import type { OpeningSource } from '../types'

export const nimzoIndian: OpeningSource = {
  id: 'nimzo-indian',
  name: 'Nimzo-Indian Defence',
  side: 'black',
  eco: 'E20-E59',
  lines: [
    {
      id: 'nimzo-rubinstein',
      name: 'Rubinstein, 4.e3',
      kind: 'main',
      moves: 'd4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 c5 O-O Nc6 a3 Bxc3 bxc3 dxc4 Bxc4 Qc7 Bd3 e5 Qc2 Re8',
      yourPlans: [
        'Threaten ...e4 to fork the d3 bishop and f3 knight.',
        'Develop with ...Bg4 or ...Be6 and bring the a8 rook to d8.',
        'If the centre gets fixed, target the c3 pawn and the light squares around it.',
      ],
      theirPlans: [
        'Open the game for the bishops with e4 or dxe5.',
        'Use the c1 bishop on b2 or a3 after the centre clears.',
      ],
      arrows: ['e5e4', 'c8g4'],
    },
    {
      id: 'nimzo-classical',
      name: 'Classical, 4.Qc2',
      kind: 'main',
      moves: 'd4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+ Qxc3 d5 Nf3 dxc4 Qxc4 b6 Bg5 Ba6 Qa4 h6 Bh4 Qd7',
      yourPlans: [
        'Break with ...c5 to open lines before White castles.',
        'Put a rook on d8 to pressure d4.',
        'Keep the a6 bishop, which makes it hard for White to develop with e3 and castle.',
      ],
      theirPlans: [
        'Damage your kingside pawns with Bxf6.',
        'Complete development and use the bishops in the long run.',
      ],
      arrows: ['c7c5', 'f8d8'],
    },
    {
      id: 'nimzo-queens-indian',
      name: "Queen's Indian (against 3.Nf3)",
      kind: 'sideline',
      moves: 'd4 Nf6 c4 e6 Nf3 b6 g3 Ba6 b3 Bb4+ Bd2 Be7 Bg2 c6 Bc3 d5 Ne5 Nfd7 Nxd7 Nxd7 Nd2 O-O',
      yourPlans: [
        'Put a rook on c8 and prepare ...c5.',
        'Play ...b5 to increase the pressure on c4.',
        'Trade when it frees your pieces. You have a little less space.',
      ],
      theirPlans: [
        'Push e4 to challenge your centre.',
        'Use the queenside space if you leave the c-file closed.',
      ],
      arrows: ['a8c8', 'c6c5', 'b6b5'],
    },
    {
      id: 'nimzo-bd2',
      name: '4.Bd2',
      kind: 'sideline',
      moves: 'd4 Nf6 c4 e6 Nc3 Bb4 Bd2 O-O Nf3 b6 e3 Bb7 Bd3 d5 cxd5 exd5 O-O Nbd7 Rc1 a6 Ne5 Nxe5',
      yourPlans: [
        'Meet dxe5 with ...Nd7 or ...Ne4.',
        'Advance ...c5 and ...d4.',
        'Bring a rook to e8 to attack the e5 pawn.',
      ],
      theirPlans: [
        'Support e5 with f4 and play on the kingside.',
        'Use the c-file against c7.',
      ],
      arrows: ['f6d7', 'f8e8', 'c7c5'],
    },
    {
      id: 'nimzo-f3',
      name: '4.f3',
      kind: 'sideline',
      moves: 'd4 Nf6 c4 e6 Nc3 Bb4 f3 d5 a3 Bxc3+ bxc3 c5 cxd5 Nxd5 dxc5 Qa5 e4 Ne7 Be3 O-O Qb3 Qc7',
      yourPlans: [
        'Regain c5 with ...Nd7 and ...Nxc5.',
        'Fix the centre with ...e5.',
        'Use the c4 square for a knight.',
      ],
      theirPlans: [
        'Use the bishop pair and open files.',
        'Finish development with Ne2 and hold c5.',
      ],
      arrows: ['e6e5', 'b8d7'],
    },
    {
      id: 'nimzo-samisch',
      name: 'Sämisch, 4.a3',
      kind: 'sideline',
      moves: 'd4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 c5 e3 Nc6 Bd3 O-O Ne2 b6 e4 Ne8 O-O Ba6',
      yourPlans: [
        'Attack c4 again with ...Na5.',
        "Meet f4 with ...f5 to stop White's attack.",
        "Don't take on c4 before the knight reaches a5, because White recaptures.",
      ],
      theirPlans: [
        'Push f4 and f5 at speed.',
        'Bring the queen and a rook over to the kingside.',
      ],
      arrows: ['c6a5'],
    },
    {
      id: 'nimzo-leningrad',
      name: 'Leningrad, 4.Bg5',
      kind: 'sideline',
      moves: 'd4 Nf6 c4 e6 Nc3 Bb4 Bg5 h6 Bh4 c5 d5 d6 e3 Bxc3+ bxc3 e5 Qc2 Qe7 Nf3 Nbd7 Nd2 g5',
      yourPlans: [
        'Put a knight on h5 to trade the g3 bishop.',
        'Bring the king to safety on the queenside with ...Kd8-c7 or by castling long.',
        'Consider ...e4 to take space when White plays f3 slowly.',
      ],
      theirPlans: [
        'Fight for e4 with Bd3 and f3.',
        'Open the kingside with h4.',
      ],
      arrows: ['e5e4', 'f6h5'],
    },
  ],
}
