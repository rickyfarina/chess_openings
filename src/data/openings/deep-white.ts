import type { LineSource } from '../types'

/** Sidelines for the White openings, by opening id. They follow the core lines. */
export const deepWhite: Record<string, LineSource[]> = {
  italian: [
    {
      id: 'italian-evans-be7',
      name: 'Evans Gambit, 5...Be7',
      kind: 'sideline',
      summary: 'You give the b-pawn to win time for the centre. Black returns it for a solid position.',
      moves: `
Bc5
b4 Offers a pawn to drag the bishop off course.
Bxb4
c3 Gains time on the bishop and prepares d4.
Be7 The most solid retreat.
d4 The centre arrives with tempo. That is what the pawn bought.
Na5 Hits your bishop and prepares to hand the pawn back.
Be2 Keep the bishop. Trading it would kill your initiative.
exd4
Qxd4 Hits g7 as well as controlling the centre.
Nf6
e5 Push the knight before Black can castle.
Nc6
Qh4 Stays active, and the attacked f6 knight has to move.
Nd5
Qg3 Pressures g7 and supports e5.
g6
O-O Your king is safe while Black's is still in the middle.`,
      middlegame:
        'You are a pawn down with more space and a lead in development. The move ...g6 has left holes on f6 and h6, and Black can\'t castle easily.',
      yourPlans: [
        'Play Bh6 to stop Black from castling short.',
        'Bring a rook to d1 against the d5 knight.',
        'Play c4 to push that knight away.',
      ],
      theirPlans: [
        'Break with ...d6 to trade your e5 pawn.',
        'Return the pawn if it buys safe castling.',
      ],
      arrows: ['c1h6', 'f1d1', 'c3c4'],
      moment: {
        at: '6...Na5',
        san: 'd6',
        then: ['dxe5', 'Nxe5', 'Nxe5', 'dxe5', 'Qh5'],
        kind: 'punish',
        why: 'Protecting e5 the natural way fails to Qh5, which hits f7 and e5 at the same time.',
      },
    },
    {
      id: 'italian-evans-ba5',
      name: 'Evans Gambit, 5...Ba5',
      kind: 'sideline',
      summary: 'Black holds on to the material. You build threats against f7 faster than Black can develop.',
      moves: `
Bc5
b4 Offers a pawn for time.
Bxb4
c3 Hits the bishop and prepares d4.
Ba5 The most ambitious retreat. It pins the c-pawn once the d-pawn moves.
d4 Open the centre while Black is undeveloped.
exd4
Qb3 Goes straight for f7.
Qf6 Defends f7 and holds d4.
O-O Unpins the c-pawn and brings the rook closer.
Bb6
e5 Gains time on the queen.
Qg6
cxd4 Rebuilds the centre.
Nxd4
Nxd4 Trade before Black consolidates.
Bxd4
Nc3 Develops with an eye on b5 and d5. The rook on a1 is indirectly protected.`,
      middlegame:
        'You are two pawns down but far ahead in development, with open lines everywhere. The black king is still on e8 and has trouble leaving. Speed is everything here.',
      yourPlans: [
        'Jump in with Nb5 or Nd5, hitting c7 and the d4 bishop.',
        'Play Ba3 to stop Black from castling short.',
        'Bring rooks to d1 and e1 before trading anything else.',
      ],
      theirPlans: [
        'Take on c3 to remove your best attacker.',
        'Castle at almost any cost, giving pawns back if needed.',
      ],
      arrows: ['c3b5', 'c3d5', 'c1a3'],
    },
    {
      id: 'italian-traxler',
      name: 'Traxler Counterattack',
      kind: 'sideline',
      summary: 'You attack f7 and Black ignores it. Take with the bishop and keep your head.',
      moves: `
Nf6
Ng5 Attacks f7 twice.
Bc5 Ignores the threat and aims at f2 instead.
Bxf7+ The safest way to take. Nxf7 allows a dangerous bishop sacrifice on f2.
Ke7
Bd5 The bishop retreats to a strong post, and Black has lost castling.
Rf8
Nf3 Come back. The knight has done its job and f2 needs cover.
d6
d3 Solid, and it opens the c1 bishop.
Bg4
Bxc6 Damages the pawns and removes a piece that was heading for d4.
bxc6
Be3 Challenges the bishop that gives Black all the play.
Bb6
Nbd2 Breaks the effect of the pin by adding protection to f3.`,
      middlegame:
        'You are a healthy pawn up, and Black\'s king is stuck in the centre. Black\'s activity on the f-file is the only compensation. Once it fades, you are clearly better.',
      yourPlans: [
        'Play h3 to question the g4 bishop.',
        'Castle once the f-file pressure is under control.',
        'Trade dark-squared bishops, then use the weak c-pawns.',
      ],
      theirPlans: [
        'Use the half-open f-file and the pin on f3.',
        'Walk the king to safety with ...Kf7-g8.',
      ],
      arrows: ['h2h3', 'e3b6'],
    },
    {
      id: 'italian-hungarian',
      name: 'Hungarian Defence, 3...Be7',
      kind: 'sideline',
      summary: 'Black avoids all tactics by playing passively. Take the centre and enjoy the space.',
      moves: `
Be7 Cautious. It rules out Ng5 but gives up any claim to the initiative.
d4 No reason to wait. Black isn't pressing on anything.
d6
O-O Castle first and keep the tension.
Nf6
Nc3 Defends e4 and develops.
O-O
h3 Prevents ...Bg4, which would pressure d4.
exd4
Nxd4 Recapture and keep a clear space advantage.
Nxd4
Qxd4 The queen is safe here because Black's knight has been traded.
c6
a4 Stops ...b5, Black's only quick source of play.
Be6
Bxe6 Trade, because it leaves Black with a weak e-pawn.
fxe6`,
      middlegame:
        'You have more space and an easy game. Black is solid but passive, and the pawns on d6 and e6 need care. No need to rush: improve your pieces and prepare e5.',
      yourPlans: [
        'Put rooks on d1 and e1.',
        'Prepare e5 to open the game against d6 and e6.',
        'Develop the c1 bishop to e3 or f4.',
      ],
      theirPlans: [
        'Free the position with ...d5.',
        'Use the f-file for the rook.',
      ],
      arrows: ['f1d1', 'e4e5'],
    },
  ],

  'ruy-lopez': [
    {
      id: 'ruy-anti-marshall',
      name: 'Anti-Marshall, 8.a4',
      kind: 'sideline',
      summary: 'When Black castles early to play the Marshall Attack, take the game somewhere calmer.',
      moves: `
a6
Ba4 Keeps the pressure.
Nf6
O-O Castle and leave e4 as bait.
Be7
Re1 Protects e4, so e5 is now a target.
b5
Bb3 Back to a good diagonal.
O-O The warning sign. After 8.c3 d5 you would face the Marshall gambit.
a4 Sidesteps it and starts play against b5.
Bb7
d3 Solid. There is no need for c3 yet, so ...d5 has no target.
d6
Nbd2 Heads for f1 and then e3.
Na5
Ba2 Keep the bishop on its diagonal.
c5
Nf1 The usual route.
b4
Ne3 A perfect square, looking at both d5 and f5.`,
      middlegame:
        'A slow Ruy Lopez without the main-line theory. Your knight on e3 and the bishop on a2 control d5, so Black can\'t break there easily.',
      yourPlans: [
        'Put a knight on f5 or d5.',
        'Use the c4 square, for example with Nc4.',
        'Later play c3 to open queenside lines.',
      ],
      theirPlans: [
        'Bring the a5 knight back through c6 to d4.',
        'Expand with ...c4 at a good moment.',
      ],
      arrows: ['e3f5', 'e3d5'],
    },
    {
      id: 'ruy-schliemann',
      name: 'Schliemann, 3...f5',
      kind: 'sideline',
      summary: 'Black hits back immediately. Stay calm with d3 and win the e5 pawn.',
      moves: `
f5 Aggressive, and it loosens Black's own king.
d3 Supports e4 and prepares to open the position.
fxe4
dxe4 Now the d-file is open and e5 is weak.
Nf6
O-O Leaves e4 hanging on purpose, as the e-file would favour you.
Bc5
Bxc6 Removes the defender of e5.
bxc6
Nxe5 Wins the pawn.
O-O
Bg5 Pins the knight and relieves the pressure on e4.
Qe8
Bxf6 Trades off an attacker while your knight is under fire.
Rxf6
Nd3 Hits the bishop and keeps the extra pawn.
Bb6
Nd2 Develops and protects e4.`,
      middlegame:
        'You have an extra pawn and the better structure. Black has two bishops and pressure on the f-file. Defend for a few moves and the material will count.',
      yourPlans: [
        'Bring the d2 knight to f3 to cover the king.',
        'Advance with e5 when it gains time on the rook.',
        'Trade the dark-squared bishop or limit it with c3 and Kh1.',
      ],
      theirPlans: [
        'Play ...d5 to open lines for the bishops.',
        'Bring the queen and rook against f2 and h2.',
      ],
      arrows: ['d2f3', 'e4e5'],
    },
    {
      id: 'ruy-steinitz-deferred',
      name: 'Steinitz Deferred, 4...d6',
      kind: 'sideline',
      summary: 'Black defends e5 with the pawn. Solid and a bit passive. You build the full centre.',
      moves: `
a6
Ba4 Keeps the option of taking on c6.
d6 Supports e5, at the cost of blocking the f8 bishop.
c3 First this, so the bishop has c2 and d4 is well supported.
Bd7
d4 Take the centre.
Nf6
O-O e4 is indirectly protected by the open e-file.
Be7
Re1 Makes the protection real.
O-O
Nbd2 Starts the standard tour.
Re8
Nf1 On the way to g3.
h6
Ng3 Looks at f5 and protects e4.
Bf8
Bc2 Supports e4 again and keeps the bishop for the attack.`,
      middlegame:
        'You have the ideal Ruy Lopez set-up with more space. Black has no weaknesses but little counterplay. Keep the d4-e5 tension as long as you can.',
      yourPlans: [
        'Play h3 and Be3 to complete development.',
        'Jump to f5 when it can\'t be easily traded.',
        'Push d5 when it gains time on the c6 knight.',
      ],
      theirPlans: [
        'Regroup with ...g6 and ...Bg7.',
        'Expand with ...b5 and ...a5.',
      ],
      arrows: ['g3f5', 'c1e3', 'h2h3'],
      moment: {
        at: '5.c3',
        san: 'd4',
        then: ['b5', 'Bb3', 'Nxd4', 'Nxd4', 'exd4', 'Qxd4', 'c5', 'Qd5', 'Be6', 'Qc6+', 'Bd7', 'Qd5', 'c4'],
        kind: 'avoid',
        why: 'The Noah\'s Ark Trap again, in the move order where it appears most often. If you play d4 before c3 and recapture with the queen, your bishop gets trapped on b3.',
      },
    },
  ],

  scotch: [
    {
      id: 'scotch-bb4',
      name: '4...Bb4+',
      kind: 'sideline',
      summary: 'Black provokes c3 before retreating, so your knight loses that square. The rest is natural.',
      moves: `
Bb4+
c3 Blocks with tempo and supports d4.
Bc5
Be3 Protects the knight and offers a trade.
Bb6
Bc4 Develops towards f7. The e4 pawn is safe enough for now.
Nf6
O-O Castle and let the rook support e4.
O-O
Nd2 The knight can't use c3, so it goes here to cover e4.
d5 Black's freeing break.
exd5 Take, and play against what remains.
Nxd5
Nxc6 Damages Black's queenside before the pieces settle.
bxc6
Bxb6 Trades Black's active bishop.
axb6`,
      middlegame:
        'Level material and an open position. Black has weak queenside pawns on b6 and c6, and you have a sound structure. Play against those pawns.',
      yourPlans: [
        'Bring the knight to f3 or e4.',
        'Take the e-file with your rook.',
        'Trade minor pieces, because the endgame favours your structure.',
      ],
      theirPlans: [
        'Use the open a-file and the active d5 knight.',
        'Develop the c8 bishop to a6 or b7.',
      ],
      arrows: ['d2f3', 'f1e1'],
    },
    {
      id: 'scotch-nxd4',
      name: '4...Nxd4',
      kind: 'sideline',
      summary: 'The most common club reply. It gives your queen a great square, so take the space and castle long.',
      moves: `
Nxd4 Natural but obliging. It brings your queen into the game.
Qxd4 The queen can't be chased by a knight on c6 any more.
d6
Nc3 Supports e4 and prepares to castle long.
Nf6
Bf4 Looks at d6 and clears the back rank.
Be7
O-O-O Puts the rook on the half-open d-file, facing d6.
O-O
f3 Supports e4 and prepares g4.
Be6
Kb1 Protects a2 before you attack.
a6
g4 Start the pawn storm.`,
      middlegame:
        'Opposite-side castling with an extra tempo or two for you. You have more space and a clear attack, while Black has no quick way to open lines at your king.',
      yourPlans: [
        'Push g5 and h4 to open the kingside.',
        'Keep an eye on d6. It is often short of defenders.',
        'Meet ...c5 by moving the queen and using the d5 square.',
      ],
      theirPlans: [
        'Expand with ...b5 and ...c5 against your king.',
        'Break in the centre with ...d5.',
      ],
      arrows: ['g4g5', 'h2h4', 'c3d5'],
      moment: {
        at: '10...a6',
        san: 'c6',
        then: ['Bxd6', 'Bxd6', 'Qxd6'],
        kind: 'punish',
        why: 'The move ...c6 looks useful but takes away nothing and leaves d6 short of protection. You win a clean pawn.',
      },
    },
  ],

  'queens-gambit': [
    {
      id: 'qg-tarrasch',
      name: 'Tarrasch Defence',
      kind: 'sideline',
      summary: 'Black accepts an isolated pawn for activity. Fianchetto and attack it.',
      moves: `
e6
Nc3 Adds pressure on d5.
c5 Challenges the centre at once.
cxd5 Creates the structure you want to play against.
exd5
Nf3 Controls d4 and e5.
Nc6
g3 The bishop belongs on g2, facing d5.
Nf6
Bg2 Pressures d5 directly.
Be7
O-O Complete the kingside.
O-O
Bg5 Attacks a defender of d5.
cxd4
Nxd4 The ideal blockading square in front of the isolated pawn.
h6
Be3 Supports the blockade.
Re8
Rc1 Takes the open file.`,
      middlegame:
        'A model isolated-pawn position. Your knight holds d4 and the g2 bishop aims at d5. Black has active pieces, so keep control before you try to win the pawn.',
      yourPlans: [
        'Trade on c6 at a good moment, then play against the c6 and d5 pawns.',
        'After trading on c6, use the c5 square for a bishop or knight.',
        'Add pressure on d5 with Qb3 and a rook on d1.',
      ],
      theirPlans: [
        'Use the e-file and the e4 square.',
        'Attack with ...Bg4 and ...Qd7, aiming at h3.',
      ],
      arrows: ['d4c6', 'd1b3'],
    },
    {
      id: 'qg-albin',
      name: 'Albin Countergambit',
      kind: 'sideline',
      summary: 'Black gambits a pawn for a cramping d4 pawn. Avoid the famous trap, fianchetto and stay better.',
      moves: `
e5 A sharp surprise weapon, popular at club level.
dxe5 Accept.
d4 This pawn is Black's whole idea.
Nf3 Attacks d4 and develops. The e-pawn should not move yet.
Nc6
g3 The bishop on g2 takes the sting out of Black's queenside castling.
Nge7
Bg2 Rakes the long diagonal.
Ng6
O-O Castle, and let the e5 pawn go if needed.
Ngxe5
Nxe5 Trade a pair of knights and simplify.
Nxe5
b3 Protects c4 and opens a diagonal for the bishop.
Bc5
Bb2 Targets the d4 pawn.
O-O
Nd2 Heads for f3 or e4.`,
      middlegame:
        'Material is level again and the d4 pawn is now a target rather than a strength. You have two excellent bishops.',
      yourPlans: [
        'Bring the knight to e4 to hit the c5 bishop, or to f3 to hit e5 and d4.',
        'Undermine d4 with e3.',
        'Expand with a3 and b4.',
      ],
      theirPlans: [
        'Support d4 with ...c5 after moving the bishop.',
        'Use the d3 square if you play e3 carelessly.',
      ],
      arrows: ['d2e4', 'd2f3', 'e2e3'],
      moment: {
        at: '4.Nf3',
        san: 'e3',
        then: ['Bb4+', 'Bd2', 'dxe3', 'Bxb4', 'exf2+', 'Ke2', 'fxg1=N+'],
        kind: 'avoid',
        why: 'The Lasker Trap. Attacking d4 with the e-pawn runs into a pawn that promotes to a knight with check on g1. It is one of the few openings where underpromotion wins.',
      },
    },
    {
      id: 'qg-semi-slav',
      name: 'Semi-Slav, Meran',
      kind: 'sideline',
      summary: 'Black builds a compact set-up, takes on c4 and expands. You answer with e4 and d5.',
      moves: `
c6
Nf3 Flexible, and it controls e5.
Nf6
Nc3 Adds pressure on d5.
e6 The Semi-Slav. Very solid and full of hidden energy.
e3 Protects c4 and avoids the wild lines after Bg5.
Nbd7
Bd3 Prepares to castle and supports e4.
dxc4 Waits until your bishop has moved once.
Bxc4 Regain the pawn.
b5
Bd3 Back to the diagonal towards h7.
Bb7
O-O King safety before the centre opens.
a6
e4 Take the centre before ...c5 arrives.
c5
d5 The critical move. It opens lines while Black is uncastled.`,
      middlegame:
        'Sharp and balanced. You have a lead in development, and Black has queenside pawns and long-term chances. Open lines quickly.',
      yourPlans: [
        'Take on e6 to expose the king and the e-file.',
        'Keep the bishop with Bc2 after ...c4.',
        'Use the e5 push if Black delays castling.',
      ],
      theirPlans: [
        'Push ...c4 and use c5 for a knight.',
        'Close the centre with ...e5.',
      ],
      arrows: ['d5e6', 'e4e5'],
    },
  ],

  london: [
    {
      id: 'london-bf5',
      name: 'Mirror set-up, 2...Bf5',
      kind: 'sideline',
      summary: 'Black copies your bishop. Break the symmetry with c4 and hit b7.',
      moves: `
d5
Bf4 The London bishop.
Bf5 Copies you, which leaves b7 without its defender.
e3 Supports d4 and opens the f1 bishop.
e6
c4 Leave the usual London structure. The point is to reach b7.
Nf6
Nc3 Adds pressure on d5.
c6
Qb3 Hits b7, the drawback of ...Bf5.
Qb6
c5 Gains space with tempo.
Qxb3
axb3 The a-file opens for your rook.
Nbd7
b4 Supports c5 and prepares b5.
a6
h3 Gives your bishop h2 and prepares g4.`,
      middlegame:
        'Queens are off, but you have lasting pressure. The a-file and the b5 break give you a clear plan, and Black can only wait.',
      yourPlans: [
        'Play b5 when the a6 pawn is pinned to the rook on a8.',
        'Develop with Nf3 and Be2, then double on the a-file.',
        'Gain space with g4 to trouble the f5 bishop.',
      ],
      theirPlans: [
        'Break with ...e5 to challenge your centre.',
        'Trade dark-squared bishops with ...Be7 and ...Nh5.',
      ],
      arrows: ['b4b5', 'g1f3', 'g2g4'],
      moment: {
        at: '6...Qb6',
        san: 'dxc4',
        then: ['Qxb7'],
        kind: 'punish',
        why: 'Black takes a pawn and forgets b7. Your queen takes it and hits the a8 rook. She can get out again safely.',
      },
    },
    {
      id: 'london-queens-indian',
      name: 'Against ...e6 and ...b6',
      kind: 'sideline',
      summary: 'Black controls e4 from a distance. Set up calmly, then prepare e4.',
      moves: `
Nf6
Bf4 The usual development.
e6
e3 Supports d4.
b6 Heads for b7, where the bishop watches e4.
Nf3 Controls e5.
Bb7
Bd3 Fights for e4 and looks at h7.
Be7
h3 Keep the f4 bishop. ...Nh5 can now be met by Bh2.
O-O
O-O The king is safe here, since the centre is stable.
c5
c3 Solid support for d4.
d6
Nbd2 Covers e4.
Nbd7
Qe2 The last piece needed for e4.
a6
a4 Holds back ...b5 before you turn to the centre.`,
      middlegame:
        'Quiet and flexible. You have the easier plan because e4 gains space, and Black has to decide how to meet it.',
      yourPlans: [
        'Push e4 and then e5 to disturb the f6 knight.',
        'Play Bh2 when needed to stay on the diagonal.',
        'Use a5 to loosen the queenside.',
      ],
      theirPlans: [
        'Open the c-file with ...cxd4 and put a rook there.',
        'Prepare ...e5.',
      ],
      arrows: ['e3e4', 'f4h2'],
    },
  ],

  catalan: [
    {
      id: 'catalan-bb4',
      name: '3...Bb4+',
      kind: 'sideline',
      stemPlies: 5,
      summary: 'Black checks to misplace your bishop on d2, then retreats. You keep the usual pressure.',
      moves: `
Bb4+
Bd2 Block with the bishop and keep the structure flexible.
Be7 The point: your bishop is less useful on d2 than on c1.
Bg2 Continue as planned.
d5
Nf3 Develop.
O-O
O-O Castle before deciding in the centre.
c6
Qc2 Protects c4 and supports e4.
Nbd7
Rd1 Useful against ...c5 and ...dxc4.
b6
Bf4 The bishop finds a better square after all.
Bb7
Ne5 Takes the outpost and uncovers the g2 bishop.`,
      middlegame:
        'A Closed Catalan with both sides fully set up. Black is solid with a passive b7 bishop. You are slightly more active.',
      yourPlans: [
        'Develop with Nc3 or Nd2 and then play e4.',
        'Trade on d5 when it opens the c-file for you.',
        'Keep the e5 knight supported.',
      ],
      theirPlans: [
        'Free the game with ...c5.',
        'Trade the e5 knight.',
      ],
      arrows: ['b1c3', 'e2e4'],
    },
    {
      id: 'catalan-benoni',
      name: 'Benoni reply, 3...c5',
      kind: 'sideline',
      stemPlies: 5,
      summary: 'Black refuses the Catalan and invites a Benoni. You get a solid version with g3 already played.',
      moves: `
c5
d5 Take the space.
exd5
cxd5 Creates your central majority.
d6
Nc3 Supports d5 and e4.
g6
Bg2 Protects d5 and your king.
Bg7
Nf3 Heads for d2 and c4 later.
O-O
O-O Safe and ready.
Re8
Bf4 Attacks d6 straight away.
a6
a4 Prevents ...b5. This is almost always necessary in the Benoni.`,
      middlegame:
        'You have more space and a central majority, and Black has the half-open e-file and queenside pawns. Your king is safer than in most Benonis.',
      yourPlans: [
        'Bring the knight to c4 through d2, hitting d6.',
        'Prepare b4 with Rb1 to break down c5.',
        'Later push e4 and e5.',
      ],
      theirPlans: [
        'Prepare ...b5 with ...Nbd7 and ...Rb8.',
        'Use e4 for a knight.',
      ],
      arrows: ['f3d2', 'a1b1'],
    },
  ],

  english: [
    {
      id: 'english-reti',
      name: 'Against ...e6 and ...d5',
      kind: 'sideline',
      summary: 'Black sets up classically. You use a double fianchetto and choose your moment for d4.',
      moves: `
e6
Nf3 More flexible than Nc3 here, because it holds back ...d4.
d5
g3 Prepares pressure on d5.
Nf6
Bg2 The key bishop.
Be7
O-O Castle and keep the centre undecided.
O-O
b3 Protects c4 and prepares the second fianchetto.
c5
Bb2 Both bishops now face the centre.
Nc6
e3 Prepares d4 with a pawn recapture.
b6
Nc3 Raises the pressure on d5.
Bb7
cxd5 Trade before Black can support d5 with everything.
Nxd5
Nxd5 Draw the queen forward.
Qxd5
d4 Open the centre. The queen on d5 faces your g2 bishop.`,
      middlegame:
        'The centre is opening and your bishops are on the best diagonals. Black\'s queen will need another move. You have a small, pleasant edge.',
      yourPlans: [
        'Use a discovered attack on the queen with Ne5.',
        'Take on c5 and use the open d- and c-files.',
        'Bring the queen to e2 and rooks to c1 and d1.',
      ],
      theirPlans: [
        'Trade pieces along the d-file.',
        'Trade the light-squared bishops.',
      ],
      arrows: ['f3e5', 'd4c5'],
    },
    {
      id: 'english-botvinnik',
      name: 'Botvinnik set-up',
      kind: 'sideline',
      summary: 'Against a King\'s Indian, build c4-d3-e4 and expand on the queenside.',
      moves: `
Nf6
Nc3 Controls d5 and e4.
g6
g3 Prepares the fianchetto.
Bg7
Bg2 Strengthens d5.
O-O
e4 The Botvinnik structure. It clamps down on d5.
d6
Nge2 Goes here to keep the f-pawn free.
e5
O-O Castle before starting on either wing.
Nc6
d3 Completes the light-square chain.
Nd4
h3 Stops ...Bg4 and prepares Be3.
c5
Rb1 Prepares b4.
Rb8
b4 The thematic break, before Black can stop it.`,
      middlegame:
        'You control d5 and Black controls d4. You are first on the queenside, and you also have f4 in reserve.',
      yourPlans: [
        'Open the b-file with bxc5.',
        'Put a knight on d5.',
        'Play f4 when the queenside is under control.',
      ],
      theirPlans: [
        'Break with ...b5 or ...f5.',
        'Keep the d4 knight, which holds the position together.',
      ],
      arrows: ['b4c5', 'c3d5', 'f2f4'],
    },
  ],
}
