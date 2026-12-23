import type { OpeningSource } from '../types'

export const kingsIndian: OpeningSource = {
  id: 'kings-indian',
  name: "King's Indian Defence",
  side: 'black',
  eco: 'E60-E99',
  lines: [
    {
      id: 'kid-mar-del-plata',
      name: 'Classical, Mar del Plata',
      kind: 'main',
      moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Nd3 f5 Bd2 Nf6 f3 f4 c5 g5',
      yourPlans: [
        'Bring the knight to g6 and then h4.',
        'Play ...Rf7 and ...Bf8 to defend d6 and c7, then swing the rook to g7.',
        'Push ...h5 and ...g4 to open the g-file. Keep the c8 bishop, which often decides with a sacrifice on h3.',
      ],
      theirPlans: [
        'Open the c-file with cxd6 and Rc1, then invade with Nb5.',
        'Hold the kingside with minimal force, often with Be1-f2.',
      ],
      arrows: ['h7h5', 'e7g6'],
      moment: {
        at: '7.O-O',
        san: 'dxe5',
        then: ['dxe5', 'Qxd8', 'Rxd8', 'Nxe5', 'Nxe4', 'Nxe4', 'Bxe5'],
        kind: 'know',
        why: 'White seems to win the e5 pawn, but ...Nxe4 wins it back because the g7 bishop then attacks e5. The endgame is equal.',
      },
    },
    {
      id: 'kid-samisch',
      name: 'Sämisch, 6...c5',
      kind: 'main',
      moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 c5 Nge2 Nc6 d5 Ne5 Ng3 e6 Be2 exd5 cxd5 a6 a4 h5',
      yourPlans: [
        'Push ...h4 to drive the g3 knight back and loosen f4.',
        'Prepare ...b5 with ...Bd7 and ...Rb8.',
        'Use the half-open e-file with ...Re8.',
      ],
      theirPlans: [
        'Castle and prepare f4 to remove the e5 knight.',
        'Clamp the queenside with a5.',
      ],
      arrows: ['h5h4', 'c8d7', 'f8e8'],
      moment: {
        at: '7.Nge2',
        san: 'dxc5',
        then: ['dxc5', 'Qxd8', 'Rxd8', 'Bxc5', 'Nc6'],
        kind: 'know',
        why: 'White wins a pawn and trades queens, which looks bad for you. In fact your lead in development and the d4 square give you full compensation, so there is no need to fear it.',
      },
    },
    {
      id: 'kid-fianchetto',
      name: 'Fianchetto, Panno',
      kind: 'sideline',
      moves: 'd4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O Nc6 Nc3 a6 d5 Na5 Nd2 c5 Qc2 Rb8 b3 b5',
      yourPlans: [
        'Open the b-file with ...bxc4 when it favours your rook.',
        'Use ...Bh6 to pin or trade pieces that defend c4.',
        'Break in the centre with ...e5 or ...e6 to challenge d5.',
      ],
      theirPlans: [
        'Bring the bishop to b2 to oppose your g7 bishop.',
        'Prepare e4 and a central advance.',
      ],
      arrows: ['b5c4', 'g7h6', 'e7e6'],
    },
    {
      id: 'kid-four-pawns',
      name: 'Four Pawns Attack',
      kind: 'sideline',
      moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 c5 d5 e6 Be2 exd5 cxd5 Bg4 O-O Nbd7 h3 Bxf3 Bxf3 Re8',
      yourPlans: [
        'Keep pieces trained on e5 and e4.',
        'Expand with ...a6 and ...b5.',
        'Play ...c4 to give the knight c5 and reach d3.',
      ],
      theirPlans: [
        'Prepare e5 with Re1 and Qc2.',
        'Stop your queenside with a4.',
      ],
      arrows: ['c5c4', 'a7a6'],
    },
    {
      id: 'kid-averbakh',
      name: 'Averbakh, 6.Bg5',
      kind: 'sideline',
      moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Be2 O-O Bg5 c5 d5 h6 Be3 e6 h3 exd5 exd5 Re8 Nf3 Bf5',
      yourPlans: [
        'Occupy e4 with a knight.',
        "Prepare ...b5 to attack the base of White's centre.",
        'Develop with ...Na6-c7 or ...Nbd7.',
      ],
      theirPlans: [
        'Play g4 to chase the f5 bishop.',
        'Castle and use the space advantage.',
      ],
      arrows: ['f6e4', 'b7b5'],
      moment: {
        at: '6...c5',
        san: 'e5',
        then: ['dxe5', 'dxe5', 'Qxd8', 'Rxd8', 'Nd5'],
        kind: 'avoid',
        why: "The usual King's Indian break fails to the pin. After the queens come off, Nd5 attacks f6 and c7 together, and you lose material.",
      },
    },
    {
      id: 'kid-makogonov',
      name: 'Makogonov, 5.h3',
      kind: 'sideline',
      moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 h3 O-O Nf3 e5 d5 a5 Bg5 Na6 Be2 Qe8 Nd2 Nd7 a3 f6',
      yourPlans: [
        'Play ...f5 once the bishop has moved.',
        'Put a knight on c5.',
        'Use ...Bh6 to trade your blocked bishop if White allows it.',
      ],
      theirPlans: [
        'Prepare b4 with Rb1.',
        'Meet ...f5 with exf5 or g4 to fight for e4.',
      ],
      arrows: ['f6f5', 'd7c5'],
    },
  ],
}
