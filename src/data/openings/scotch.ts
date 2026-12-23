import type { OpeningSource } from '../types'

export const scotch: OpeningSource = {
  id: 'scotch',
  name: 'Scotch Game',
  side: 'white',
  eco: 'C45',
  lines: [
    {
      id: 'scotch-classical',
      name: 'Classical, 4...Bc5',
      kind: 'main',
      moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Bc4 Ne5 Be2 Qg6 O-O d6 f3 O-O Nd2 d5 Kh1',
      yourPlans: [
        'Play f4 at the right time to push the e5 knight back.',
        'Use Qe1 to offer a queen trade on g3 or to support the e-pawn.',
        'Keep the d4 knight protected. Moving it carelessly loses the e3 bishop.',
      ],
      theirPlans: [
        'Trade on e4 and use the open d-file.',
        'Keep pressure on d4 with the c5 bishop.',
      ],
      arrows: ['f3f4', 'd1e1'],
      moment: {
        at: '9...d6',
        san: 'Qxe4',
        then: ['Nd2'],
        kind: 'punish',
        why: 'The pawn is poisoned. You develop with an attack on the queen and she has to keep running while you complete development and take over the open files.',
      },
    },
    {
      id: 'scotch-mieses',
      name: 'Mieses Variation',
      kind: 'main',
      moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5 c4 Ba6 b3 O-O-O g3 Re8 Bb2 f6 Bg2 fxe5 O-O',
      yourPlans: [
        'Step out of the pin with Qd2, which makes cxd5 a real threat.',
        'Put rooks on e1 and d1 and pressure e5.',
        'Point both bishops at the queenside and open lines there.',
      ],
      theirPlans: [
        'Launch the h-pawn with ...h5-h4 against your king.',
        'Consolidate the e5 pawn and trade queens.',
      ],
      arrows: ['e2d2', 'f1e1'],
      moment: {
        at: '7.Qe2',
        san: 'f4',
        then: ['d6'],
        kind: 'avoid',
        why: 'It looks natural to back up e5 with a pawn, but ...d6 pins and attacks it on the open file. You lose the initiative and your king is the one in trouble. Qe2 is the move to remember.',
      },
    },
    {
      id: 'scotch-steinitz',
      name: 'Steinitz Variation, 4...Qh4',
      kind: 'sideline',
      moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4 Nc3 Bb4 Be2 Qxe4 Nb5 Bxc3+ bxc3 Kd8 O-O Nf6 Re1',
      yourPlans: [
        'Move the e2 bishop with tempo to uncover the rook against the queen.',
        'Play Ba3 to take over the dark squares and keep the king in the centre.',
        'Open the centre with c4 when your rooks are ready.',
      ],
      theirPlans: [
        'Chase the b5 knight with ...a6 and tidy up with ...d6 and ...Re8.',
        'Trade queens to take the sting out of the attack.',
      ],
      arrows: ['c1a3', 'e2f3'],
      moment: {
        at: '7...Bxc3+',
        san: 'Qxg2',
        then: ['Bf3', 'Qh3', 'Nxc7+'],
        kind: 'punish',
        why: 'A second pawn is too much. The bishop hits the queen, and then the knight forks the king and rook on c7.',
      },
    },
    {
      id: 'scotch-bb4',
      name: '4...Bb4+',
      kind: 'sideline',
      moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bb4+ c3 Bc5 Be3 Bb6 Nf5 Bxe3 Nxe3 Nf6 f3 O-O c4 d6 Nc3',
      yourPlans: [
        'Play Qd2 and Be2, then castle.',
        'Put a knight on d5.',
        'Expand on the queenside with b4 once you have castled.',
      ],
      theirPlans: [
        'Bring a knight to c5 or e5 to pressure e4 and c4.',
        'Break with ...f5 to loosen your centre.',
      ],
      arrows: ['d1d2', 'f1e2', 'e3d5'],
    },
    {
      id: 'scotch-nxd4',
      name: '4...Nxd4',
      kind: 'sideline',
      moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nxd4 Qxd4 d6 Nc3 Nf6 Bg5 Be7 O-O-O O-O e5 Ne8 Bxe7 Qxe7 Nd5 Qd8',
      yourPlans: [
        'Take on d6. If Black recaptures with the c-pawn, d6 is isolated and weak.',
        'Bring a rook to e1 to control the open file.',
        'Develop with Bd3 or Bc4 and look at the king.',
      ],
      theirPlans: [
        'Challenge the d5 knight with ...c6 or ...Be6.',
        'Trade queens to ease the pressure.',
      ],
      arrows: ['e5d6', 'f1c4'],
    },
  ],
}
