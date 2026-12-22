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

export const slav: OpeningSource = {
  id: 'slav',
  name: 'Slav Defence',
  side: 'black',
  eco: 'D10-D19',
  tagline: 'Hold d5 with a pawn and keep your bishop free.',
  overview:
    'You defend d5 with the c-pawn, so the c8 bishop is not shut in as it is in the Queen\'s Gambit Declined. You get a very solid structure, and taking on c4 at the right moment forces White to spend time.',
  ideas: [
    'Develop the light-squared bishop to f5 or g4 before playing ...e6.',
    'Take on c4 once White\'s Nc3 lets you follow with ...b5.',
    'Your freeing breaks are ...c5 and ...e5. Prepare one of them early in the middlegame.',
  ],
  structure:
    'After ...dxc4, you have pawns on c6 and e6 against White\'s d4 and e4. White has more space and you have no weaknesses. The b4 square is often yours, because White had to play a4.',
  stem: `
d4
d5 Takes a share of the centre.
c4
c6 Supports d5 and leaves the bishop's diagonal open.`,
  lines: [
    {
      id: 'slav-czech',
      name: 'Main line, 4...dxc4',
      kind: 'main',
      summary: 'You take on c4, make White spend a move on a4, and develop the bishop to f5.',
      moves: `
Nf3
Nf6 Defends d5 again and develops.
Nc3
dxc4 The right moment. White can't regain the pawn without a concession.
a4 Prevents ...b5 but weakens b4.
Bf5 Controls e4 and gets outside the pawn chain.
e3
e6 Opens the way for the other bishop.
Bxc4
Bb4 Uses the outpost and pins the knight, which slows e4.
O-O
Nbd7 Supports both ...e5 and ...c5.
Qe2
Bg6 Steps away before e4 comes with an attack.
e4
O-O Castle and let White have the centre for now.
Bd3
Bh5 Pins the f3 knight, a key defender of d4.`,
      middlegame:
        'White has the centre and you have healthy pressure against it. The pin on f3 and the bishop on b4 make e5 and d4 hard to support. Strike before White gets everything coordinated.',
      yourPlans: [
        'Break with ...e5 to challenge the centre at once.',
        'Use ...c5 instead if White pushes e5 first.',
        'Trade on f3 if it helps you win control of d4.',
      ],
      theirPlans: [
        'Push e5 to gain kingside space.',
        'Break the pin with h3 or Qe3.',
      ],
      arrows: ['e6e5', 'c6c5'],
      moment: {
        at: '5.a4',
        san: 'e3',
        then: ['b5', 'a4', 'b4'],
        kind: 'know',
        why: 'If White lets you play ...b5, take the space. When a4 comes, push past with ...b4. White will get the c4 pawn back, but you gain time on the knight and stand well.',
      },
    },
    {
      id: 'slav-exchange',
      name: 'Exchange Variation',
      kind: 'main',
      summary: 'White makes the position symmetrical. Develop naturally and you equalise.',
      moves: `
cxd5
cxd5 Recapture with the pawn and keep the centre.
Nc3
Nf6 Protects d5.
Nf3
Nc6 The natural square now that the c-pawn has gone.
Bf4
Bf5 You match White's development, bishop outside the chain.
e3
e6 Solidifies d5 and prepares to develop the last bishop.
Bd3
Bxd3 Trade. It removes White's attacking bishop.
Qxd3
Bd6 Offers to trade the other pair too.
Bxd6
Qxd6 The queen is well placed and your development is complete.
O-O
O-O`,
      middlegame:
        'A level, symmetrical position with one open file. It is hard for either side to lose quickly. If you want to win, play on the c-file and use the squares c4 and b4.',
      yourPlans: [
        'Take the c-file with ...Rfc8.',
        'Bring a knight to c4 through a5.',
        'Gain queenside space with ...a6 and ...b5 when it doesn\'t give up c5.',
      ],
      theirPlans: [
        'Contest the c-file with a rook on c1.',
        'Plant a knight on e5 and support it with f4.',
      ],
      arrows: ['f8c8', 'c6a5'],
    },
    {
      id: 'slav-quiet',
      name: 'Slow Slav, 4.e3',
      kind: 'main',
      summary: 'White avoids ...dxc4 lines and hunts your bishop. You get the h-file in return.',
      moves: `
Nf3
Nf6 Develops and defends d5.
e3 Protects c4 and shuts in the c1 bishop.
Bf5 Take the chance to develop it actively.
Nc3
e6 Supports d5.
Nh4 Goes after your good bishop.
Bg6 Let White take it here. The recapture helps you.
Nxg6
hxg6 Opens the h-file for your rook.
Bd3
Nbd7 Supports the ...e5 break.
O-O
Bd6 Aims at h2, together with the rook on h8.
h3
dxc4 Take once the bishop has already moved, so White loses time.
Bxc4
Nb6 Gains a move by hitting the bishop.
Bb3
e5 The freeing break, played at full strength.`,
      middlegame:
        'White has the bishop pair and you have active play. Your rook on h8 and bishop on d6 point at the king, and ...e5 has opened the centre before White\'s bishops are in play.',
      yourPlans: [
        'Play ...Qe7 to support e5, which lets you castle queenside.',
        'Trade on d4 to leave White with an isolated pawn when it suits you.',
        'Keep the h8 rook where it is until the attack is clearly not working.',
      ],
      theirPlans: [
        'Open the position further for the two bishops.',
        'Trade on e5 and develop quickly with e4 and Be3.',
      ],
      arrows: ['d8e7', 'e5d4'],
    },
  ],
}

export const queensGambitDeclined: OpeningSource = {
  id: 'queens-gambit-declined',
  name: "Queen's Gambit Declined",
  side: 'black',
  eco: 'D30-D69',
  tagline: 'The classical answer to 1.d4: solid, sound, no weaknesses.',
  overview:
    'You support d5 with the e-pawn, develop simply and castle early. The price is a passive c8 bishop, and much of your play is about solving that problem. In return your position has almost no weaknesses.',
  ideas: [
    'Free the c8 bishop with ...b6, or by a timely exchange on d5.',
    '...c5 is the main freeing break. Prepare it, then play it.',
    'Trading a pair or two of minor pieces eases your slight lack of space.',
  ],
  structure:
    'If White trades on d5, you reach the Carlsbad structure: your c6 and d5 against d4 and e3. White plays for b4-b5 on the queenside, and you use the e4 square and the kingside.',
  stem: `
d4
d5 Takes a share of the centre.
c4
e6 Supports d5 and opens the way for the king's bishop.
Nc3
Nf6 Develops and covers d5 again.`,
  lines: [
    {
      id: 'qgd-tartakower',
      name: 'Tartakower Variation',
      kind: 'main',
      summary: 'You solve the bad bishop with ...b6 and trade pieces when White takes on d5.',
      moves: `
Bg5 Pins the f6 knight.
Be7 Breaks the pin.
e3
O-O Castle early. Your king is very safe here.
Nf3
h6 Asks the question while the bishop still has to choose.
Bh4
b6 Prepares a good diagonal for the c8 bishop.
cxd5 Tries to fix the diagonal shut.
Nxd5 Recapture with the knight, so pieces come off.
Bxe7
Qxe7 Develops the queen and connects towards c5.
Nxd5
exd5 The e-file opens and your bishop is free.
Rc1 Takes aim at c7.
Be6 Protects d5 and prepares ...c5.
Qa4
c5 Gains space and solves the backward c-pawn.
Qa3 Pins the c5 pawn against your queen.
Rc8 Defends c5 and joins the c-file.`,
      middlegame:
        'You may end up with "hanging pawns" on c5 and d5. They control important squares and give your pieces room, but they need support. With several pieces traded, you are fully equal.',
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
      summary: 'The Carlsbad structure. White attacks on the queenside and you use e4 and the kingside.',
      moves: `
cxd5
exd5 The c8 bishop is free again.
Bg5
Nbd7 Develops and sets a famous trap.
e3
c6 Protects d5 firmly.
Bd3
Be7 Breaks the pin and prepares castling.
Qc2
O-O Castle. There is no way for White to stop this set-up.
Nf3
Re8 Takes the open file and supports ...Ne4.
O-O
Nf8 Covers h7 and heads for g6 or e6.
Rab1 Prepares b4-b5, the minority attack.
a5 Slows it down and makes White prepare more.
a3
Ng6 Starts moving pieces to the kingside.`,
      middlegame:
        'White wants to play b4 and b5 to leave you with a weak c6 pawn. It is slow, so don\'t just defend. Your pieces on the kingside and the e4 square give you equal chances.',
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
      summary: 'The popular modern choice. You hit back with ...c5 and gain time in the centre.',
      moves: `
Nf3
Be7 Develops and prepares castling.
Bf4 A more active square than g5 in some ways, since it can't be traded so easily.
O-O King safety before opening the centre.
e3
c5 Challenge the centre at once. The f4 bishop doesn't stop this break.
dxc5
Bxc5 Recaptures with development.
Qc2
Nc6 Develops with an eye on b4.
a3 Takes b4 away.
Qa5 Pins the c3 knight and gets off the d-file.
Rd1 Adds pressure on d5.
Be7 Moves in advance, so the c-file and c5 don't become problems.
Nd2 Plans to chase the queen from b3.
e5 Hits the bishop and takes the centre.
Bg5
d4 Gains more space by attacking the knight.
Nb3
Qd8 Returns home and supports the d4 pawn.`,
      middlegame:
        'The centre is tense and both sides have active pieces. Your d4 and e5 pawns look strong, but they are under real pressure. Calculate each exchange on d4 carefully.',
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
  ],
}
