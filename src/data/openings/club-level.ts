import type { LineSource } from '../types'

/**
 * Replies that come up often in club games but that the core lines don't cover,
 * by opening id. They are listed before the rarer sidelines.
 */
export const clubLevel: Record<string, LineSource[]> = {
  italian: [
    {
      id: 'italian-h6',
      name: 'The timid 3...h6',
      kind: 'sideline',
      summary: 'Very common at club level. Black spends a move stopping Ng5, so open the centre immediately.',
      moves: `
h6 Prevents Ng5 but develops nothing.
d4 Punish the slow move by opening the centre.
exd4
O-O Development comes before the pawn.
d6
Nxd4 Regain the pawn with a strong centre.
Nxd4
Qxd4 The queen is hard to chase now that the c6 knight has gone.
Qf6
Qe3 Keep queens on. You are ahead in development.
Be7
Nc3 Develops and heads for d5.
Be6
Nd5 Attacks the queen, the bishop on e7 and c7.`,
      middlegame:
        'You are close to winning already. The knight on d5 hits several things at once, and Black\'s king is still in the centre.',
      yourPlans: [
        'Take on c7 when Black allows it. It forks the king and rook.',
        'Open lines with f4 and e5 while the king is on e8.',
        'If Black trades on d5, recapture and use the e-file.',
      ],
      theirPlans: [
        'Trade on d5 at once to remove the knight.',
        'Castle long or play ...Ne7 to catch up.',
      ],
      arrows: ['d5c7', 'f2f4'],
    },
    {
      id: 'italian-d6',
      name: 'The passive 3...d6',
      kind: 'sideline',
      summary: 'Black defends e5 and shuts in the king\'s bishop. Take the centre with d4.',
      moves: `
d6 Solid but passive.
d4 Nothing stops this, so play it now.
exd4
Nxd4 Your knight is strong in the centre.
Nf6
Nc3 Protects e4 and controls d5.
Be7
O-O Castle and prepare to use the e-file.
O-O
Re1 Supports e4 and discourages ...d5.
Re8
h3 Stops ...Bg4 and ...Ng4.
Bd7
Bf4 Develops the last minor piece and points at d6.`,
      middlegame:
        'You have more space and freer pieces. Black has no weaknesses except passivity, so keep pieces on and restrict the ...d5 break.',
      yourPlans: [
        'Put the queen on d2 and a rook on d1.',
        'Prepare e5 when it opens lines against d6.',
        'Jump to f5 or d5 when it gains time.',
      ],
      theirPlans: [
        'Trade on d4 to gain breathing room.',
        'Use e5 for a knight, hitting your c4 bishop.',
      ],
      arrows: ['d1d2', 'd4f5', 'c3d5'],
    },
  ],

  'ruy-lopez': [
    {
      id: 'ruy-old-steinitz',
      name: 'Steinitz, 3...d6',
      kind: 'sideline',
      summary: 'The reply you will see most at club level. Take the centre, castle long if you like, and attack.',
      moves: `
d6 Defends e5 but pins Black's own knight.
d4 Uses the pin straight away.
Bd7
Nc3 Protects e4 and develops.
exd4
Nxd4 You have the better centre.
g6
Be3 Supports the knight before the g7 bishop appears.
Bg7
Qd2 Prepares Bh6 and castling long.
Nf6
Bxc6 Damages the pawns and removes a piece that was hitting d4.
bxc6
Bh6 Trades Black's best defensive piece.`,
      middlegame:
        'You are clearly more comfortable. Without the g7 bishop, the dark squares around Black\'s king are weak, and you can castle long and push the h-pawn.',
      yourPlans: [
        'Castle long and put pressure on d6.',
        'Push h4-h5 later if Black castles short.',
        'After the trade on h6, answer ...Ng4 with Qd2.',
      ],
      theirPlans: [
        'Break with ...c5 to chase the d4 knight.',
        'Use the open b-file against a king on c1.',
      ],
      arrows: ['e1c1'],
    },
    {
      id: 'ruy-classical',
      name: 'Classical, 3...Bc5',
      kind: 'sideline',
      summary: 'Black develops actively and leaves e5 lightly defended. Build with c3 and d4.',
      moves: `
Bc5 Active, but the bishop can be hit by d4.
O-O Castle first.
d6
c3 Prepares d4 with gain of time.
Bd7
d4 The full centre.
Bb6
Bg5 Provokes a weakness.
f6
Be3 Step back. The pawn on f6 has weakened the light squares near the king.
Nge7
a4 Gains space and prepares a5 against the bishop.
O-O
Na3 Heads for c4, where it hits the bishop.`,
      middlegame:
        'You have more space and a firm centre. Black is solid but a little cramped, and the light squares around the king are softer after ...f6.',
      yourPlans: [
        'Bring the knight to c4 to trade the b6 bishop.',
        'Put a bishop on c4 to use the diagonal towards g8.',
        'Push a5 when it gains time.',
      ],
      theirPlans: [
        'Trade on d4 and play ...d5 to free the position.',
        'Prepare ...f5.',
      ],
      arrows: ['a3c4', 'b5c4', 'a4a5'],
    },
    {
      id: 'ruy-zaitsev',
      name: 'Early ...b5 and ...Bb7',
      kind: 'sideline',
      summary: 'Black often plays ...b5 early. It usually comes back to the main set-up, so keep building yours.',
      moves: `
a6
Ba4 Keep the bishop.
b5 Earlier than usual. Nothing changes for you.
Bb3 The bishop was going here anyway.
Nf6
O-O Castle and leave e4 as bait.
Be7
Re1 Protects e4 and creates a real threat to e5.
d6
c3 Prepares d4 and gives the bishop c2.
O-O
h3 Stops ...Bg4 before you play d4.
Bb7 Black puts pressure on e4 instead of playing ...Na5.
d4 The planned centre.
Re8
Nbd2 Protects e4 and starts the route to f1 and g3.`,
      middlegame:
        'You have the full centre and Black aims everything at e4. Hold it firmly, and your space will tell in the long run.',
      yourPlans: [
        'Continue Nf1 and Ng3, or play a4 to test b5.',
        'Keep the bishop with Bc2 when ...Na5 comes.',
        'Push d5 when it shuts out the b7 bishop.',
      ],
      theirPlans: [
        'Regroup with ...Bf8 and add pressure on e4.',
        'Hit back with ...Na5 and ...c5.',
      ],
      arrows: ['d2f1', 'a2a4', 'd4d5'],
    },
  ],

  'queens-gambit': [
    {
      id: 'qg-marshall',
      name: 'Marshall Defence, 2...Nf6',
      kind: 'sideline',
      summary: 'A natural-looking mistake that is common at club level. Take on d5 and claim the whole centre.',
      moves: `
Nf6 It looks normal, but a pawn should support d5, not a knight.
cxd5 Take. Black can't recapture with a pawn.
Nxd5
Nf3 Develop first. It stops ...e5, which would answer an immediate e4.
g6
e4 Now take the full centre with gain of time.
Nb6
h3 Prevents ...Bg4, Black's best way to pressure d4.
Bg7
Nc3 Supports the centre.
O-O
Be2 Simple development.
Nc6
Be3 Protects d4.
f5 Black has to break somehow.
exf5 Open the position while Black's king is loose.
Bxf5`,
      middlegame:
        'You have a strong d4 pawn and easy development. Black\'s active pieces can\'t hide the weak e6 square and the exposed king.',
      yourPlans: [
        'Castle, then put a rook on e1 to use the half-open e-file.',
        'Push d5 to gain time on the c6 knight and open e6.',
        'Later, use e6 for a knight. Going to g5 at once drops the d4 pawn.',
      ],
      theirPlans: [
        'Pressure d4 with the g7 bishop.',
        'Play ...Nb4 to look at c2 and d5.',
      ],
      arrows: ['e1g1', 'd4d5'],
    },
  ],

  'open-games': [
    {
      id: 'e5-bishops-opening',
      name: "Bishop's Opening, 2.Bc4",
      kind: 'sideline',
      stemPlies: 2,
      summary: 'White aims at f7 without Nf3. Attack e4 and build your own centre with ...c6 and ...d5.',
      moves: `
Bc4
Nf6 Attacks e4 and stops early queen attacks on f7.
d3
c6 Prepares ...d5 with gain of time on the bishop.
Nf3
d5 Take the centre.
Bb3
Bd6 Protects e5 and prepares to castle.
Nc3
dxe4 Release the tension before White adds pressure.
Ng5 Aims at f7.
O-O Defends f7 with the rook.
Ncxe4
Nxe4 Trade off the attackers.
Nxe4
Bf5 Develops and offers another trade.
Qf3
Bxe4 Remove the last active knight.
dxe4
Nd7 Develops and supports ...Nc5 or ...Nf6.`,
      middlegame:
        'White has the bishop pair and you have a solid position with no weaknesses. The knight is heading for c5, where it hits the b3 bishop.',
      yourPlans: [
        'Put the knight on c5 to trade or chase the b3 bishop.',
        'Gain queenside space with ...a5.',
        'Trade queens with ...Qf6 if you want a quiet game.',
      ],
      theirPlans: [
        'Castle and use the d-file.',
        'Keep both bishops aimed at your king.',
      ],
      arrows: ['d7c5', 'a7a5', 'd8f6'],
    },
    {
      id: 'e5-danish',
      name: 'Danish and Göring Gambits',
      kind: 'sideline',
      stemPlies: 2,
      summary: 'White offers one or two pawns for open lines. Decline with ...d5 and the attack disappears.',
      moves: `
d4
exd4 Take. Holding e5 would be awkward.
c3 Offers a pawn for quick development.
d5 The simple answer. Strike back instead of grabbing.
exd5
Qxd5 Centralised, and hard to chase for now.
cxd4
Nc6 Attacks d4.
Nf3
Bg4 Pins the defender of d4.
Be2
Bb4+ Develops with check. A knight on c3 will be pinned.
Nc3
Bxf3 Remove the defender.
Bxf3
Qc4 The key move. It stops White from castling.
Bxc6+
bxc6 Recapture. Your active queen matters more than the pawns.
Qe2+
Qxe2+`,
      middlegame:
        'White hoped for an attack and gets an equal endgame. White has an isolated d-pawn, and you have weak c-pawns. Finish development quickly.',
      yourPlans: [
        'Castle long to put a rook against d4.',
        'Bring the knight to e7 and then d5 or f5.',
        'Trade the b4 bishop for the c3 knight only if it helps you.',
      ],
      theirPlans: [
        'Pressure your c-pawns along the c-file.',
        'Use the open e-file while your king is in the centre.',
      ],
      arrows: ['e8c8', 'g8e7'],
    },
    {
      id: 'e5-centre-game',
      name: 'Centre Game, 3.Qxd4',
      kind: 'sideline',
      stemPlies: 2,
      summary: 'White brings the queen out early. Chase it, castle and win the e4 pawn.',
      moves: `
d4
exd4 Take.
Qxd4
Nc6 Develop with an attack on the queen.
Qe3
Nf6 Pressures e4.
Nc3
Bb4 Pins the knight and increases the pressure on e4.
Bd2
O-O Your rook is coming to the e-file.
O-O-O
Re8 Now e4 is really attacked, and the queen stands behind it.
Qg3
Rxe4 Take the pawn. The capture is safe.
a3
Bd6 Step back with an attack on the queen.
f4
Re8 The rook has done its job.
Bd3
Bf8 Covers the kingside.`,
      middlegame:
        'You are a pawn up. White has some attacking chances because the pieces point at your king, so defend first and then use the extra pawn.',
      yourPlans: [
        'Play ...d5 to open the c8 bishop.',
        'Put a knight on d4 to disrupt White\'s attackers.',
        'Trade queens whenever possible.',
      ],
      theirPlans: [
        'Bring the g1 knight to f3 and g5.',
        'Push the f-pawn and h-pawn at your king.',
      ],
      arrows: ['d7d5', 'c6d4'],
    },
  ],

  najdorf: [
    {
      id: 'najdorf-bowdler',
      name: 'Bowdler Attack, 2.Bc4',
      kind: 'sideline',
      stemPlies: 2,
      summary: 'Very common at club level. Shut the bishop out with ...e6 and hit it with ...d5.',
      moves: `
Bc4 Aims at f7, but the Sicilian is well built against it.
e6 Closes the diagonal and prepares ...d5.
Nf3
d5 Gains time on the bishop and takes the centre.
exd5
exd5 Opens the diagonal for your c8 bishop.
Bb5+
Nc6 Develop and block.
O-O
Bd6 Develop towards the kingside.
d4
Ne7 Protects c6 and avoids a pin on the e-file.
dxc5
Bxc5 Regain the pawn with an active bishop.
Nbd2
O-O Castle before White organises.
Nb3
Bb6 Stay on the diagonal towards f2.`,
      middlegame:
        'You have an isolated d-pawn and free, active pieces. White has lost time with the bishop, and you are fully equal.',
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
      stemPlies: 2,
      summary: 'White plays the Sicilian like an Italian Game. Fianchetto and expand on the queenside.',
      moves: `
Nf3
d6 Your usual second move.
Bc4
Nf6 Attacks e4 before White is ready.
d3
Nc6 Controls d4 and e5.
c3
g6 The bishop will bear down on d4.
O-O
Bg7 In place.
Bb3
O-O King safe.
Re1
b5 Gain space where you are stronger.
h3
a5 Threatens ...a4 to push the bishop back.
a3
a4 Take the space.`,
      middlegame:
        'White is solid, and you have active queenside play. Both sides will prepare a central break: d4 for White, ...e5 or ...d5 for you.',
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
      stemPlies: 2,
      summary: 'White wants a direct attack. Strike with ...d5 at once and the attack never starts.',
      moves: `
f4 Prepares a kingside attack.
d5 The best reply. Open the centre before White is developed.
exd5
Nf6 Develop. The pawn can wait.
Bb5+
Bd7 Offer a trade of bishops.
Bxd7+
Qxd7 Attacks d5.
c4
e6 Open lines instead of counting pawns.
Qe2
Bd6 Develop and look at f4.
d3
O-O King safe, with rooks ready for the centre.
dxe6
fxe6 Opens the f-file against f4.
Nf3
Nc6 Heads for d4.`,
      middlegame:
        'You are a pawn down with excellent compensation: a lead in development, pressure on f4 and d3, and a great square on d4.',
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
  ],

  'caro-kann': [
    {
      id: 'caro-nf3',
      name: '2.Nf3 and an early exchange',
      kind: 'sideline',
      stemPlies: 2,
      summary: 'White often starts with 2.Nf3 and trades on d5. With no Bd3 yet, your bishop reaches f5.',
      moves: `
Nf3
d5 Always your second move.
exd5
cxd5 Keep a central pawn.
d4
Nc6 Develop and look at d4.
c3
Nf6 Natural.
Bf4
Bf5 White didn't play Bd3, so take the good diagonal.
Qb3 Attacks b7.
Qc8 Protects b7 and keeps queens on.
Nbd2
e6 Solid. All that is left is to finish development.
Nh4 Goes after your bishop.
Be4 Make White trade on your terms.
Nxe4
Nxe4 A strong central knight.
Nf3
Bd6 Offer to trade White's active bishop.`,
      middlegame:
        'You have a strong knight on e4 and no weaknesses. White has the bishop pair, so keep the position closed and trade the f4 bishop.',
      yourPlans: [
        'Castle and support e4 with ...f5 if it is challenged.',
        'Take on f4 if White leaves the bishop there.',
        'Play on the queenside with ...a6 and ...b5.',
      ],
      theirPlans: [
        'Play Bd3 to challenge the e4 knight.',
        'Trade on d6 and use e5 for a knight.',
      ],
      arrows: ['e8g8', 'f7f5', 'd6f4'],
    },
  ],

  french: [
    {
      id: 'french-nf3-exchange',
      name: '2.Nf3, Exchange with h3',
      kind: 'sideline',
      stemPlies: 2,
      summary: 'The most common way club players meet the French. It becomes an Exchange Variation.',
      moves: `
Nf3
d5 The same second move as ever.
exd5
exd5 Your c8 bishop is free.
d4
Nf6 Natural development.
Bd3
Bd6 The best diagonal.
O-O
O-O Castle.
h3 Stops ...Bg4.
h6 Stops Bg5 for the same reason.
Nc3
c6 Supports d5 firmly.
Re1
Re8 Contest the open file.
Ne5
Nbd7 Challenge the outpost at once.
Bf4
Qc7 Backs up the d6 bishop against e5.`,
      middlegame:
        'Level material and a symmetrical structure. The fight is about e5, and White\'s knight there is already under pressure from three of your pieces.',
      yourPlans: [
        'Trade on e5 when the count favours you.',
        'Reroute with ...Nf8 to e6 to hit the f4 bishop.',
        'Don\'t rush ...Ne4. For now it just loses a pawn.',
      ],
      theirPlans: [
        'Support e5 and add Qf3 for kingside pressure.',
        'Trade rooks along the e-file.',
      ],
      arrows: ['d7e5', 'd7f8'],
    },
    {
      id: 'french-nf3-e5',
      name: '2.Nf3 with e5 and c3',
      kind: 'sideline',
      stemPlies: 2,
      summary: 'White pushes e5 without d4. Take the d4 square yourself and attack e5.',
      moves: `
Nf3
d5 As always.
e5
c5 Gain space and discourage d4.
c3 Prepares d4.
d4 Prevent it by taking the square.
Bd3
Nc6 Attacks e5.
O-O
Nge7 Heads for g6 to attack e5 again.
Re1
Ng6 A second attacker on e5.
g3
Be7 Develop and prepare to castle.
h4
f6 Break up the e5 pawn.`,
      middlegame:
        'White\'s queenside is undeveloped and your d4 pawn cramps it. Once e5 is gone, you have the freer game.',
      yourPlans: [
        'Castle and use the f-file.',
        'Put a knight on e5 after the pawns are traded.',
        'Develop with ...Bd7.',
      ],
      theirPlans: [
        'Push h5 to disturb the g6 knight.',
        'Use the e4 square for a bishop or knight.',
      ],
      arrows: ['e8g8', 'c8d7'],
    },
  ],

  'queens-gambit-declined': [
    {
      id: 'qgd-colle',
      name: 'Against the Colle System',
      kind: 'sideline',
      stemPlies: 2,
      summary: 'White plays Nf3, e3 and c3 without c4. Develop actively and be ready for the e4 break.',
      moves: `
Nf3
Nf6 Develop and watch e4.
e3
e6 Solid. Your bishop goes to d6.
Bd3
c5 Take space, because White isn't pressing d5.
c3
Nc6 Pressures d4.
Nbd2 Prepares e4.
Bd6 Develop to the active square.
O-O
O-O Castle before the centre opens.
dxc5
Bxc5 Recapture.
e4 White's main idea.
Qc7 Controls e5, which stops the pawn from running on.
Qe2
h6 Stops Bg5 and Ng5.
Bc2
Bb6 Steps back from b4 and keeps the diagonal towards f2.`,
      middlegame:
        'An equal position with tension between d5 and e4. Decide when to trade on e4 or advance ...d4, and watch the push e5.',
      yourPlans: [
        'Trade on e4 when it leaves White\'s pieces awkward.',
        'Develop with ...Bd7 and bring rooks to the centre.',
        'Use ...Nh5 to jump to f4.',
      ],
      theirPlans: [
        'Push e5 to chase the f6 knight.',
        'Attack h7 with the queen and c2 bishop.',
      ],
      arrows: ['d5e4', 'c8d7', 'f6h5'],
    },
  ],

  slav: [
    {
      id: 'slav-nc3-e3',
      name: '3.Nc3 with e3',
      kind: 'sideline',
      summary: 'Half of club players choose 3.Nc3. When e3 follows, set up solidly and expand with ...b5.',
      moves: `
Nc3
Nf6 The same reply as against 3.Nf3.
e3 Protects c4 and shuts in the c1 bishop.
e6 Solid. You accept a passive c8 bishop for a while.
Nf3
Nbd7 Supports ...e5 and ...c5.
Qc2
Bd6 Active, and it supports ...e5.
Bd3
O-O Castle before you act.
O-O
dxc4 Take now that the bishop has already moved.
Bxc4
b5 Gains time on the bishop.
Be2
Bb7 The bishop finds its diagonal.
Rd1
Qc7 Backs up the d6 bishop and prepares both breaks.`,
      middlegame:
        'The Meran structure seen from Black\'s side. Your whole plan is ...c5 or ...e5, which brings the b7 bishop to life.',
      yourPlans: [
        'Break with ...c5 after ...a6, or with ...e5.',
        'Put rooks on c8 and e8.',
        'Push ...b4 to drive the c3 knight away.',
      ],
      theirPlans: [
        'Push e4 and e5 to chase your pieces.',
        'Stop ...c5 by controlling the square.',
      ],
      arrows: ['e6e5', 'a7a6', 'b5b4'],
    },
    {
      id: 'slav-nc3-bg5',
      name: '3.Nc3 with 4.Bg5',
      kind: 'sideline',
      summary: 'A common club set-up. Jump to e4 straight away and gain time on the g5 bishop.',
      moves: `
Nc3
Nf6 As usual.
Bg5
Ne4 Attacks the bishop and offers a trade.
Nxe4
dxe4 The pawn on e4 cramps White's kingside.
Qd2
Bf5 Protects e4.
e3
Nd7 Prepares ...e5.
Ne2
h6 Push the bishop.
Bh4
g5 Gain space while White is undeveloped.
Bg3
Bg7 Adds pressure on d4 and supports ...e5.
Nc3
e5 The break your pieces were preparing.`,
      middlegame:
        'You have active bishops and central play. The e4 pawn restricts White, but it needs watching. Your king can go to either side.',
      yourPlans: [
        'Trade on d4 to open the g7 bishop.',
        'Play ...Bg6 so e4 stays protected.',
        'Castle short once the centre is clear.',
      ],
      theirPlans: [
        'Attack e4 with Be2 and Qc2.',
        'Hit the kingside pawns with h4.',
      ],
      arrows: ['e5d4', 'f5g6', 'e8g8'],
    },
  ],

  'nimzo-indian': [
    {
      id: 'nimzo-bd2',
      name: '4.Bd2',
      kind: 'sideline',
      summary: 'A common way to avoid doubled pawns. It is harmless, so develop smoothly and take the centre.',
      moves: `
Bd2 Unpins but puts no pressure on you.
O-O Castle and keep all options.
Nf3
b6 Control e4 with the other bishop.
e3
Bb7 In place on the long diagonal.
Bd3
d5 Take the centre.
cxd5
exd5 Keep a pawn on d5 and open the e-file.
O-O
Nbd7 Supports ...c5 and ...Ne4.
Rc1
a6 Stops Nb5 and prepares ...c5.
Ne5
Nxe5`,
      middlegame:
        'Equal, with straightforward play. After White recaptures with dxe5, your knight can go to d7 or e4 and the e5 pawn becomes a target.',
      yourPlans: [
        'Meet dxe5 with ...Nd7 or ...Ne4.',
        'Advance ...c5 and ...d4.',
        'Bring a rook to e8 to attack the e5 pawn.',
      ],
      theirPlans: [
        'Support e5 with f4 and play on the kingside.',
        'Use the c-file against c7.',
      ],
      arrows: ['f6d7', 'f8e8', 'c7c5'],
    },
  ],
}
