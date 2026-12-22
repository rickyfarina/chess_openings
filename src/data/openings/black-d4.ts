import type { OpeningSource } from '../types'

export const kingsIndian: OpeningSource = {
  id: 'kings-indian',
  name: "King's Indian Defence",
  side: 'black',
  eco: 'E60-E99',
  tagline: 'Give up the centre early, then attack the king.',
  overview:
    'You let White build a big pawn centre and strike at it with ...e5 or ...c5. In the main line the centre locks and both sides race: White on the queenside, you against the king.',
  ideas: [
    'The g7 bishop is your most important piece, even when it looks blocked.',
    'When the centre closes with d5, play ...f5 and push your kingside pawns.',
    'Against quieter set-ups, switch to queenside play with ...c5 and ...b5.',
  ],
  structure:
    'After d5 the chain runs from White\'s c4, d5 and e4 against your c7, d6 and e5. White breaks with c5 and you break with ...f5. Your attack is slower to start but is aimed at the king.',
  stem: `
d4
Nf6 Controls e4 and keeps your structure flexible.
c4
g6 Prepares the bishop's long diagonal.
Nc3
Bg7 Pressures d4 from a distance.
e4
d6 Stops e5 and prepares your own central break.`,
  lines: [
    {
      id: 'kid-mar-del-plata',
      name: 'Classical, Mar del Plata',
      kind: 'main',
      summary: 'The signature King\'s Indian race. White opens the queenside while you storm the king.',
      moves: `
Nf3
O-O Castle early. You need the f8 rook behind the f-pawn later.
Be2
e5 Challenges the centre. The pawn is tactically protected.
O-O
Nc6 Provokes d5, which closes the centre and lets you attack.
d5
Ne7 Heads to the kingside.
Ne1 Prepares Nd3 and f3.
Nd7 Clears the f-pawn.
Nd3
f5 Your thematic break.
Bd2
Nf6 Returns now that the f-pawn has moved.
f3
f4 Closes the centre completely and points your pawns at the king.
c5 White breaks through on schedule.
g5 The attack begins. Speed matters more than anything now.`,
      middlegame:
        'A pure race. White will open the c-file and win material on the queenside. That is acceptable if you open lines at the king in time. Engines favour White slightly, but White\'s defence is hard to play over the board.',
      yourPlans: [
        'Bring the knight to g6 and then h4.',
        'Play ...Rf7 and ...Bf8 to defend d6 and c7, then swing the rook to g7.',
        'Push ...h5 and ...g4 to open the g-file. Keep the c8 bishop, which often decides with a sacrifice on h3.',
      ],
      theirPlans: [
        'Open the c-file with cxd6 and Rc1, then invade with Nb5.',
        'Hold the kingside with minimal force, often with Be1-f2.',
      ],
      arrows: ['g5g4', 'h7h5', 'e7g6'],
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
      summary: 'White supports e4 with f3. You offer a pawn with ...c5 to open the long diagonal.',
      moves: `
f3 Builds a rock-solid e4 and prepares a kingside advance.
O-O Castle now. White's attack is slow enough for you to hit the centre first.
Be3
c5 A pawn offer. If White takes, your g7 bishop comes alive.
Nge2
Nc6 Increases the pressure on d4.
d5
Ne5 Uses the square that ...c5 and d5 have opened.
Ng3
e6 Chips at the d5 pawn.
Be2
exd5 Opens the e-file for your rook.
cxd5
a6 Prepares ...b5. White will usually stop it.
a4
h5 Gains space and threatens ...h4 to displace the g3 knight.`,
      middlegame:
        'You have reached a Benoni-type structure: a queenside majority for you, a central majority for White. The e5 knight is strong as long as f4 doesn\'t come with effect.',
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
      stemPlies: 4,
      summary: 'White\'s g2 bishop makes a kingside attack unrealistic. You play on the queenside instead.',
      moves: `
Nf3
Bg7 The bishop takes its usual diagonal.
g3 A positional choice that keeps the white king very safe.
O-O Castle first and decide on a central plan later.
Bg2
d6 Controls e5 and frees the c8 bishop.
O-O
Nc6 Pressures d4 and invites d5.
Nc3
a6 Prepares ...Rb8 and ...b5.
d5
Na5 Attacks c4. The knight looks offside, but it creates real pressure.
Nd2 Defends c4.
c5 Secures the a5 knight and fixes the centre.
Qc2
Rb8 Puts the rook behind the ...b5 break.
b3
b5 Your play is on time. The c4 pawn is under fire.`,
      middlegame:
        'White has more central space, and your pressure on c4 along with the g7 bishop gives you counterplay. The a5 knight only looks good while the c4 tension remains.',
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
  ],
}

export const nimzoIndian: OpeningSource = {
  id: 'nimzo-indian',
  name: 'Nimzo-Indian Defence',
  side: 'black',
  eco: 'E20-E59',
  tagline: 'Pin the knight, control e4 and give White structural problems.',
  overview:
    'You pin the c3 knight to stop White from playing e4. You are often willing to give up the bishop for the knight, in return for doubled pawns or quick development. White can avoid it with 3.Nf3, so the Queen\'s Indian is included as the companion.',
  ideas: [
    'The fight is over e4. Pieces, not pawns, do the work.',
    'After ...Bxc3, put your pawns on dark squares or open the centre before the bishops wake up.',
    'You stay flexible: ...d5, ...c5 and ...b6 are all possible depending on White\'s set-up.',
  ],
  structure:
    'When White gets doubled c-pawns, the c4 pawn is a long-term target and the centre is less mobile. When White avoids them, you usually get a lead in development against the bishop pair.',
  stem: `
d4
Nf6 Controls e4.
c4
e6 Opens the bishop's diagonal and keeps the centre flexible.
Nc3
Bb4 Pins the knight and so prevents e4.`,
  lines: [
    {
      id: 'nimzo-rubinstein',
      name: 'Rubinstein, 4.e3',
      kind: 'main',
      summary: 'White develops calmly. You take on c3, then release the centre with ...dxc4 and ...e5.',
      moves: `
e3
O-O A flexible move. You keep every pawn plan available.
Bd3
d5 Takes a share of the centre.
Nf3
c5 Adds pressure on d4.
O-O
Nc6 Develops with more pressure on d4.
a3 Asks the question.
Bxc3 Trade. It damages the structure, and retreating would lose time.
bxc3
dxc4 Makes the bishop move a second time.
Bxc4
Qc7 Lines up against the c4 bishop and prepares ...e5.
Bd3
e5 Frees your position and opens the c8 bishop's diagonal.
Qc2
Re8 Supports the threat of ...e4.`,
      middlegame:
        'White has the bishop pair and a central majority. You have easy development and the initiative in the centre. If the position opens while White is still undeveloped, you benefit.',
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
      summary: 'White avoids doubled pawns but spends time with the queen. Open the centre quickly.',
      moves: `
Qc2 Prevents doubled pawns and supports e4.
O-O Castle quickly. You want to open the centre while White is behind in development.
a3
Bxc3+ Trade at once, as retreating would let White play e4.
Qxc3
d5 White's queen has moved twice, so open the centre.
Nf3
dxc4 Makes the queen move again.
Qxc4
b6 Prepares to hit the queen from a6.
Bg5
Ba6 Gains another tempo.
Qa4
h6 Asks the bishop to decide.
Bh4
Qd7 Offers a queen trade that leaves you comfortably developed.`,
      middlegame:
        'White has the bishop pair and has not castled yet. You are ahead in development and control many light squares. Trading queens is fine for you; so is keeping them on if White\'s king stays in the centre.',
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
      stemPlies: 4,
      summary: 'When White avoids the pin with 3.Nf3, control e4 with the other bishop.',
      moves: `
Nf3 Avoids the Nimzo-Indian.
b6 Continues the fight for e4, now from the long diagonal.
g3
Ba6 Attacks c4 before settling on the usual b7 square.
b3
Bb4+ Provokes a piece to d2, where it gets in White's way.
Bd2
Be7 Retreat. The d2 bishop is now badly placed.
Bg2
c6 Prepares ...d5 with solid support.
Bc3
d5 Takes your share of the centre and pressures c4.
Ne5
Nfd7 Trades White's best-placed piece.
Nxd7
Nxd7 Recaptures and develops at the same time.
Nd2
O-O`,
      middlegame:
        'A solid, balanced position. Your pressure on c4 stops White from playing freely, and both of your pawn breaks are available. White has slightly more space.',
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
  ],
}

export const grunfeld: OpeningSource = {
  id: 'grunfeld',
  name: 'Grünfeld Defence',
  side: 'black',
  eco: 'D70-D99',
  tagline: 'Invite the big centre, then take it apart.',
  overview:
    'You allow White a full pawn centre and attack it with pieces and ...c5. It is more concrete than the King\'s Indian: you need to know your moves, but you get immediate counterplay.',
  ideas: [
    'The d4 pawn is always the target. The g7 bishop, c6 knight and c-pawn all aim at it.',
    '...c5 comes early in nearly every line.',
    'Your queenside majority is valuable in endgames.',
  ],
  structure:
    'In the exchange line White has pawns on c3, d4 and e4 with no black pawn in the centre. If the centre holds, White is better. If you force it to advance or break, your pieces take over.',
  stem: `
d4
Nf6 Controls e4 and d5.
c4
g6 Prepares the bishop's diagonal.
Nc3
d5 The Grünfeld. You challenge the centre directly, unlike in the King's Indian.`,
  lines: [
    {
      id: 'grunfeld-exchange',
      name: 'Exchange, Classical 7.Bc4',
      kind: 'main',
      summary: 'White takes the whole centre. You attack d4 with everything you have.',
      moves: `
cxd5
Nxd5 The knight is only here briefly. It will be traded on c3.
e4
Nxc3 Trade the knight and leave White with a centre you can attack.
bxc3
Bg7 The bishop's diagonal runs straight at d4.
Bc4
c5 Strikes at the base of the centre.
Ne2 Avoids a pin on f3.
Nc6 A third attacker on d4.
Be3
O-O Get the king safe before the central fight begins.
O-O
Bg4 Pins the defender of d4 and provokes a weakness.
f3
Na5 Hits the c4 bishop before moving your own.
Bd3
cxd4 Open the c-file now, when it suits you.
cxd4
Be6 Heads for c4 and tempts White into a sacrifice.`,
      middlegame:
        'White has the ideal centre. You have the c-file, active minor pieces and control of c4. White often offers the exchange with d5, letting you take the a1 rook. It is sound for both sides, so be ready for it.',
      yourPlans: [
        'Occupy c4 with the bishop or the knight.',
        'Take the c-file with ...Rc8.',
        'After d5 Bxa1 Qxa1, play ...f6 to blunt the pressure on the long diagonal.',
      ],
      theirPlans: [
        'Push d5, either as an exchange sacrifice or after preparation with Rc1.',
        'Attack the king with f4-f5 and Qd2-h6.',
      ],
      arrows: ['e6c4', 'a8c8'],
    },
    {
      id: 'grunfeld-russian',
      name: 'Russian System, 5.Qb3',
      kind: 'main',
      summary: 'White uses the queen to win central space. You gain time on her and sacrifice for activity.',
      moves: `
Nf3
Bg7 Develops the main attacker of d4.
Qb3 Puts pressure on d5 immediately.
dxc4 Draws the queen forward, where you can attack her.
Qxc4
O-O Castle first. You need the rook in the centre soon.
e4
Nc6 Develops and pressures d4 at once.
Be2
e5 A strong strike. White can't comfortably take the pawn.
d5
Nd4 The knight jumps into the centre with an attack on the bishop.
Nxd4
exd4 The recapture opens the e-file and gives you a pawn White has to spend time on.
Qxd4
c6 Undermines d5. You are a pawn down for quick, active play.`,
      middlegame:
        'You have given a pawn for open lines. The white queen on d4 faces your g7 bishop, and the white king is still in the centre. Act before White consolidates.',
      yourPlans: [
        'Open the centre with ...cxd5.',
        'Put a rook on e8 to pressure e4.',
        'Gain time on the queen with discovered attacks by the f6 knight.',
      ],
      theirPlans: [
        'Step out of the diagonal with Qc4 or Qd3 and castle.',
        'Return the pawn to reach a calmer position.',
      ],
      arrows: ['c6d5', 'f8e8'],
    },
    {
      id: 'grunfeld-bf4',
      name: '4.Bf4 System',
      kind: 'sideline',
      summary: 'White develops solidly. You attack with ...c5 and the queen on a5.',
      moves: `
Bf4
Bg7 Puts the bishop on the diagonal that matters most.
e3
c5 The same break as always, aimed at d4.
dxc5
Qa5 Pins the c3 knight and prepares to regain the pawn.
Rc1 Protects c3, because the long diagonal is dangerous.
dxc4 Clears the centre and makes the bishop move.
Bxc4
O-O Castle before regaining the pawn. It is not going anywhere.
Nf3
Qxc5 Regains the pawn and hits the bishop.
Bb3
Nc6 Develops towards d4 and b4.
O-O
Qa5 Moves out of the way of the c1 rook.
h3
Bf5 Your last minor piece comes out and controls e4.`,
      middlegame:
        'The centre is open and material is level. Your pieces are active and the g7 bishop has a clear diagonal. White has a tiny lead in development but no real target.',
      yourPlans: [
        'Jump into e4 with the knight to trade pieces and open your g7 bishop.',
        'Bring a rook to d8 to contest the open file.',
        'Pressure the queenside pawns, especially b2 and a2.',
      ],
      theirPlans: [
        'Use the d5 square with a knight.',
        'Push e4 to gain time on the f5 bishop.',
      ],
      arrows: ['f6e4', 'a8d8'],
      moment: {
        at: '7.Rc1',
        san: 'cxd5',
        then: ['Nxd5', 'Qxd5', 'Bxc3+', 'bxc3', 'Qxc3+', 'Ke2', 'Qxa1'],
        kind: 'punish',
        why: 'Grabbing d5 opens the diagonal. Give up the knight, take on c3 with check, and you win the rook on a1.',
      },
    },
  ],
}
