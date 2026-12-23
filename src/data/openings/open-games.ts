import type { OpeningSource } from '../types'

export const openGames: OpeningSource = {
  id: 'open-games',
  name: 'Classical 1...e5',
  side: 'black',
  eco: 'C44-C99',
  lines: [
    {
      id: 'e5-ruy-breyer',
      name: 'Ruy Lopez, Breyer',
      kind: 'main',
      moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Nb8 d4 Nbd7 Nbd2 Bb7 Bc2 Re8 Nf1 Bf8',
      yourPlans: [
        'Rebuild the kingside with ...g6 and ...Bg7.',
        'Challenge the centre with ...c5, or with ...d5 if e4 is weak.',
        'Bring the d7 knight to c5 after an exchange on d4.',
      ],
      theirPlans: [
        'Bring a knight to g3 and aim at f5.',
        'Close the centre with d5 and gain queenside space with a4.',
      ],
      arrows: ['g7g6', 'c7c5'],
      moment: {
        at: '4.Ba4',
        san: 'Bxc6',
        then: ['dxc6', 'Nxe5', 'Qd4', 'Nf3', 'Qxe4+', 'Qe2', 'Qxe2+', 'Kxe2'],
        kind: 'know',
        why: 'White seems to win the e5 pawn after trading on c6. You get it straight back with ...Qd4, which forks the knight and the e4 pawn. You are left with the bishop pair and a comfortable game.',
      },
    },
    {
      id: 'e5-italian',
      name: 'Italian Game, ...Bc5',
      kind: 'main',
      moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O a5 Re1 O-O h3 h6 Nbd2 Be6 Bxe6 fxe6 Nf1 Qe8',
      yourPlans: [
        'Put the queen on g6 and the knight on h5, looking at f4.',
        'Double rooks on the f-file.',
        'Keep the c5 bishop, which pins down f2.',
      ],
      theirPlans: [
        'Bring the knight to g3 and challenge your bishop with Be3.',
        'Prepare d4 to open the centre.',
      ],
      arrows: ['e8g6', 'f6h5'],
    },
    {
      id: 'e5-scotch',
      name: 'Scotch, Four Knights',
      kind: 'main',
      moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nc3 Bb4 Nxc6 bxc6 Bd3 d5 exd5 cxd5 O-O O-O Bg5 c6 Qf3 Be7',
      yourPlans: [
        'Put a rook on b8 to pressure b2.',
        'Challenge the g5 bishop with ...h6 when it helps you.',
        'Develop with ...Be6 or ...Bg4, and later push ...c5.',
      ],
      theirPlans: [
        'Build pressure on f6 and h7 with the queen and bishops.',
        'Bring rooks to e1 and d1 and use the knight on e2 or a4.',
      ],
      arrows: ['a8b8', 'h7h6'],
      moment: {
        at: '7.Bd3',
        san: 'e5',
        then: ['Qe7', 'Qe2', 'Nd5'],
        kind: 'punish',
        why: 'The push looks strong but comes too early. ...Qe7 pins the e-pawn, and then the knight reaches d5 and adds a second attacker to c3.',
      },
    },
    {
      id: 'e5-bishops-opening',
      name: "Bishop's Opening, 2.Bc4",
      kind: 'sideline',
      moves: 'e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 Bb3 Bd6 Nc3 dxe4 Ng5 O-O Ncxe4 Nxe4 Nxe4 Bf5 Qf3 Bxe4 dxe4 Nd7',
      yourPlans: [
        'Put the knight on c5 to trade or chase the b3 bishop.',
        'Gain queenside space with ...a5.',
        'Trade queens with ...Qf6 if you want a quiet game.',
      ],
      theirPlans: [
        'Castle and use the d-file.',
        'Keep both bishops aimed at your king.',
      ],
      arrows: ['d7c5', 'a7a5', 'd8f6'],
    },
    {
      id: 'e5-danish',
      name: 'Danish and Göring Gambits',
      kind: 'sideline',
      moves: 'e4 e5 d4 exd4 c3 d5 exd5 Qxd5 cxd4 Nc6 Nf3 Bg4 Be2 Bb4+ Nc3 Bxf3 Bxf3 Qc4 Bxc6+ bxc6 Qe2+ Qxe2+',
      yourPlans: [
        'Castle long to put a rook against d4.',
        'Bring the knight to e7 and then d5 or f5.',
        'Trade the b4 bishop for the c3 knight only if it helps you.',
      ],
      theirPlans: [
        'Pressure your c-pawns along the c-file.',
        'Use the open e-file while your king is in the centre.',
      ],
      arrows: ['e8c8', 'g8e7'],
    },
    {
      id: 'e5-centre-game',
      name: 'Centre Game, 3.Qxd4',
      kind: 'sideline',
      moves: 'e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Nf6 Nc3 Bb4 Bd2 O-O O-O-O Re8 Qg3 Rxe4 a3 Bd6 f4 Re8 Bd3 Bf8',
      yourPlans: [
        'Play ...d5 to open the c8 bishop.',
        "Put a knight on d4 to disrupt White's attackers.",
        'Trade queens whenever possible.',
      ],
      theirPlans: [
        'Bring the g1 knight to f3 and g5.',
        'Push the f-pawn and h-pawn at your king.',
      ],
      arrows: ['d7d5', 'c6d4'],
    },
    {
      id: 'e5-kings-gambit',
      name: "King's Gambit",
      kind: 'sideline',
      moves: 'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bc4 Nxd5 O-O Be7 Bxd5 Qxd5 Nc3 Qd8 d4 O-O Bxf4 Bf5 Qd2 c6 Rae1 Nd7',
      yourPlans: [
        'Bring the knight to f6 or b6 and target d5 and c4.',
        'Put a rook on e8 and trade on the e-file.',
        'Keep both bishops for the endgame.',
      ],
      theirPlans: [
        'Plant a knight on e5.',
        'Use the e-file and the open f-file.',
      ],
      arrows: ['d7f6', 'f8e8'],
    },
    {
      id: 'e5-vienna',
      name: 'Vienna Gambit',
      kind: 'sideline',
      moves: 'e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Nf3 Be7 d4 O-O Bd3 f5 exf6 Bxf6 O-O Nc6 Nxe4 dxe4 Bxe4 Nxd4',
      yourPlans: [
        "Trade on f3 to reduce White's attacking chances.",
        'Bring out the c8 bishop, ideally to f5 to trade the e4 bishop.',
        'Use the d-file and the pressure on b2.',
      ],
      theirPlans: [
        'Attack h7 with the queen and bishop.',
        'Play c3 to push your knight away.',
      ],
      arrows: ['d4f3', 'c8f5'],
    },
    {
      id: 'e5-four-knights',
      name: 'Four Knights, 4...Nd4',
      kind: 'sideline',
      moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 Ba4 Bc5 Nxe5 O-O Nd3 Bb6 e5 Ne8 Nd5 d6 Ne3 c5 c3 Nf5 exd6 Qxd6',
      yourPlans: [
        'Bring the e8 knight back to f6 and a rook to the e-file.',
        "Trade on e3 when it damages White's structure or opens lines.",
        "Keep control of d3 and d4 so White can't untangle.",
      ],
      theirPlans: [
        'Castle and free the queenside by moving the d3 knight.',
        'Trade pieces and keep the extra pawn.',
      ],
      arrows: ['e8f6', 'f5e3'],
      moment: {
        at: '5.Ba4',
        san: 'Nxe5',
        then: ['Qe7', 'f4', 'Nxb5', 'Nxb5', 'd6'],
        kind: 'know',
        why: 'White grabs the pawn at once. ...Qe7 attacks the knight, and you regain the pawn on e4 with a comfortable game.',
      },
    },
  ],
}
