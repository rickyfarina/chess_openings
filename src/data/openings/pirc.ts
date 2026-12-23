import type { OpeningSource } from '../types'

export const pirc: OpeningSource = {
  id: 'pirc',
  name: 'Pirc Defence',
  side: 'black',
  eco: 'B07-B09',
  lines: [
    {
      id: 'pirc-austrian',
      name: 'Austrian Attack, 4.f4',
      kind: 'main',
      moves: 'e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 dxc5 Qa5 Bd3 Qxc5 Qe2 O-O Be3 Qa5 O-O Bg4 Rad1 Nc6',
      yourPlans: [
        'Trade on f3 and use the d4 and e5 squares.',
        'Play ...Nd7 to open the bishop and attack c3.',
        'Put a rook on c8 and press down the file.',
      ],
      theirPlans: [
        'Push f5 and bring the queen to the kingside.',
        'Play h3 to make your g4 bishop decide.',
      ],
      arrows: ['g4f3', 'f6d7'],
      moment: {
        at: '7.Bd3',
        san: 'cxd6',
        then: ['Nxe4', 'dxe7', 'Nxc3'],
        kind: 'know',
        why: "White grabs pawns while the king is still in the centre. ...Nxe4 is the answer: the c3 knight can't recapture because it is pinned to the king. The complications are fine for you.",
      },
    },
    {
      id: 'pirc-classical',
      name: 'Classical, 4.Nf3',
      kind: 'main',
      moves: 'e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O O-O Bg4 Be3 Nc6 Qd2 e5 d5 Ne7 Rad1 Bd7 Ne1 b5',
      yourPlans: [
        'Push ...b4 to drive the c3 knight from the defence of e4.',
        'When b5 is protected, move the f6 knight and break with ...f5.',
        'Support the queenside with ...a5 or ...a6 when needed.',
      ],
      theirPlans: [
        'Support e4 with f3 and then attack your b-pawn.',
        'Bring the knight to d3 and prepare f4 or c4.',
      ],
      arrows: ['b5b4'],
      moment: {
        at: '9.d5',
        san: 'dxe5',
        then: ['dxe5', 'Rad1', 'Qc8'],
        kind: 'know',
        why: 'White opens the d-file and gains time on your queen. Calmly step to c8. The structure is symmetrical, there are no targets, and you have equalised.',
      },
    },
    {
      id: 'pirc-150',
      name: '150 Attack, 4.Be3',
      kind: 'main',
      moves: 'e4 d6 d4 Nf6 Nc3 g6 Be3 c6 Qd2 b5 Bd3 Nbd7 Nf3 e5 dxe5 dxe5 h3 Bb7 O-O Bg7',
      yourPlans: [
        'Castle at once.',
        'Use ...a6 and ...c5 to open the b7 bishop.',
        'Bring the d7 knight to c5 when the square is available.',
      ],
      theirPlans: [
        'Undermine your queenside with a4.',
        'Trade dark-squared bishops with Bh6.',
      ],
      arrows: ['e8g8', 'a7a6'],
    },
    {
      id: 'pirc-fianchetto',
      name: 'Fianchetto, 4.g3',
      kind: 'sideline',
      moves: 'e4 d6 d4 Nf6 Nc3 g6 g3 Bg7 Bg2 O-O Nge2 e5 h3 Nc6 Be3 exd4 Nxd4 Bd7 O-O Re8 Re1 a6',
      yourPlans: [
        'Put a rook on b8 first, then expand with ...b5. Playing ...b5 at once fails to Nxc6 and e5.',
        "Trade on d4 when it makes White's pieces awkward.",
        'Put a knight on e5 to look at c4.',
      ],
      theirPlans: [
        'Put a knight on d5.',
        'Expand with f4 and prepare e5.',
      ],
      arrows: ['a8b8', 'c6e5'],
    },
    {
      id: 'pirc-bg5',
      name: 'Byrne System, 4.Bg5',
      kind: 'sideline',
      moves: 'e4 d6 d4 Nf6 Nc3 g6 Bg5 Bg7 Qd2 h6 Bh4 g5 Bg3 Nh5 O-O-O Nc6 Bb5 Bd7 Nge2 e6',
      yourPlans: [
        "Take on g3 when it doesn't open the h-file badly.",
        'Play ...a6 to ask the b5 bishop.',
        'Bring the queen to e7 and castle long.',
      ],
      theirPlans: [
        'Open the kingside with h4.',
        'Break with d5 or f4.',
      ],
      arrows: ['h5g3', 'a7a6', 'd8e7'],
    },
  ],
}
