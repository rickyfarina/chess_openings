import type { LineSource } from '../types'

/** Sidelines for the 1.d4 defences, by opening id. They follow the core lines. */
export const deepBlackD4: Record<string, LineSource[]> = {
  'queens-gambit-declined': [
    {
      id: 'qgd-catalan',
      name: 'Against the Catalan',
      kind: 'sideline',
      stemPlies: 4,
      summary: 'White fianchettoes. Take on c4 after castling, expand and free yourself with ...c5.',
      moves: `
Nf3
Nf6 Develop and support d5.
g3 The Catalan.
Be7 Prepare to castle first.
Bg2
O-O King safe before anything opens.
O-O
dxc4 Now take. White needs time to regain the pawn.
Qc2
a6 Prepares ...b5.
Qxc4
b5 Gains a move on the queen and space.
Qc2
Bb7 Opposes the strong g2 bishop.
Bd2
Be4 Gains another move.
Qc1
Nbd7 Supports the key ...c5 break.`,
      middlegame:
        'Your whole game depends on ...c5. If you get it in, you are equal. If White stops it, the c7 pawn becomes a problem.',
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
      stemPlies: 2,
      summary: 'The most common anti-Queen\'s Gambit system. Challenge the bishop and meet Ne5 with ...Ne4.',
      moves: `
Bf4
Nf6 Natural development.
e3
c5 Challenge d4 right away. A passive set-up gives White an easy game.
c3
Nc6 Adds pressure on d4.
Nd2
e6 Solid. It prepares ...Bd6.
Ngf3
Bd6 Offer to trade White's best piece.
Bg3
O-O Castle.
Bd3
b6 The bishop goes to b7, where it covers e4.
Ne5
Bb7 Finish development.
f4
Ne7 Prepares ...Nf5 or ...Ng6 to blunt the attack.
O-O
Ne4 Take the centre and shut the d3 bishop out.`,
      middlegame:
        'White has a grip on e5, and you have one on e4. Your next moves are ...Nxg3 or ...f6, which break White\'s set-up. You are at least equal.',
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

  slav: [
    {
      id: 'slav-qc2',
      name: '4.Qc2',
      kind: 'sideline',
      summary: 'White protects c4 with the queen. Take it and develop with gain of time.',
      moves: `
Nf3
Nf6 Develop as usual.
Qc2 Avoids the main lines after Nc3.
dxc4 Bring the queen out.
Qxc4
Bf5 The ideal diagonal, and it covers e4.
g3
e6 Opens the way for the other bishop.
Bg2
Nbd7 Supports ...e5 and ...c5.
O-O
Be7 Simple and solid.
Nc3
O-O Everything is developed.
Re1 Prepares e4.
Ne4 Stop it by occupying the square.
Qb3
Qb6 Offers a queen trade. Recapturing with the a-pawn would open your rook's file.`,
      middlegame:
        'You control e4 and have no weaknesses. White has slightly more space but no clear break. A comfortable version of the Slav.',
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
      summary: 'White skips a4 and gives up the c-pawn for an attack. Keep the pawn and stay accurate.',
      moves: `
Nf3
Nf6 Develop.
Nc3
dxc4 The usual moment to take.
e4 A real gambit. White wants the centre, not the pawn.
b5 Hold on to it.
e5
Nd5 The central square. It can't be chased by a pawn.
a4
e6 Support everything. Don't cash in yet.
axb5
Nxc3 Remove the attacker of b5 first.
bxc3
cxb5 Now the queenside pawns hold.
Ng5 Threatens Qf3 with a double attack.
Bb7 Covers the long diagonal and f3.
Qh5
g6 Forced, and it gains time on the queen.
Qg4
Be7 Attacks the g5 knight and prepares to castle if it is safe.`,
      middlegame:
        'You have an extra pawn, connected passed-pawn chances and the d5 square. White will aim at the dark squares around your king. Defend carefully and you are clearly better.',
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

  'nimzo-indian': [
    {
      id: 'nimzo-f3',
      name: '4.f3',
      kind: 'sideline',
      summary: 'White wants e4 at any cost. Strike the centre with ...d5 and ...c5.',
      moves: `
f3 Prepares e4 but slows development.
d5 Stop it directly.
a3
Bxc3+ Double the pawns.
bxc3
c5 Attack the centre before White is ready.
cxd5
Nxd5 Hits c3.
dxc5
Qa5 Attacks c3 and c5 together.
e4
Ne7 Step back and keep c6 and g6 available.
Be3
O-O King safe. You will win c5 back later.
Qb3
Qc7 Avoids a queen trade and supports ...e5.`,
      middlegame:
        'White is a pawn up with a broken structure and an uncastled king. The c5 pawn is weak and you have already castled.',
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
      summary: 'White forces the trade and accepts doubled pawns. Blockade them and win c4.',
      moves: `
a3
Bxc3+ Take. This is what you wanted anyway.
bxc3
c5 Fixes the doubled pawns.
e3
Nc6 On the way to a5.
Bd3
O-O Castle before White gets e4 in.
Ne2
b6 Prepares ...Ba6.
e4
Ne8 Avoids the pin with Bg5 and prepares ...f5. A famous idea.
O-O
Ba6 Attacks c4.`,
      middlegame:
        'A clear strategic battle. White attacks on the kingside with f4-f5, and you go after the c4 pawn. Don\'t forget to defend while you collect it.',
      yourPlans: [
        'Attack c4 again with ...Na5.',
        'Meet f4 with ...f5 to stop White\'s attack.',
        'Don\'t take on c4 before the knight reaches a5, because White recaptures.',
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
      summary: 'White pins back. Close the centre, use the doubled pawns and break the pin with ...g5.',
      moves: `
Bg5
h6 Ask the bishop to commit.
Bh4
c5 Hits d4 while White's bishop is away from the queenside.
d5
d6 Keep the centre solid.
e3
Bxc3+ Double the pawns.
bxc3
e5 Close the position. Your knights will be better than the bishops.
Qc2
Qe7 Supports e5 and prepares to unpin.
Nf3
Nbd7 Supports e5 and f6.
Nd2
g5 Breaks the pin. Your king is still uncastled, so this is not a weakness yet.`,
      middlegame:
        'A closed position in which White\'s bishops have little to do and the c-pawns can\'t move. You can choose where to put your king later.',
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

  'kings-indian': [
    {
      id: 'kid-four-pawns',
      name: 'Four Pawns Attack',
      kind: 'sideline',
      summary: 'White takes the whole centre. Undermine it at once with ...c5 and ...e6.',
      moves: `
f4 The most ambitious set-up.
O-O Castle before the centre opens.
Nf3
c5 Hit d4 immediately.
d5
e6 Second strike. The big centre needs constant support.
Be2
exd5 Open the e-file.
cxd5
Bg4 Trade a bishop that has few good squares.
O-O
Nbd7 Controls e5, the square White wants to push to.
h3
Bxf3 Remove a defender of e5.
Bxf3
Re8 Pressures e4 along the file.`,
      middlegame:
        'If White gets e5 in safely, you are in trouble. If you hold it back, White\'s centre becomes a target. Every move is about that square.',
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
      summary: 'The bishop on g5 makes ...e5 a mistake. Switch to ...c5.',
      moves: `
Be2
O-O The usual start.
Bg5
c5 The right break here. ...e5 loses material.
d5
h6 Push the bishop back and free your knight.
Be3
e6 Open the e-file for your rook.
h3
exd5 Trade now, before White recaptures as they like.
exd5
Re8 Takes the open file.
Nf3
Bf5 Controls e4 and completes your active set-up.`,
      middlegame:
        'An open e-file and strong minor pieces make up for White\'s space. The square e4 is the centre of the fight.',
      yourPlans: [
        'Occupy e4 with a knight.',
        'Prepare ...b5 to attack the base of White\'s centre.',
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
        why: 'The usual King\'s Indian break fails to the pin. After the queens come off, Nd5 attacks f6 and c7 together, and you lose material.',
      },
    },
    {
      id: 'kid-makogonov',
      name: 'Makogonov, 5.h3',
      kind: 'sideline',
      summary: 'White prevents ...Bg4 and ...Ng4. Close the centre, secure c5 and prepare ...f5.',
      moves: `
h3 A useful waiting move that prepares g4 too.
O-O Castle and wait as well.
Nf3
e5 The standard break.
d5
a5 Stops b4 and secures c5 for your knight.
Bg5
Na6 On the way to c5.
Be2
Qe8 Unpins and prepares ...Nd7.
Nd2
Nd7 Frees the f-pawn.
a3
f6 Push the bishop away first. Next comes ...f5.`,
      middlegame:
        'A normal King\'s Indian structure. White has space on the queenside, and you have the kingside and the c5 square.',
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

  grunfeld: [
    {
      id: 'grunfeld-rb1',
      name: 'Modern Exchange, 8.Rb1',
      kind: 'sideline',
      summary: 'White gets the rook off the long diagonal and gives a pawn. Take it and use your passed a-pawn.',
      moves: `
cxd5
Nxd5 Recapture.
e4
Nxc3 The normal exchange.
bxc3
Bg7 Aims at d4.
Nf3 More modern than Bc4.
c5 Hit the centre as usual.
Rb1 Avoids tactics on the long diagonal.
O-O Castle before you go pawn hunting.
Be2
cxd4 Open the queen's path to a5.
cxd4
Qa5+ Gains time.
Bd2
Qxa2 Accept. Declining leaves White with a free centre.
O-O
Bg4 Pressures d4 through the f3 knight.`,
      middlegame:
        'You have an extra pawn, a passed a-pawn at that. White has a strong centre and active rooks. In an endgame you would be better, so defend first and trade queens.',
      yourPlans: [
        'Trade on f3 to weaken d4.',
        'Bring the queen back to e6.',
        'Develop with ...Nc6 or ...b6, then push the a-pawn.',
      ],
      theirPlans: [
        'Take on b7 and use the seventh rank.',
        'Push d5 to restrict your pieces.',
      ],
      arrows: ['g4f3', 'a2e6', 'b7b6'],
    },
    {
      id: 'grunfeld-quiet',
      name: 'Quiet System, e3',
      kind: 'sideline',
      summary: 'White develops modestly. Open the centre and play against an isolated pawn.',
      moves: `
Nf3
Bg7 The key bishop.
e3 Solid but passive.
O-O Castle. You are in no danger.
Be2
c5 The standard break works even better here.
O-O
cxd4 Create an isolated pawn.
exd4
Nc6 Attack it.
h3
dxc4 Take once the bishop has moved, to gain time.
Bxc4
Na5 Hits the bishop.
Be2
Be6 Takes control of d5, the square in front of the isolated pawn.`,
      middlegame:
        'You have a comfortable game against the isolated d4 pawn. Your g7 bishop hits it as soon as the f6 knight moves, and d5 is firmly yours.',
      yourPlans: [
        'Blockade with ...Nd5 or ...Bd5.',
        'Use the c-file with ...Rc8.',
        'Trade minor pieces, then add pressure on d4.',
      ],
      theirPlans: [
        'Use e5 and the e-file for activity.',
        'Push d5 if you lose control of it.',
      ],
      arrows: ['e6d5', 'a8c8'],
    },
    {
      id: 'grunfeld-fianchetto',
      name: 'Fianchetto, g3',
      kind: 'sideline',
      stemPlies: 4,
      summary: 'White protects against your usual counterplay. Pressure d4 and break with ...e5.',
      moves: `
g3
Bg7 Develop normally.
Bg2
d5 Still the Grünfeld idea.
cxd5
Nxd5 No knight on c3 to trade, so it will move to b6.
Nf3
O-O King safety.
O-O
Nb6 Avoids e4 with gain of time.
Nc3
Nc6 Attacks d4.
e3
Re8 Prepares ...e5.
Re1
e5 The freeing break.
d5
Na5 Heads for c4.`,
      middlegame:
        'White\'s d5 pawn gains space but can become weak. You have the c4 square and a good g7 bishop, with ...c6 as the next step.',
      yourPlans: [
        'Undermine d5 with ...c6.',
        'Bring a knight to c4.',
        'Develop with ...Bg4 or ...Bf5.',
      ],
      theirPlans: [
        'Support d5 with e4.',
        'Trade your b6 knight and push the d-pawn.',
      ],
      arrows: ['c7c6', 'a5c4'],
    },
  ],
}
