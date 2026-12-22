import type { OpeningSource } from '../types'

export const italian: OpeningSource = {
  id: 'italian',
  name: 'Italian Game',
  side: 'white',
  eco: 'C50-C59',
  tagline: 'Aim at f7, then choose between slow pressure and open play.',
  overview:
    'The bishop goes to c4, where it eyes f7, the square only the king defends. Modern practice prefers the slow build-up with c3 and d3, but the sharper lines are still essential because Black can steer into them.',
  ideas: [
    'c3 prepares d4. Playing it early, late, or only as a threat is the main strategic choice.',
    'The knight tour Nbd2-f1-g3 heads for f5 without blocking the c1 bishop for long.',
    'When Black castles kingside, h3 stops ...Bg4 and keeps your f3 knight free.',
  ],
  structure:
    'In the quiet lines both sides have pawns on e4/d3 and e5/d6. Nothing is fixed yet, so the player who times the d-pawn break better (d4 for you, ...d5 for Black) usually gets the easier game.',
  stem: `
e4 Takes central space and opens lines for the bishop and queen.
e5
Nf3 Attacks e5 at once, so Black has to respond to something.
Nc6
Bc4 Puts the bishop on its most active diagonal, facing f7.`,
  lines: [
    {
      id: 'italian-pianissimo',
      name: 'Giuoco Pianissimo',
      kind: 'main',
      summary: 'The modern main line. Slow on the surface, with a real fight over who gets to break in the centre.',
      moves: `
Bc5
c3 Prepares d4 and gives the bishop a retreat square on c2.
Nf6 Hits e4 and makes you decide how to handle the centre.
d3 Holds e4 and keeps the tension. The d4 break stays available for later.
d6
O-O King safety first. There is nothing to rush in this structure.
a6 Makes room on a7 so the bishop can't be traded or chased.
a4 Gains queenside space and stops ...b5 from hitting your bishop.
Ba7
Re1 Overprotects e4 and vacates f1 for the knight.
O-O
h3 Rules out ...Bg4 and ...Ng4. Now the pin that annoys White in many lines never happens.
h6 Black takes the same precaution against Bg5.
Nbd2 Heads for f1 and then g3, where it looks at f5.
Re8
Nf1 Continues the tour. The c1 bishop is also free to move now.
Be6 Offers to trade your best minor piece.
Bxe6 Accept. Retreating would hand Black the diagonal for nothing.
Rxe6
Be3 Challenges the strong a7 bishop, Black's most active piece.`,
      middlegame:
        'The light-squared bishops are gone and the centre is still closed. You have slightly easier play because your knight has a clear route to f5, while Black is looking for the moment to free the game with ...d5.',
      yourPlans: [
        'Bring the knight to g3 and then f5, where it bothers g7 and d6.',
        'Trade on a7, then play d4 once your pieces support e4.',
        'If Black drifts, expand with b4 and use your queenside space.',
      ],
      theirPlans: [
        'Break with ...d5, which equalises if it comes at a good moment.',
        'Reroute ...Ne7-g6 to cover f5 and look at f4.',
      ],
      arrows: ['f1g3', 'd3d4'],
      moment: {
        at: '8...O-O',
        san: 'Ng4',
        then: ['Re2', 'Nxf2', 'Rxf2', 'Bxf2+', 'Kxf2'],
        kind: 'punish',
        why: 'Black jumps at f2 before castling. Calmly defend with Re2. If Black cashes in, two active minor pieces are worth more than a rook and pawns at this stage.',
      },
    },
    {
      id: 'italian-two-knights',
      name: 'Two Knights, 4.Ng5',
      kind: 'main',
      summary: 'You go straight for f7. Black gives up a pawn for fast development, so know what comes next.',
      moves: `
Nf6 Counterattacks e4 and invites the coming complications.
Ng5 Two pieces now attack f7 and Black has no comfortable way to defend it.
d5 The only good reply. It blocks the bishop's diagonal.
exd5 Take, and win a pawn. The c6 knight is now attacked.
Na5 Hits the bishop instead of recapturing.
Bb5+ Keeps the initiative. Black must spend another move on the check.
c6
dxc6 Keeps the extra pawn and opens lines before Black is organised.
bxc6
Be2 Retreats to a safe square and leaves f3 available for the knight.
h6
Nf3 The only good retreat. The knight stays close to the centre.
e4 Gains time against the knight again. This is Black's compensation for the pawn.
Ne5 The knight sits actively in the centre rather than going home.
Bd6
d4 Supports the knight and starts to catch up in development.
exd3 En passant. Otherwise your centre is simply strong.
Nxd3 The knight now blocks the d-file and covers c5, e5 and f4.
Qc7 Lines up on h2 and slows your castling.
b3 Gives the bishop the long diagonal and restricts the a5 knight.
O-O
Bb2 Aims at g7 and finishes the awkward part of your development.`,
      middlegame:
        'You are a pawn up with a sound structure. Black has quicker development, open files and pressure on your kingside. Neutralise the activity first and the extra pawn will matter later.',
      yourPlans: [
        'Castle soon, meeting threats on h2 with h3 or g3 as needed.',
        'Develop the b1 knight to d2 or c3 and fight for c5, the square in front of the weak c6 pawn.',
        'Trade pieces. Each exchange reduces Black\'s compensation.',
      ],
      theirPlans: [
        'Use the open b- and e-files with ...Re8 and ...Bf5.',
        'Bring the a5 knight back into play through b7.',
        'Attack h2 with the queen and d6 bishop.',
      ],
      arrows: ['b1c3', 'b2g7'],
      moment: {
        at: '5...Na5',
        san: 'Nxd5',
        then: ['Nxf7', 'Kxf7', 'Qf3+', 'Ke6', 'Nc3'],
        kind: 'punish',
        why: 'The natural recapture allows the Fried Liver Attack. You give a knight to drag the king to e6, where it has to hold d5 while your pieces pour in.',
      },
    },
    {
      id: 'italian-centre',
      name: 'Giuoco Piano, 5.d4',
      kind: 'sideline',
      summary: 'Open the centre immediately. You accept an isolated pawn in return for active pieces.',
      moves: `
Bc5
c3 Prepares to build a full pawn centre.
Nf6
d4 Strikes at once instead of the slower 5.d3.
exd4
cxd4 The ideal centre, if you can keep it.
Bb4+ The key resource. Without this check you would simply be better.
Bd2 Blocks the check and offers a trade that speeds up development.
Bxd2+
Nbxd2 Develops while recapturing, and defends e4.
d5 Breaks up the centre before it can advance.
exd5 Opens the e-file and leaves Black with a knight to defend on d5.
Nxd5
Qb3 Puts pressure on the d5 knight and on b7.
Nce7 Holds d5 firmly.
O-O Castle before the e-file opens up against your own king.
O-O
Rfe1 Takes the open file and points at the e7 knight.
c6 Cements the blockade on d5.`,
      middlegame:
        'A classic isolated queen\'s pawn position. The d4 pawn gives you space and the e5 square, but it needs looking after if pieces come off. You want activity; Black wants exchanges.',
      yourPlans: [
        'Plant a knight on e5, or bring the d2 knight to e4 and look at c5 and d6.',
        'Use the e-file for your rooks and keep pieces on the board.',
        'Play a4-a5 to gain space on the queenside.',
      ],
      theirPlans: [
        'Keep a knight on d5 so the d4 pawn can never advance.',
        'Trade minor pieces and turn the pawn into an endgame weakness.',
      ],
      arrows: ['d2e4', 'f3e5', 'a2a4'],
      moment: {
        at: '6...Bb4+',
        san: 'Bb6',
        then: ['d5', 'Ne7', 'e5'],
        kind: 'punish',
        why: 'Without the check, Black has no time. Your pawns roll forward and push both knights around.',
      },
    },
  ],
}

export const ruyLopez: OpeningSource = {
  id: 'ruy-lopez',
  name: 'Ruy Lopez',
  side: 'white',
  eco: 'C60-C99',
  tagline: 'Pressure the defender of e5 and play for a long squeeze.',
  overview:
    'Instead of aiming at f7, the bishop leans on the c6 knight that defends e5. You rarely win a pawn directly. What you get is lasting pressure, and Black has to choose early which kind of position to defend.',
  ideas: [
    'c3 and d4 build a centre that Black has to keep reacting to.',
    'The bishop often lands on c2 (or b3), out of the way but aimed at the kingside.',
    'Keeping the tension between d4 and e5 usually costs Black more than it costs you.',
  ],
  structure:
    'In the closed lines your pawns on d4 and e4 face Black\'s on d6 and e5. You can close the centre with d5 and play on the wings, or keep it fluid and build pressure.',
  stem: `
e4 Takes central space and opens lines.
e5
Nf3 Attacks e5.
Nc6
Bb5 Pressures the knight that defends e5. The threat isn't immediate, but it never fully goes away.`,
  lines: [
    {
      id: 'ruy-chigorin',
      name: 'Closed, Chigorin',
      kind: 'main',
      summary: 'The classic closed Ruy Lopez: complete your set-up, then manoeuvre.',
      moves: `
a6 Asks the bishop to commit.
Ba4 Keeps the pressure. Taking on c6 is a different opening altogether.
Nf6
O-O You can leave e4 hanging because the open e-file would favour you.
Be7
Re1 Now e4 is really defended, so taking on c6 and e5 becomes a genuine threat.
b5
Bb3 The bishop has a good new diagonal towards f7.
d6
c3 Prepares d4 and gives the bishop a home on c2.
O-O
h3 Prevents ...Bg4, which would pressure d4 through the f3 knight.
Na5 Hits the bishop and clears the way for ...c5.
Bc2 Keep this bishop. It becomes a kingside attacker later.
c5
d4 The point of your whole set-up.
Qc7 Defends e5.
Nbd2 Starts the well-known route to f1 and then g3 or e3.
cxd4
cxd4 Recapture with the pawn to keep the strong centre.
Nc6 Attacks d4 again.
Nb3 Defends d4. This knight also keeps an eye on a5 and c5.`,
      middlegame:
        'You have more central space and Black has the open c-file. Your main decision is when to push d5, which gains space but releases the pressure on e5.',
      yourPlans: [
        'Develop with Be3 and Rc1 to contest the c-file.',
        'Push d5 when it gains time on the c6 knight, then play on both wings.',
        'Bring pieces towards the kingside, where the c2 bishop is waiting for the centre to open.',
      ],
      theirPlans: [
        'Push ...a5-a4 to chase your b3 knight.',
        'Use the c-file, often with ...Bd7 and ...Rfc8.',
      ],
      arrows: ['c1e3', 'd4d5'],
      moment: {
        at: '8.c3',
        san: 'd4',
        then: ['Nxd4', 'Nxd4', 'exd4', 'Qxd4', 'c5', 'Qd5', 'Be6', 'Qc6+', 'Bd7', 'Qd5', 'c4'],
        kind: 'avoid',
        why: 'The Noah\'s Ark Trap. Pushing d4 before c3 tempts you to recapture with the queen, and then the c-pawn traps your bishop on b3. This is why c3 comes first.',
      },
    },
    {
      id: 'ruy-berlin',
      name: 'Berlin Defence, 4.d3',
      kind: 'main',
      summary: 'Avoid the famous Berlin endgame and keep a full board to play with.',
      moves: `
Nf6 The Berlin. Black attacks e4 straight away.
d3 Sidesteps 4.O-O Nxe4, which leads to an early queenless middlegame.
Bc5
c3 Prepares d4 with gain of time against the bishop.
O-O
O-O Castle first. The d4 push works better with the king safe.
d6
h3 Stops the pin before you commit to d4.
Ne7 Heads for g6. It also leaves your b5 bishop with nothing to pressure.
d4 Now that the knight has left c6, take the centre.
Bb6
Bd3 The bishop's work on b5 is finished. On d3 it supports e4.
Ng6
Nbd2 Another defender for e4, ready to go to c4 or f1.
Re8
Re1 Completes the support of e4 and frees f1.`,
      middlegame:
        'You own the larger centre and Black has a compact, sound position. Black\'s pressure on e5 and d4 is what stops you from expanding freely, so move pieces to better squares before you push anything.',
      yourPlans: [
        'Use Nc4 to challenge the b6 bishop, or Nf1-g3 to head for f5.',
        'Gain queenside space with a4, which also bothers the bishop.',
        'Keep the d4-e5 tension until a trade or a push clearly helps you.',
      ],
      theirPlans: [
        'Play ...c6 and then ...d5 to break the centre.',
        'Use the g6 knight to jump to f4.',
      ],
      arrows: ['d2c4', 'a2a4'],
      moment: {
        at: '4...Bc5',
        san: 'Ne7',
        then: ['Nxe5', 'c6', 'Nc4', 'd6', 'Ba4', 'b5'],
        kind: 'avoid',
        why: 'The Mortimer Trap. Black seems to leave e5 hanging. If you grab it, ...c6 hits the bishop and ...d6 leaves the pieces with too few squares, so one of them falls. Just carry on with a normal move such as d4 or O-O.',
      },
    },
    {
      id: 'ruy-open',
      name: 'Open Variation',
      kind: 'sideline',
      summary: 'Black takes on e4 and plays actively. You challenge the advanced pieces before they settle.',
      moves: `
a6
Ba4 Keeps the pressure on c6.
Nf6
O-O Offers the e4 pawn.
Nxe4 Accepts, aiming for activity rather than keeping the pawn.
d4 Opens the centre while the black king is still on e8.
b5
Bb3 Steps back and pressures d5 as soon as Black plays it.
d5
dxe5 Regains the pawn and leaves you with a useful outpost on e5.
Be6
Nbd2 Challenges the e4 knight, which is Black's best piece.
Nc5
c3 Saves the bishop from exchange by opening c2.
d4 Black breaks before you can consolidate.
Bxe6 Trades off the piece that supports Black's centre.
Nxe6
cxd4 Opens the c-file and removes the pawn that was cramping you.
Ncxd4
a4 Attacks the queenside pawns while Black is still uncastled.`,
      middlegame:
        'The centre has been cleared. Your e5 pawn gains space and restricts Black, while Black has active knights and no serious weaknesses yet. Time matters here because the black king has not castled.',
      yourPlans: [
        'Put the knight on e4, where it eyes c5, d6 and f6.',
        'Open the a-file with axb5 and pressure a6.',
        'Use the e5 pawn as cover for a kingside build-up.',
      ],
      theirPlans: [
        'Castle quickly and trade a pair of knights.',
        'Push ...c5 to turn the queenside majority into something useful.',
      ],
      arrows: ['d2e4', 'a4b5'],
      moment: {
        at: '6...b5',
        san: 'exd4',
        then: ['Re1', 'd5', 'Nxd4', 'Bd6', 'Nxc6', 'Bxh2+', 'Kh1', 'Qh4', 'Rxe4+', 'dxe4', 'Qd8+', 'Qxd8', 'Nxd8+', 'Kxd8', 'Kxh2'],
        kind: 'punish',
        why: 'The Riga Variation looks frightening because of the bishop sacrifice on h2. Know the answer: Rxe4+ and Qd8+ force the queens off, and you come out ahead with two minor pieces for a rook and pawns.',
      },
    },
  ],
}

export const scotch: OpeningSource = {
  id: 'scotch',
  name: 'Scotch Game',
  side: 'white',
  eco: 'C45',
  tagline: 'Open the centre on move three and skip the long manoeuvring.',
  overview:
    'You trade in the centre at once. Black gets free development but no central pawn on e5. It is a practical choice: fewer systems to learn than the Ruy Lopez, and plenty of forcing play.',
  ideas: [
    'Your e4 pawn gives you more space. The knight on d4 is strong but also a target.',
    'Black\'s activity is temporary, so solve the early threats and your structure tends to win out.',
    'In the main line with ...bxc6, the advance e5 drives Black\'s pieces to awkward squares.',
  ],
  structure:
    'You have an e-pawn against Black\'s d-pawn, with the d-file half open for you and the e-file half open for Black. Black wants ...d5 to free the position. Much of the game is about whether that break works.',
  stem: `
e4 Takes central space.
e5
Nf3 Attacks e5.
Nc6
d4 Opens the centre immediately.
exd4
Nxd4 The knight takes a commanding central post.`,
  lines: [
    {
      id: 'scotch-classical',
      name: 'Classical, 4...Bc5',
      kind: 'main',
      summary: 'Black attacks d4 with everything. You hold it, then develop with a solid extra share of the centre.',
      moves: `
Bc5
Be3 Defends the knight and sets up a possible discovered attack on the c5 bishop.
Qf6 Adds a third attacker on d4.
c3 Supports the knight solidly.
Nge7
Bc4 Active development, aimed at f7.
Ne5 Chases the bishop.
Be2 Steps back. The black queen and knight now have to find useful work.
Qg6 Hits e4 and g2 together.
O-O Ignores the threat to e4, because taking it costs Black too much time.
d6
f3 Now fix e4 for good. The kingside stays safe.
O-O
Nd2 Finishes development and covers e4 and c4.
d5 The thematic freeing break.
Kh1 A useful waiting move. It leaves the diagonal of the c5 bishop.`,
      middlegame:
        'Black has achieved ...d5 and has active pieces, so the game is balanced. Your position is solid, and the exposed black queen and e5 knight can become targets if you gain time on them.',
      yourPlans: [
        'Play f4 at the right time to push the e5 knight back.',
        'Use Qe1 to offer a queen trade on g3 or to support the e-pawn.',
        'Watch for Nb5, which hits c7 and uncovers your e3 bishop.',
      ],
      theirPlans: [
        'Trade on e4 and use the open d-file.',
        'Keep pressure on d4 with the c5 bishop.',
      ],
      arrows: ['f3f4', 'd1e1', 'd4b5'],
      moment: {
        at: '9...d6',
        san: 'Qxe4',
        then: ['Nd2'],
        kind: 'punish',
        why: 'The pawn is poisoned. You develop with an attack on the queen and she has to keep running while you complete development and take over the open files.',
      },
    },
    {
      id: 'scotch-mieses',
      name: 'Mieses Variation',
      kind: 'main',
      summary: 'The critical test of the Scotch. Both sides place pieces oddly, and you give a pawn for the initiative.',
      moves: `
Nf6
Nxc6 Changes the structure before Black gets comfortable.
bxc6
e5 The point. The knight has to move.
Qe7 Pins the e5 pawn against your king, so the knight doesn't have to move yet.
Qe2 Defends e5. It blocks your bishop, but Black's queen blocks one too.
Nd5
c4 Kicks the knight and claims queenside space.
Ba6 Pins the c-pawn against your queen.
b3 Supports c4 and prepares to develop the bishop.
O-O-O
g3 The f1 bishop can't move while the queen is on e2, so it goes to g2.
Re8 Attacks e5.
Bb2 Defends e5 and develops.
f6 Chips at the last central pawn.
Bg2 The bishop finds its diagonal and prepares castling.
fxe5
O-O You let the pawn go. King safety and quick development matter more.`,
      middlegame:
        'You are a pawn down, but Black\'s king is on an open queenside, the a6 bishop is loose and the d5 knight will be chased soon. This is a position for active play, not for trying to win the pawn back slowly.',
      yourPlans: [
        'Step out of the pin with Qd2, which makes cxd5 a real threat.',
        'Put rooks on e1 and d1 and pressure e5.',
        'Point both bishops at the queenside and open lines there.',
      ],
      theirPlans: [
        'Launch the h-pawn with ...h5-h4 against your king.',
        'Consolidate the e5 pawn and trade queens.',
      ],
      arrows: ['e2d2', 'f1e1', 'g2d5'],
      moment: {
        at: '7.Qe2',
        san: 'f4',
        then: ['d6'],
        kind: 'avoid',
        why: 'It looks natural to back up e5 with a pawn, but ...d6 pins and attacks it on the open file. You lose the initiative and your king is the one in trouble. Qe2 is the move to remember.',
      },
    },
    {
      id: 'scotch-steinitz',
      name: 'Steinitz Variation, 4...Qh4',
      kind: 'sideline',
      summary: 'Black grabs the e4 pawn with the queen. You take the initiative against an uncastled king.',
      moves: `
Qh4 Attacks e4 immediately and dares you to prove it is too greedy.
Nc3 Defends by developing.
Bb4 Pins the defender.
Be2 Offers the pawn. Development is worth more here.
Qxe4
Nb5 Threatens c7, and the attacked bishop can't cover everything.
Bxc3+
bxc3 You get the bishop pair and an open b-file for the damaged pawns.
Kd8 The only solid way to defend c7. The king loses castling rights.
O-O Your king is safe and Black's is not. That is the compensation.
Nf6
Re1 The rook lines up against the queen on the e-file.`,
      middlegame:
        'You have the bishop pair, a lead in development and open lines against a king stuck on d8. Black has an extra pawn and a solid enough shell. You are the one who must keep up the pace.',
      yourPlans: [
        'Move the e2 bishop with tempo to uncover the rook against the queen.',
        'Play Ba3 to take over the dark squares and keep the king in the centre.',
        'Open the centre with c4 when your rooks are ready.',
      ],
      theirPlans: [
        'Chase the b5 knight with ...a6 and tidy up with ...d6 and ...Re8.',
        'Trade queens to take the sting out of the attack.',
      ],
      arrows: ['c1a3', 'e2f3'],
      moment: {
        at: '7...Bxc3+',
        san: 'Qxg2',
        then: ['Bf3', 'Qh3', 'Nxc7+'],
        kind: 'punish',
        why: 'A second pawn is too much. The bishop hits the queen, and then the knight forks the king and rook on c7.',
      },
    },
  ],
}
