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
O-O
d6 Open lines at once.
exd6
Nf6 Better than recapturing. Activity comes first.
d7
Bxd7 Develops with a trade.
Bxd7
Qxd7 All your pieces are out. White's queenside is not.`,
      middlegame:
        'You are a pawn down with a big lead in development and two strong pieces on d4 and b6. The position is equal, but it is easier to play as Black.',
      yourPlans: [
        'Bring both rooks to the e- and d-files.',
        'Play ...Qf5 or ...Qg4 to build threats against the king.',
        'Keep the d4 knight as long as possible.',
      ],
      theirPlans: [
        'Develop with Ne1 or Nf4 and d3.',
        'Trade pieces and keep the extra pawn.',
      ],
      arrows: ['f8e8', 'd7f5'],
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
        'Prepare ...d5 and count the attackers every move.',
        'Play ...Bc4 to trade the defender of light squares.',
        'Bring the d7 knight to c5.',
      ],
      theirPlans: [
        'Occupy d5 with a knight.',
        'Use the b6 square, for example with Nd5 and Nb6.',
      ],
      arrows: ['e6c4', 'd6d5', 'd7c5'],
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
      summary: 'White develops both knights before d4. Pin with ...Bg4 and trade on f3.',
      moves: `
Nc3
d5 The same idea as always.
Nf3
Bg4 The right plan here. Taking on e4 and playing ...Bf5 runs into trouble.
h3
Bxf3 Trade. Your remaining pawns go on light squares, so you won't miss the bishop.
Qxf3
e6 Solid. It covers d5.
d3
Nf6 Pressures e4.
a3
Bc5 Active, because White hasn't played d4.
Be2
O-O Castle and keep the centre flexible.
O-O
Nbd7 Finishes development and supports ...Ne5.
Qg3
Bd4 Controls the dark squares and hits c3.`,
      middlegame:
        'White has the bishop pair in a closed position where it isn\'t worth much. Your pieces sit on good squares and your centre is firm.',
      yourPlans: [
        'Drop the bishop to e5 to trade or chase the queen.',
        'Gain queenside space with ...a5 and ...b5.',
        'Keep the centre closed while White has two bishops.',
      ],
      theirPlans: [
        'Open the position for the bishops.',
        'Attack on the kingside with f4 or Bh6.',
      ],
      arrows: ['d4e5', 'a7a5'],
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
c5 Strike at the centre while White is still uncastled.
a3
Bxc3+ Trade before being pushed back.
Nxc3
Bxf1 Remove a defender and stop White from castling short.
Rxf1
Nbc6 Adds another attacker on d4.`,
      middlegame:
        'You have excellent play. White\'s king has only the queenside, the centre is under fire, and your knights suit the structure.',
      yourPlans: [
        'Take on d4 and use the c-file against the king.',
        'Castle and bring a rook to c8.',
        'Put a knight on f5 if the e-pawn moves.',
      ],
      theirPlans: [
        'Castle long and trade on d5.',
        'Use the open d-file.',
      ],
      arrows: ['c5d4', 'a8c8'],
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
        'Play ...Rab8, ...b5 and ...b4.',
        'Put a knight on e4 when it is well supported.',
        'Trade minor pieces and aim at the c3 pawn.',
      ],
      theirPlans: [
        'Use e5 for a knight and attack on the kingside.',
        'Stop your pawns with a4.',
      ],
      arrows: ['a8b8', 'b7b5'],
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
      summary: 'White skips d4 and plays d3. Use the same scheme and get your queen home early.',
      moves: `
Nc3
Qa5 The usual square.
Bc4
Nf6 Develop and cover d5.
d3
c6 Makes a path home for the queen.
Bd2 Threatens a discovered attack.
Qc7 Step away in good time.
Nge2
Bf5 Out before ...e6.
Ng3
Bg6 Keep the bishop on its best diagonal.
Qe2
e6 Closes the c4 bishop's diagonal.
O-O-O
Nbd7 You are solid and flexible.`,
      middlegame:
        'Without a white pawn on d4, you have more freedom than usual. You can castle on either side. Decide after White shows a plan.',
      yourPlans: [
        'Gain time with ...b5 and ...a5 if White has castled long.',
        'Castle long yourself if you want a quieter game.',
        'Use ...Nb6 or ...b5 to chase the bishop from c4.',
      ],
      theirPlans: [
        'Chase the g6 bishop with f4 and h4.',
        'Use the e-file and e4 square for the knights.',
      ],
      arrows: ['b7b5', 'e8c8'],
    },
    {
      id: 'scandi-d4',
      name: '3.d4, early queen trade',
      kind: 'sideline',
      summary: 'White develops slowly, so open the centre with ...e5 and stop White from castling.',
      moves: `
d4
e5 Strike before Nc3 gains time on your queen.
dxe5
Qxd1+ Take away White's right to castle.
Kxd1
Nc6 Attacks e5 and develops.
Nf3
Bg4 Pins the defender.
Bf4
Nge7 Heads for g6 to attack e5 again.
Be2
O-O-O+ Castles with check.
Nbd2
Ng6 Hits the bishop and e5.
Bg3
Be7 Prepares ...Rhe8 with more pressure on e5.`,
      middlegame:
        'You are a pawn down for now, but e5 is hard to hold and the white king is stuck in the centre. The position is fully equal.',
      yourPlans: [
        'Win back e5 by taking on f3 and using your knights.',
        'Put the h8 rook on e8.',
        'Use the d-file against the king.',
      ],
      theirPlans: [
        'Move the king to c1 and connect the rooks.',
        'Give back the pawn for the bishop pair.',
      ],
      arrows: ['g4f3', 'h8e8'],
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
O-O
Nc6 Pressures d4.
h3
exd4 Open the e-file and the long diagonal.
Nxd4
Nxd4 Trade and draw the queen forward.
Qxd4
Re8 Pressures e4 and sets up discovered attacks on the queen.
Bg5
h6 Ask the bishop at once.`,
      middlegame:
        'You have active pieces and pressure on e4. White\'s queen on d4 is awkwardly opposite your g7 bishop, which gives you tactical chances once the g5 bishop stops pinning your knight.',
      yourPlans: [
        'When the pin is gone, move the f6 knight with gain of time to uncover the g7 bishop.',
        'Develop with ...Be6 and gain time with ...c6.',
        'If White takes on f6, use the bishop pair and dark squares.',
      ],
      theirPlans: [
        'Take on f6 or move the queen off the diagonal.',
        'Put a knight on d5.',
      ],
      arrows: ['c8e6', 'c7c6'],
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
