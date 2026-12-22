import type { LineSource } from '../types'

/** Sidelines for the 1.e4 defences, by opening id. They follow the core lines. */
export const deepBlackE4: Record<string, LineSource[]> = {
  'open-games': [
    {
      id: 'e5-kings-gambit',
      name: "King's Gambit",
      kind: 'sideline',
      stemPlies: 2,
      summary: 'Take the pawn, then strike back with ...d5 for quick development.',
      moves: `
f4 Offers a pawn for the f-file and the centre.
exf4 Accept. Declining gives White what they want for free.
Nf3
d5 Return the pawn to open lines for your own pieces.
exd5
Nf6 Develop. Don't hurry to recapture.
Bc4
Nxd5 Regains the pawn and protects f4.
O-O
Be7 Get ready to castle. King safety decides these games.
Bxd5
Qxd5 You have the bishop pair.
Nc3
Qd8 Retreat out of range. The queen isn't needed yet.
d4
O-O Castled, with no weaknesses.
Bxf4
Bf5 Develop with an eye on c2.
Qd2
c6 Covers d5 and b5.
Rae1
Nd7 Development is complete.`,
      middlegame:
        'Equal, with the bishop pair as your long-term asset. White has a little more space but has lost the attacking chances that the King\'s Gambit is played for.',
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
      stemPlies: 2,
      summary: 'Never take on f4 here. Hit the centre with ...d5 and stand well.',
      moves: `
Nc3
Nf6 Attacks e4 and prepares ...d5.
f4
d5 The key reply. Taking on f4 would allow e5 with trouble for your knight.
fxe5
Nxe4 A powerful central knight.
Nf3
Be7 Develop and prepare to castle.
d4
O-O Safe before the centre opens.
Bd3
f5 Holds the knight in place.
exf6
Bxf6 Recapture with a piece and aim at d4.
O-O
Nc6 A second attacker on d4.
Nxe4
dxe4 Uncovers your queen against d4.
Bxe4
Nxd4 Regains the pawn with an active position.`,
      middlegame:
        'Everything is open and material is level. Your f6 bishop is excellent and White\'s bishop on e4 is just as active. Develop the c8 bishop quickly.',
      yourPlans: [
        'Trade on f3 to reduce White\'s attacking chances.',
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
      stemPlies: 4,
      summary: 'Instead of copying White, jump to d4 and offer a pawn for activity.',
      moves: `
Nc3
Nf6 The natural reply.
Bb5
Nd4 The Rubinstein. It avoids the dull symmetrical lines.
Ba4
Bc5 Develop fast, even at the cost of e5.
Nxe5
O-O King safe, and the e-file is about to matter.
Nd3
Bb6 Keep the strong bishop.
e5
Ne8 Step back. The pawn on e5 is now a target.
Nd5
d6 Challenge e5 at once.
Ne3
c5 Supports the d4 knight and gains space.
c3
Nf5 Step away and offer a trade with the e3 knight.
exd6
Qxd6 Recapture with an active queen.`,
      middlegame:
        'You are a pawn down with more active pieces, while White\'s queenside is blocked in by its own knight on d3. The position is level, and easier to play as Black.',
      yourPlans: [
        'Bring the e8 knight back to f6 and a rook to the e-file.',
        'Trade on e3 when it damages White\'s structure or opens lines.',
        'Keep control of d3 and d4 so White can\'t untangle.',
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

  najdorf: [
    {
      id: 'najdorf-be2',
      name: 'Classical, 6.Be2',
      kind: 'sideline',
      summary: 'White plays quietly for control of d5. Take the centre with ...e5 and develop smoothly.',
      moves: `
Be2 Solid. White will castle short.
e5 Gains space. You can afford the hole on d5.
Nb3
Be7 Simple development.
O-O
O-O Both kings are safe, so the game is about the centre.
Be3
Be6 Guards d5.
Qd2
Nbd7 Keeps the c-file open and supports ...Nb6.
a4
Rc8 Use the half-open file.
a5
Qc7 Connects the rooks and prepares ...Qc6 or ...Rfd8.`,
      middlegame:
        'White has fixed your queenside with a5 and will fight for d5. You have good pieces and pressure on the c-file. The ...d5 break would equalise at once.',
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
      summary: 'White aims at e6 and f7. Blunt the bishop with ...e6 and chase it with ...b5.',
      moves: `
Bc4 Aims at f7. Fischer's favourite.
e6 Shuts the diagonal.
Bb3
b5 Gains space and prepares ...Bb7.
O-O
Be7 Develop first. The e4 pawn can't be attacked safely yet.
Qf3
Qc7 Supports d6 and takes the half-open c-file.
Qg3
O-O Castle into it. The attack can be held.
Bh6
Ne8 Protects g7 and keeps the structure intact.
Rad1
Bd7 Prepares ...Nc6.`,
      middlegame:
        'White has active pieces near your king, but there are no real weaknesses. Once you play ...Nc6 and drive the bishop from h6, your queenside play takes over.',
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
        why: 'Winning e4 this way opens the e-file against your own king. White gets far more than a pawn\'s worth of attack. Develop and castle first.',
      },
    },
    {
      id: 'najdorf-moscow',
      name: 'Moscow, 3.Bb5+',
      kind: 'sideline',
      stemPlies: 4,
      summary: 'White avoids the open Sicilian with a check. Trade bishops and set up a solid centre.',
      moves: `
Bb5+
Bd7 The simplest answer. Offer the trade.
Bxd7+
Qxd7 Leaves c6 free for the knight.
O-O
Nc6 Controls d4 and e5.
c3
Nf6 Attacks e4 before White gets d4 in.
Re1
e6 Solid. It prepares ...d5.
d4
cxd4 Trade, then hit the centre.
cxd4
d5 The key break. White's pawn centre stops moving.
e5
Ne4 A strong outpost.
Nbd2
Nxd2 Trade before the knight is pushed around.
Bxd2
Be7 You are ready to castle.`,
      middlegame:
        'A French-type structure without your bad bishop. That is a real achievement. White has a little space, but you have no weaknesses.',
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
      stemPlies: 2,
      summary: 'White builds slowly for a kingside attack. You are faster on the queenside.',
      moves: `
Nc3
Nc6 Controls d4, the square White has given up.
g3
g6 Mirror the fianchetto and strengthen d4.
Bg2
Bg7 The bishop supports your queenside advance.
d3
d6 Solid and flexible.
Be3
Rb8 Prepares ...b5 at once.
Qd2
b5 Start your play before White starts theirs.
f4
b4 Drives the knight away from d5.
Nd1
e6 Controls d5 and f5.
Nf3
Nge7 Goes here rather than f6, so the g7 bishop stays open and f5 is covered.
O-O
O-O`,
      middlegame:
        'Each side plays on its own wing. You are ahead because the b-pawn has already gained time. Watch for White\'s f5 break.',
      yourPlans: [
        'Continue with ...a5 and ...a4 to open lines.',
        'Put a knight on d4.',
        'Answer kingside threats with ...f5, which stops White\'s attack.',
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
      stemPlies: 2,
      summary: 'White gives a pawn for open lines. Accept it, know the one big trap, and develop.',
      moves: `
d4
cxd4 Take.
c3 Offers a pawn for fast development.
dxc3 Accept. You will be a sound pawn up if you survive the opening.
Nxc3
Nc6 Controls e5 and d4.
Nf3
d6 Stops e5 ideas.
Bc4
a6 Keeps pieces off b5. This comes before ...Nf6 for a tactical reason.
O-O
Nf6 Now it is safe to develop.
Qe2
Bg4 Pins the knight and prepares to trade a defender of e5.
Rd1
e6 Blunts the c4 bishop and covers d5.
h3
Bxf3 Trade. Fewer pieces suits the side with the extra pawn.
Qxf3
Be7 Next comes castling.`,
      middlegame:
        'You are a pawn up with a solid position. White has open c- and d-files and active pieces, but no direct threats. Finish development and trade when you can.',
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

  'caro-kann': [
    {
      id: 'caro-two-knights',
      name: 'Two Knights Attack',
      kind: 'sideline',
      stemPlies: 2,
      summary: 'White develops both knights before d4. Pin with ...Bg4, trade on f3 and stay solid.',
      moves: `
Nc3
d5 The same idea as always.
Nf3
Bg4 The right plan here. Taking on e4 and playing ...Bf5 runs into trouble.
h3
Bxf3 Trade. Your remaining pawns go on light squares, so you won't miss the bishop.
Qxf3
e6 Solid. It covers d5.
Be2
Nf6 Pressures e4.
O-O
Nbd7 Supports the f6 knight.
d4
dxe4 Release the tension once White has committed the d-pawn.
Nxe4
Nxe4 Each trade makes White's space matter less.
Qxe4
Nf6 Gains time on the queen.
Qd3
Be7 Ready to castle.`,
      middlegame:
        'White has the bishop pair and a little more space. You have a compact position without weaknesses, and d5 is a permanent square for your knight.',
      yourPlans: [
        'Castle, then put a knight on d5.',
        'Break with ...c5 after castling. Before that, Bb5+ is awkward.',
        'Gain some queenside space with ...a5.',
      ],
      theirPlans: [
        'Open the position for the two bishops with c4 and d5.',
        'Put rooks on d1 and e1.',
      ],
      arrows: ['e8g8', 'f6d5'],
      moment: {
        at: '3...Bg4',
        san: 'dxe4',
        then: ['Nxe4', 'Bf5', 'Ng3', 'Bg6', 'h4', 'h6', 'Ne5'],
        kind: 'avoid',
        why: 'The automatic main-line plan fails here. White hasn\'t spent a move on d4, so Ne5 arrives a move early and your bishop on g6 is in trouble.',
      },
    },
    {
      id: 'caro-fantasy',
      name: 'Fantasy Variation, 3.f3',
      kind: 'sideline',
      summary: 'White holds e4 with the f-pawn, which weakens the dark squares. Pin and hit back with ...c5.',
      moves: `
f3 Supports e4 but takes the knight's best square.
e6 Solid. It opens the diagonal to b4.
Nc3
Bb4 Pins the knight, as in a French Winawer.
Bf4
Ne7 Develop without blocking the c-pawn or inviting e5.
Qd3
b6 Prepares to trade the light-squared bishops.
Ne2
Ba6 Hits the queen.
Qe3
O-O King safe before you open the centre.
O-O-O
c5 Strike towards the white king.
a3
Bxc3 Trade before being pushed back.
Qxc3
Nd7 Develops, supports c5 and clears the way for ...Rc8.`,
      middlegame:
        'White has castled on the side where you are already attacking. The queen on c3 will soon face your rook on the c-file.',
      yourPlans: [
        'Put a rook on c8 to line up against the queen and king.',
        'Trade on d4 or e4 when it opens lines for you.',
        'Use the a6 bishop, which controls the light squares.',
      ],
      theirPlans: [
        'Pin the e7 knight with Bg5.',
        'Open the centre with exd5 or push e5.',
      ],
      arrows: ['a8c8', 'c5d4'],
    },
    {
      id: 'caro-exchange',
      name: 'Exchange, 4.Bd3',
      kind: 'sideline',
      summary: 'A simple system that many club players use. Develop the bishop to g4 and play for ...b5-b4.',
      moves: `
exd5
cxd5 Recapture and keep a central pawn.
Bd3 Stops ...Bf5.
Nc6 Hits d4.
c3
Nf6 Natural development.
Bf4
Bg4 Your bishop gets out before ...e6.
Qb3
Qd7 Protects b7 and keeps everything together.
Nd2
e6 Now close the diagonal.
Ngf3
Bxf3 Trade before it can be chased.
Nxf3
Bd6 Offer to trade the active f4 bishop.
Bxd6
Qxd6 The queen is centralised.
O-O
O-O`,
      middlegame:
        'This is the Carlsbad structure with colours reversed. The plan is yours to run: the minority attack with ...b5-b4 to weaken c3.',
      yourPlans: [
        'Play ...Rab8 first, because ...b5 needs its support. Then push ...b5 and ...b4.',
        'Put a knight on e4 when it is well supported.',
        'Trade minor pieces and aim at the c3 pawn.',
      ],
      theirPlans: [
        'Use e5 for a knight and attack on the kingside.',
        'Stop your pawns with a4.',
      ],
      arrows: ['a8b8'],
    },
  ],

  french: [
    {
      id: 'french-exchange',
      name: 'Exchange Variation',
      kind: 'sideline',
      summary: 'White makes it symmetrical. Your bad bishop is free, so develop and look for chances.',
      moves: `
exd5
exd5 Opens the c8 bishop, usually the problem piece.
Nf3
Nf6 Develop naturally.
Bd3
Bd6 The best diagonal.
O-O
O-O Same for both sides.
Bg5
Bg4 Pin for pin.
Nbd2
Nbd7 Protects f6.
c3
c6 Firm support for d5.
Qc2
Qc7 Unpins and lines up on h2.
Rfe1
Rfe8 Contest the only open file.`,
      middlegame:
        'Equal, with everything still on the board. If you want winning chances, avoid trading all the heavy pieces on the e-file.',
      yourPlans: [
        'Reroute the bishop with ...Bh5 and ...Bg6 to trade White\'s best piece.',
        'Use the f4 square for a bishop or knight.',
        'Start a queenside minority attack with ...b5 if the kingside is quiet.',
      ],
      theirPlans: [
        'Use the same plans, starting with Bh4 and Bg3.',
        'Trade rooks on the e-file and play for a draw.',
      ],
      arrows: ['g4h5', 'd6f4'],
    },
    {
      id: 'french-kia',
      name: "King's Indian Attack, 2.d3",
      kind: 'sideline',
      stemPlies: 2,
      summary: 'White sets up for a slow kingside attack. Race down the queenside.',
      moves: `
d3
d5 Take the centre.
Nd2
Nf6 Develop and pressure e4.
Ngf3
Be7 Prepare to castle.
g3
O-O The attack is still far away.
Bg2
c5 Gain queenside space.
O-O
Nc6 Controls d4 and e5.
Re1
b5 Begin the race. The more space you win now, the better.
e5
Nd7 Steps back and attacks e5.
Nf1
a5 Keep going.
h4
b4 Prepares ...a4-a3 to break open the queenside.`,
      middlegame:
        'A typical opposite-wing race. White attacks with h5, N1h2 and Ng4. Your pawns arrive first if you don\'t stop to defend too early.',
      yourPlans: [
        'Push ...a4 and ...a3 to weaken the long diagonal.',
        'Play ...Ba6 to pressure d3 and c4.',
        'Trade pieces that head for your king, especially on f4 and g5.',
      ],
      theirPlans: [
        'Bring a knight to g4 and push h5-h6.',
        'Place a bishop on f4 to support e5.',
      ],
      arrows: ['a5a4', 'c8a6'],
    },
  ],

  scandinavian: [
    {
      id: 'scandi-bc4',
      name: '4.Bc4, quiet set-up',
      kind: 'sideline',
      summary: 'White skips d4 and plays d3. Get your queen home, then gain space on the queenside.',
      moves: `
Nc3
Qa5 The usual square.
Bc4
Nf6 Develop and cover d5.
d3
c6 Makes a path home for the queen.
Bd2 Threatens a discovered attack.
Qc7 Step away in good time.
Qe2
b5 Gains time on the bishop.
Bb3
a5 Threatens ...a4 to trap the bishop.
a4
b4 Gains time again, this time on the knight.
Ne4
Nxe4 Trade. You have less space, so exchanges help.
Qxe4
e6 Blocks the b3 bishop and the e-file.`,
      middlegame:
        'White is a little ahead in development, and you have queenside space with no real weaknesses. Your next few moves are simple developing moves.',
      yourPlans: [
        'Develop with ...Bd6 or ...Be7 and castle.',
        'Bring the knight to d7 and then c5 or f6 to hit the queen or the bishop.',
        'Play ...c5 later to give the c8 bishop the long diagonal.',
      ],
      theirPlans: [
        'Trade dark-squared bishops with Bf4.',
        'Castle and use the lead in development.',
      ],
      arrows: ['b8d7', 'f8d6'],
    },
    {
      id: 'scandi-d4',
      name: '3.d4 with c4',
      kind: 'sideline',
      summary: 'White delays Nc3. Pin the f3 knight, castle long and use the d-file to win d4.',
      moves: `
d4
Nc6 Attacks d4 straight away. Your queen isn't being chased yet.
Nf3
Bg4 Pins the defender of d4.
Be2
O-O-O Adds the rook to the pressure on d4.
c4
Qf5 Step aside and keep the d-file open.
Be3
Bxf3 Remove the defender.
Bxf3
Nxd4 Wins the pawn, because the rook backs up the knight.
Bxd4
Qe6+ The point. The check gives you time to regain the piece.
Be2
Qe4 Attacks d4 and g2 together.
O-O
Qxd4 The piece is back.`,
      middlegame:
        'You are a pawn up. White has a lead in development and open lines towards your king, which makes the position about equal. Defend accurately for a few moves.',
      yourPlans: [
        'Trade queens if you can. The extra pawn counts in an endgame.',
        'Develop with ...e6 and ...Nf6.',
        'Keep an eye on a7, White\'s first target.',
      ],
      theirPlans: [
        'Attack a7 with Qa4.',
        'Bring rooks to the d-file with gain of time on your queen.',
      ],
      arrows: ['e7e6', 'g8f6', 'd4d1'],
    },
  ],

  pirc: [
    {
      id: 'pirc-fianchetto',
      name: 'Fianchetto, 4.g3',
      kind: 'sideline',
      summary: 'White plays for control. Open the centre with ...e5 and pressure e4.',
      moves: `
g3
Bg7 The natural square.
Bg2
O-O Castle. There is no attack to fear.
Nge2
e5 Take your share of the centre.
h3
Nc6 Pressures d4.
Be3
exd4 Open the e-file and the long diagonal.
Nxd4
Bd7 Protects c6 and develops.
O-O
Re8 Pressures e4.
Re1
a6 Prepares ...b5.`,
      middlegame:
        'White has a bit more space, and you have easy piece play against e4. Your g7 bishop is strong whenever the f6 knight moves.',
      yourPlans: [
        'Put a rook on b8 first, then expand with ...b5. Playing ...b5 at once fails to Nxc6 and e5.',
        'Trade on d4 when it makes White\'s pieces awkward.',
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
      summary: 'White develops the bishop aggressively. Chase it down and win the bishop pair.',
      moves: `
Bg5 Prepares e5 or Qd2 with Bh6.
Bg7 Develop calmly.
Qd2
h6 Ask the question before Bh6 becomes possible.
Bh4
g5 Chase it. Your king is still in the centre, so this isn't risky.
Bg3
Nh5 Hunt the bishop and open the g7 diagonal.
O-O-O
Nc6 Adds pressure on d4.
Bb5
Bd7 Breaks the pin.
Nge2
e6 Solid. It prepares ...Qe7 and castling long.`,
      middlegame:
        'You can take the bishop pair whenever you like. White has a big centre and a lead in development, so choose the moment with care.',
      yourPlans: [
        'Take on g3 when it doesn\'t open the h-file badly.',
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
