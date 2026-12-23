import type { OpeningSource } from '../types'

export const catalan: OpeningSource = {
  id: 'catalan',
  name: 'Catalan Opening',
  side: 'white',
  eco: 'E00-E09',
  lines: [
    {
      id: 'catalan-open',
      name: 'Open, 7.Qc2',
      kind: 'main',
      moves: 'd4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O dxc4 Qc2 a6 Qxc4 b5 Qc2 Bb7 Bd2 Be4 Qc1 Bb7 Rd1',
      yourPlans: [
        'Put pressure on c5 and c7 with your queen and the bishop on f4 or a5.',
        'Develop with Nc3 and take more central space with e4.',
        'Use a4 to challenge the b5 pawn.',
      ],
      theirPlans: [
        'Free the game with ...c5, often prepared by ...Nbd7.',
        'Repeat ...Be4 to bother your queen and control the light squares.',
      ],
      arrows: ['d2f4', 'b1c3', 'a2a4'],
      moment: {
        at: '7...a6',
        san: 'b5',
        then: ['a4', 'c6', 'axb5', 'cxb5', 'Ng5'],
        kind: 'punish',
        why: "Holding the pawn straight away fails. Ng5 uncovers your bishop against the a8 rook and adds pressure on h7. Black can't deal with everything.",
      },
    },
    {
      id: 'catalan-closed',
      name: 'Closed Catalan',
      kind: 'main',
      moves: 'd4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O Nbd7 Qc2 c6 Nbd2 b6 e4 Bb7 e5 Ne8 cxd5 cxd5 Re1 Rc8 Qa4',
      yourPlans: [
        'Bring the d2 knight through f1 to e3 or g4.',
        'Advance the h-pawn to soften the kingside.',
        'Challenge the c-file with your bishop on d2 and a rook on c1.',
      ],
      theirPlans: [
        'Use the open c-file to invade on c2.',
        'Hit your centre with ...f6.',
      ],
      arrows: ['d2f1', 'h2h4'],
    },
    {
      id: 'catalan-early-capture',
      name: 'Early 4...dxc4 and 5...c5',
      kind: 'sideline',
      moves: 'd4 Nf6 c4 e6 g3 d5 Bg2 dxc4 Nf3 c5 O-O Nc6 Qa4 Bd7 Qxc4 cxd4 Nxd4 Rc8 Nc3 Nxd4 Qxd4 Bc5 Qh4 Bc6',
      yourPlans: [
        'Put a rook on d1 immediately to make castling uncomfortable.',
        'Pin the f6 knight with Bg5.',
        'If bishops are traded on g2, use the c- and d-files while Black finishes development.',
      ],
      theirPlans: [
        'Trade the g2 bishop, then castle.',
        'Play ...Qb6 to attack b2 and f2.',
      ],
      arrows: ['f1d1', 'c1g5'],
      moment: {
        at: '5...c5',
        san: 'b5',
        then: ['a4', 'c6', 'axb5', 'cxb5', 'Ne5'],
        kind: 'punish',
        why: "Protecting the pawn opens the long diagonal. Ne5 uncovers your bishop against the a8 rook, and you get far more than a pawn's worth of pressure.",
      },
    },
    {
      id: 'catalan-bb4',
      name: '3...Bb4+',
      kind: 'sideline',
      moves: 'd4 Nf6 c4 e6 g3 Bb4+ Bd2 Be7 Bg2 d5 Nf3 O-O O-O c6 Qc2 Nbd7 Rd1 b6 Bf4 Bb7 Ne5',
      yourPlans: [
        'Develop with Nc3 or Nd2 first, and only then play e4.',
        'Trade on d5 when it opens the c-file for you.',
        'Keep the e5 knight supported.',
      ],
      theirPlans: [
        'Free the game with ...c5.',
        'Trade the e5 knight.',
      ],
      arrows: ['b1c3'],
    },
    {
      id: 'catalan-benoni',
      name: 'Benoni reply, 3...c5',
      kind: 'sideline',
      moves: 'd4 Nf6 c4 e6 g3 c5 d5 exd5 cxd5 d6 Nc3 g6 Bg2 Bg7 Nf3 O-O O-O Re8 Bf4 a6 a4',
      yourPlans: [
        'Bring the knight to c4 through d2, hitting d6.',
        'Prepare b4 with Rb1 to break down c5.',
        'Later push e4 and e5.',
      ],
      theirPlans: [
        'Prepare ...b5 with ...Nbd7 and ...Rb8.',
        'Use e4 for a knight.',
      ],
      arrows: ['f3d2', 'a1b1'],
    },
  ],
}
