import type { OpeningSource } from '../types'

export const najdorf: OpeningSource = {
  id: 'najdorf',
  name: 'Sicilian Najdorf',
  side: 'black',
  eco: 'B90-B99',
  lines: [
    {
      id: 'najdorf-english-attack',
      name: 'English Attack, 6.Be3',
      kind: 'main',
      moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3 Be6 f3 Be7 Qd2 O-O O-O-O Nbd7 g4 b5 g5 b4 Ne2 Ne8',
      yourPlans: [
        'Push ...a5-a4 to hit the b3 knight and open files near the king.',
        "Meet White's kingside advance with ...f6 if you need to open lines on your terms.",
        'Bring a rook to c8 and the queen to c7 or b6 along the open files.',
      ],
      theirPlans: [
        'Push f4 and f5 to gain time on your e6 bishop.',
        'Advance the h-pawn to open lines at your king.',
      ],
      arrows: ['a6a5', 'f7f6'],
      moment: {
        at: '7.Nb3',
        san: 'Nf5',
        then: ['d5', 'Bg5', 'd4'],
        kind: 'punish',
        why: 'The knight on f5 looks aggressive but lets you play ...d5 in one go. You hit the centre and the knight together and take over the initiative.',
      },
    },
    {
      id: 'najdorf-bg5',
      name: 'Main line, 6.Bg5',
      kind: 'main',
      moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 f4 Be7 Qf3 Qc7 O-O-O Nbd7 g4 b5 Bxf6 Nxf6 g5 Nd7 f5 Bxg5+ Kb1 Ne5',
      yourPlans: [
        'Keep the knight on e5. It holds your position together.',
        'Answer Qh5 with ...Qd8, which defends the g5 bishop.',
        'Use ...b4 to push the c3 knight away when you have time.',
      ],
      theirPlans: [
        'Hit the g5 bishop with Qh5 and h4 to gain time.',
        'Break open the centre with fxe6 and a knight jump to d5.',
      ],
      arrows: ['b5b4'],
      moment: {
        at: '9...Nbd7',
        san: 'b5',
        then: ['e5', 'Bb7', 'Qg3'],
        kind: 'avoid',
        why: 'One move too early. White opens the centre with e5 while your king is still on e8. Develop with ...Nbd7 first so that e5 is covered.',
      },
    },
    {
      id: 'najdorf-alapin',
      name: 'Alapin, 2.c3',
      kind: 'sideline',
      moves: 'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7 Bxc6 Bxc6 Nxc6 bxc6',
      yourPlans: [
        'Develop with ...g6 and ...Bg7 to pressure d4.',
        'Put a piece on d5, either the queen or a knight, to block the pawn.',
        'Prepare ...c5 when it liquidates your weakness.',
      ],
      theirPlans: [
        'Pressure your c-pawn along the c-file.',
        'Develop quickly with Nc3 and O-O before you finish castling.',
      ],
      arrows: ['g7g6', 'b6d5'],
    },
    {
      id: 'najdorf-bowdler',
      name: 'Bowdler Attack, 2.Bc4',
      kind: 'sideline',
      moves: 'e4 c5 Bc4 e6 Nf3 d5 exd5 exd5 Bb5+ Nc6 O-O Bd6 d4 Ne7 dxc5 Bxc5 Nbd2 O-O Nb3 Bb6',
      yourPlans: [
        'Pin the f3 knight with ...Bg4.',
        'Put a knight on f5 to support ...d4.',
        'Bring a rook to e8.',
      ],
      theirPlans: [
        'Block the d-pawn with a knight on d4.',
        'Trade minor pieces and play against d5.',
      ],
      arrows: ['c8g4', 'e7f5', 'f8e8'],
    },
    {
      id: 'najdorf-quiet-bc4',
      name: 'Quiet 3.Bc4 with c3',
      kind: 'sideline',
      moves: 'e4 c5 Nf3 d6 Bc4 Nf6 d3 Nc6 c3 g6 O-O Bg7 Bb3 O-O Re1 b5 h3 a5 a3 a4',
      yourPlans: [
        'Play ...e5 to stop d4.',
        'Bring the bishop to b7 or a6.',
        'Reroute with ...Nd7 to open the g7 bishop.',
      ],
      theirPlans: [
        'Prepare d4 with Nbd2 or Be3.',
        'Bring a knight to f1 and g3 for kingside play.',
      ],
      arrows: ['e7e5', 'c8b7', 'f6d7'],
    },
    {
      id: 'najdorf-grand-prix',
      name: 'Early f4, 2.f4',
      kind: 'sideline',
      moves: 'e4 c5 f4 d5 exd5 Nf6 Bb5+ Bd7 Bxd7+ Qxd7 c4 e6 Qe2 Bd6 d3 O-O dxe6 fxe6 Nf3 Nc6',
      yourPlans: [
        'Play ...e5 to open the f-file and centre.',
        'Jump to d4 with the c6 knight.',
        'Bring the a8 rook to e8 or d8.',
      ],
      theirPlans: [
        'Castle and return the pawn if needed.',
        'Trade pieces to reduce your activity.',
      ],
      arrows: ['e6e5', 'c6d4', 'a8e8'],
    },
    {
      id: 'najdorf-be2',
      name: 'Classical, 6.Be2',
      kind: 'sideline',
      moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7 O-O O-O Be3 Be6 Qd2 Nbd7 a4 Rc8 a5 Qc7',
      yourPlans: [
        'Prepare ...d5 and count the attackers every move. It loses a pawn if you rush it.',
        'Play ...Bc4 to trade the defender of light squares.',
        'Bring the d7 knight to c5.',
      ],
      theirPlans: [
        'Occupy d5 with a knight.',
        'Use the b6 square, for example with Nd5 and Nb6.',
      ],
      arrows: ['e6c4', 'd7c5'],
    },
    {
      id: 'najdorf-sozin',
      name: 'Fischer-Sozin, 6.Bc4',
      kind: 'sideline',
      moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bc4 e6 Bb3 b5 O-O Be7 Qf3 Qc7 Qg3 O-O Bh6 Ne8 Rad1 Bd7',
      yourPlans: [
        'Finish with ...Nc6 and trade on d4.',
        'Play ...Kh8, which attacks the h6 bishop.',
        'Push ...b4 at the right moment to win e4 or d5.',
      ],
      theirPlans: [
        'Push f4 and f5 against e6.',
        'Bring the rook to d3 and across to the kingside.',
      ],
      arrows: ['b8c6', 'g8h8', 'b5b4'],
      moment: {
        at: '8...Be7',
        san: 'b4',
        then: ['Na4', 'Nxe4', 'Re1'],
        kind: 'avoid',
        why: "Winning e4 this way opens the e-file against your own king. White gets far more than a pawn's worth of attack. Develop and castle first.",
      },
    },
    {
      id: 'najdorf-moscow',
      name: 'Moscow, 3.Bb5+',
      kind: 'sideline',
      moves: 'e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 O-O Nc6 c3 Nf6 Re1 e6 d4 cxd4 cxd4 d5 e5 Ne4 Nbd2 Nxd2 Bxd2 Be7',
      yourPlans: [
        'Castle and use the c-file with ...Rfc8.',
        'Expand with ...a5 and ...b5.',
        'Keep ...f6 available to challenge e5.',
      ],
      theirPlans: [
        'Attack on the kingside with h4 and Ng5.',
        'Use the space from e5 to shift pieces across.',
      ],
      arrows: ['e8g8', 'a7a5'],
    },
    {
      id: 'najdorf-closed',
      name: 'Closed Sicilian, 2.Nc3',
      kind: 'sideline',
      moves: 'e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 Be3 Rb8 Qd2 b5 f4 b4 Nd1 e6 Nf3 Nge7 O-O O-O',
      yourPlans: [
        'Continue with ...a5 and ...a4 to open lines.',
        'Put a knight on d4.',
        "Answer kingside threats with ...f5, which stops White's attack.",
      ],
      theirPlans: [
        'Trade dark-squared bishops with Bh6.',
        'Push g4 and f5.',
      ],
      arrows: ['a7a5', 'c6d4', 'f7f5'],
    },
    {
      id: 'najdorf-smith-morra',
      name: 'Smith-Morra Gambit',
      kind: 'sideline',
      moves: 'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 a6 O-O Nf6 Qe2 Bg4 Rd1 e6 h3 Bxf3 Qxf3 Be7',
      yourPlans: [
        'Castle at once.',
        'Put a knight on e5 to hit the queen and bishop.',
        'Use the c-file with ...Rc8 and trade rooks.',
      ],
      theirPlans: [
        'Pressure d6 along the d-file with Bf4.',
        'Sacrifice on e6 or d5 if you delay castling.',
      ],
      arrows: ['e8g8', 'c6e5'],
      moment: {
        at: '6...a6',
        san: 'Nf6',
        then: ['e5', 'Nxe5', 'Nxe5', 'dxe5', 'Bxf7+'],
        kind: 'avoid',
        why: 'The main Smith-Morra trap. If you develop the knight first and take on e5, the bishop sacrifice pulls your king away and you lose the queen on d8.',
      },
    },
  ],
}
