import type { OpeningSource } from '../types'

export const queensGambit: OpeningSource = {
  id: 'queens-gambit',
  name: "Queen's Gambit",
  side: 'white',
  eco: 'D06-D69',
  tagline: 'Use the c-pawn to lever Black out of the centre.',
  overview:
    'You offer a wing pawn to distract the one on d5. It isn\'t a real sacrifice, because Black can\'t keep the pawn safely. How Black answers determines the pawn structure, so this opening is largely about knowing three structures well.',
  ideas: [
    'The c4 pawn attacks d5. If Black gives up the centre, you play e4.',
    'Black\'s light-squared bishop is often the problem piece, and you want to keep it that way.',
    'The structure tells you the plan: minority attack, central push, or d5 break.',
  ],
  structure:
    'The key one is the Carlsbad structure from the exchange line: your d4 and e3 pawns against Black\'s c6 and d5. You choose between the minority attack (b4-b5) and a central push (f3 and e4).',
  stem: `
d4 Claims the centre with a pawn the queen already protects.
d5
c4 Challenges d5 from the side.`,
  lines: [
    {
      id: 'qg-exchange',
      name: 'Declined, Exchange Variation',
      kind: 'main',
      summary: 'Fix the Carlsbad structure and play for e4 with Nge2 and f3.',
      moves: `
e6 The classical answer. It is solid but shuts in the c8 bishop.
Nc3 Adds pressure on d5.
Nf6
cxd5 Fixes the pawn structure, so you know the plans in advance.
exd5
Bg5 Pins the f6 knight, a key defender of d5 and e4.
c6 Reinforces d5.
e3 Opens the diagonal for your bishop.
Be7
Bd3 Takes the diagonal that Black's bishop would like to use.
Nbd7
Qc2 Supports e4, watches h7 and stops ...Bf5.
O-O
Nge2 Goes here rather than f3, so the f-pawn can support e4.
Re8
O-O The king belongs on the kingside in this plan, behind the pawns that will support e4.
Nf8 Covers h7 and prepares to develop the c8 bishop.
f3 Prepares e4, the central plan.`,
      middlegame:
        'This is the Carlsbad structure. You want a broad pawn centre with e4. Black wants to provoke that push at a moment when d4 becomes weak. Do not rush it.',
      yourPlans: [
        'Centralise with Rad1, then play e4 when it is fully supported.',
        'Drop the bishop to f2 via h4 to protect d4.',
        'Switch to the minority attack with b4-b5 if the centre is locked down.',
      ],
      theirPlans: [
        'Hit the centre with ...c5 as soon as you commit to e4.',
        'Trade dark-squared bishops with ...Nh5 or ...N6d7.',
      ],
      arrows: ['e3e4', 'a1d1', 'e2g3'],
      moment: {
        at: '5...c6',
        san: 'Nbd7',
        then: ['Nxd5', 'Nxd5', 'Bxd8', 'Bb4+', 'Qd2', 'Kxd8'],
        kind: 'avoid',
        why: 'The Elephant Trap. The f6 knight looks pinned, so d5 seems free. It isn\'t: Black takes anyway, and the check on b4 wins back the queen with an extra piece. Play e3 instead.',
      },
    },
    {
      id: 'qg-accepted',
      name: "Queen's Gambit Accepted",
      kind: 'main',
      summary: 'Black takes the pawn, returns it and aims for quick queenside play. You get central space.',
      moves: `
dxc4 Gives up the centre for free development.
e3 Attacks c4 with the bishop straight away.
Nf6
Bxc4 Pawn regained, with an active bishop.
e6
Nf3 Develops and controls e5, which holds back the freeing ...e5 break.
c5 Black must challenge the centre or simply be worse.
O-O Clears the king from the centre before it opens, and frees the rook for d1.
a6 Prepares ...b5 with gain of time.
Bb3 Moves away in advance, so ...b5 no longer hits anything.
Nc6
Nc3 Supports both d5 and e4, your two possible central pushes.
Be7
Qe2 Clears d1 for the rook and supports e4.
cxd4
Rd1 Puts the rook opposite the queen, so Black can't hold d4.
O-O
exd4 You accept an isolated pawn and get open lines for it.`,
      middlegame:
        'An isolated queen\'s pawn with your pieces ideally placed for it. The rook on d1 and the bishop on b3 both support the d5 break. If you play passively, the pawn becomes weak.',
      yourPlans: [
        'Look for d5 on every move. It opens the game when Black is least ready.',
        'Put a knight on e5 and build an attack on the king.',
        'Bring the c1 bishop to g5 to loosen the control of d5.',
      ],
      theirPlans: [
        'Blockade d5 with a knight.',
        'Hit the b3 bishop with ...Na5 and expand with ...b5 and ...Bb7.',
      ],
      arrows: ['d4d5', 'f3e5', 'c1g5'],
      moment: {
        at: '3...Nf6',
        san: 'b5',
        then: ['a4', 'c6', 'axb5', 'cxb5', 'Qf3'],
        kind: 'punish',
        why: 'Trying to keep the extra pawn fails. Once the pawns are pulled apart, Qf3 attacks the rook on a8 along the open diagonal and wins material.',
      },
    },
    {
      id: 'qg-slav',
      name: 'Slav Defence',
      kind: 'main',
      summary: 'Black supports d5 without blocking the c8 bishop. You recover the pawn and take the centre with e4.',
      moves: `
c6 Defends d5 and leaves the bishop's diagonal open.
Nf3 Flexible, and avoids early tricks in the centre.
Nf6
Nc3 Renews the pressure on d5.
dxc4 Takes now, because ...b5 is a real way to hold the pawn.
a4 Stops ...b5. It weakens b4, a price worth paying.
Bf5 The bishop gets out before ...e6, which is the whole point of the Slav.
e3 Opens the f1 bishop to regain the pawn on c4.
e6
Bxc4 Pawn regained.
Bb4 Uses the square you weakened with a4.
O-O Completes castling, so e4 can follow without tactical problems.
O-O
Qe2 Supports the e4 push.
Nbd7
e4 Takes the full centre and hits the bishop.
Bg6
Bd3 Protects e4 again. Black's pressure on it was becoming real.`,
      middlegame:
        'You have the ideal pawn centre. Black is solid, has no weaknesses and uses b4 as an outpost. Your space advantage has to turn into something, usually by pushing e5.',
      yourPlans: [
        'Push e5 to gain kingside space and drive away the f6 knight.',
        'Develop the bishop to f4 to support e5.',
        'Trade light-squared bishops on your terms, then use your extra space.',
      ],
      theirPlans: [
        'Pin your knight with ...Bh5.',
        'Strike back with ...e5 or ...c5 before you are fully set up.',
      ],
      arrows: ['e4e5', 'c1f4'],
      moment: {
        at: '5...Bf5',
        san: 'b5',
        then: ['axb5', 'cxb5', 'Nxb5'],
        kind: 'punish',
        why: 'After a4 the pawn can no longer be held this way. You win a pawn back immediately and keep the better centre.',
      },
    },
  ],
}

export const london: OpeningSource = {
  id: 'london',
  name: 'London System',
  side: 'white',
  eco: 'D02, A46-A48',
  tagline: 'A reliable set-up that also hides direct attacking ideas.',
  overview:
    'The bishop comes out to f4 before e3 closes the door. The structure is nearly the same against everything, which saves study time. The catch is that playing it on autopilot gives Black an easy game, so the details below matter.',
  ideas: [
    'The pawn triangle c3-d4-e3 is very hard to crack.',
    'The dark-squared bishop controls e5 and points at c7 and b8.',
    'Play Nd2 before Ngf3 so that you are ready for ...Qb6 and ...c4.',
  ],
  structure:
    'Pawns on c3, d4 and e3 against Black\'s d5 and c5. You can break with e4, occupy e5, or answer ...c4 with b3 to undermine the pawn chain.',
  stem: `
d4 Claims the centre.`,
  lines: [
    {
      id: 'london-main',
      name: 'Main line, ...Bd6',
      kind: 'main',
      summary: 'Black copies your set-up. You break with e4 and gain space towards the kingside.',
      moves: `
d5
Bf4 The bishop gets outside the pawn chain first.
Nf6
e3 Solid support for d4.
c5
c3 Completes the triangle, so ...cxd4 can be met by exd4.
Nc6
Nd2 Comes before Ngf3 so that b1 stays available against an attack on b2.
e6
Ngf3 Now develop this knight. It controls e5 and supports a later e4.
Bd6 Challenges your best minor piece.
Bg3 Keep it. If Black trades, your h-file opens.
O-O
Bd3 Aims at h7.
b6
e4 The break. The threat is e5, forking the bishop and knight.
Be7 Moves out of the fork.
e5 Gains space and pushes the main defender away from the king.
Nh5
a3 A useful waiting move. It prepares b4 and lets Black open your h-file.
Nxg3
hxg3 The h-file is open and your rook is already on it.`,
      middlegame:
        'You have a space advantage and a ready-made attack: the d3 bishop and the h1 rook both look at h7. Black has the bishop pair and will hit your centre quickly.',
      yourPlans: [
        'Do not castle kingside. The rook belongs on h1.',
        'Bring the queen to c2 or e2 and increase the pressure on h7.',
        'Hold d4. The attack only works while your centre stands.',
      ],
      theirPlans: [
        'Block the diagonal with ...g6 or ...f5.',
        'Attack your centre with ...cxd4, ...f6 or ...Ba6 to trade the d3 bishop.',
      ],
      arrows: ['d3h7', 'h1h7'],
      moment: {
        at: '9...Be7',
        san: 'Bb7',
        then: ['e5', 'Be7', 'exf6', 'Bxf6'],
        kind: 'punish',
        why: 'Black develops and misses the fork. With the bishop on d6 and the knight on f6, e5 attacks both and wins a piece.',
      },
    },
    {
      id: 'london-qb6',
      name: 'The ...Qb6 challenge',
      kind: 'main',
      summary: 'The most testing plan: Black goes for b2 at once. The right move order keeps everything covered.',
      moves: `
d5
Bf4 The bishop gets out first.
Nf6
e3 Supports d4 and frees the f1 bishop.
c5
c3 Completes the triangle and keeps the centre solid.
Nc6
Nd2 This knight move pays off next: it keeps b1 available for the queen or rook.
Qb6 Attacks b2, which your bishop left behind.
Qb3 Meets the threat by offering a queen trade that suits you.
c4 Gains space and avoids the trade.
Qc2 Now e4 is an idea, and Black has to stop it.
g6 Prepares ...Bf5 under good conditions.
Ngf3 Develops and controls e5, where Black would like to break. The sharper 8.e4 is also good.
Bf5
Qc1 Protects b2 and steps away from the bishop.
Bg7
Be2 Modest, but the d3 square is covered by Black. Castling comes next.
O-O
h3 Gives your bishop a retreat square against ...Nh5.
Rfe8
O-O`,
      middlegame:
        'Black has more queenside space, but the c4 pawn also releases all pressure on d4. That lets you undermine the chain with b3 at a moment of your choosing.',
      yourPlans: [
        'Play b3 to attack the head of the pawn chain and open a file.',
        'Drop the bishop to h2 and keep control of e5.',
        'Reposition your queen to b2 or d1 once b2 is no longer a target.',
      ],
      theirPlans: [
        'Break with ...e5, which is what the rook on e8 is for.',
        'Support the queenside with ...Rac8 and ...a5.',
      ],
      arrows: ['b2b3', 'f4h2'],
      moment: {
        at: '7...g6',
        san: 'Bf5',
        then: ['Qxf5', 'Qxb2', 'Qb1', 'Qxc3', 'Ne2'],
        kind: 'punish',
        why: 'The usual trick, which works when your knight is on f3 and not d2. Here you can take the bishop, because after ...Qxb2 the queen comes back to b1 and covers the rook.',
      },
    },
    {
      id: 'london-kingside-fianchetto',
      name: "Against the King's Indian set-up",
      kind: 'main',
      summary: 'With ...g6 your bishop bites on a solid wall, so you switch to queenside expansion with c4.',
      moves: `
Nf6
Bf4 The usual London move. The bishop gets out before e3.
g6 Black will play on the long diagonal and aim for ...e5.
e3 Supports d4 and opens the way for the other bishop.
Bg7
Nf3 Controls e5, the square Black wants to use.
O-O
Be2 More modest than d3, because h7 is well covered here.
d6
h3 Gives the bishop h2 in advance of ...Nh5 or ...e5.
Nbd7
O-O Finish castling before the centre opens.
Qe8 Supports ...e5.
c4 No need for c3 in this structure. Take queenside space.
e5
Bh2 The bishop still pressures e5 from a safe distance.
Qe7
Nc3 Controls d5 and e4.`,
      middlegame:
        'A favourable kind of King\'s Indian. Your bishop is already outside the pawn chain and Black\'s kingside attack is slower than usual. Your play is on the queenside.',
      yourPlans: [
        'Advance b4 and c5 to open the queenside.',
        'Jump into d5 with the knight if Black weakens it.',
        'Keep the tension on e5, so the h2 bishop ties Black to its defence.',
      ],
      theirPlans: [
        'Push ...e4 to gain space and then bring pieces to the kingside.',
        'Finish development with ...b6 and ...Bb7.',
      ],
      arrows: ['b2b4', 'c4c5', 'c3d5'],
      moment: {
        at: '9.Bh2',
        san: 'dxe5',
        then: ['dxe5', 'Nxe5', 'Nxe5', 'Bxe5', 'Qxe5'],
        kind: 'avoid',
        why: 'The e5 pawn looks loose, but the queen on e8 defends the square through the exchanges. Count the captures: you end up a piece down.',
      },
    },
  ],
}

export const english: OpeningSource = {
  id: 'english',
  name: 'English Opening',
  side: 'white',
  eco: 'A10-A39',
  tagline: 'Control the centre from the side and keep your options open.',
  overview:
    'You fight for d5 with a flank pawn and usually a bishop on g2. It often resembles a Sicilian with colours reversed and an extra move for you. It rewards understanding more than memorised tactics.',
  ideas: [
    'The c4 pawn, c3 knight and g2 bishop all control d5.',
    'Queenside expansion with a3 or Rb1 and then b4 is your standard plan.',
    'Watch for transpositions. An early d4 can take the game into Queen\'s Pawn openings.',
  ],
  structure:
    'After ...d5 and cxd5 you have an extra central pawn and a half-open c-file, as Black does in a Sicilian. Your play is on the queenside, with pressure along the long diagonal.',
  stem: `
c4 Controls d5 without committing a central pawn.`,
  lines: [
    {
      id: 'english-reversed-dragon',
      name: 'Reversed Dragon',
      kind: 'main',
      summary: 'An open Sicilian with an extra tempo. You use it to start queenside play at once.',
      moves: `
e5 Takes central space and invites a reversed Sicilian.
Nc3 Controls d5 and e4.
Nf6
Nf3 Attacks e5.
Nc6
g3 Prepares the bishop's long diagonal.
d5 Black opens the position.
cxd5 Trades your c-pawn for a central pawn, as Black does in the Sicilian.
Nxd5
Bg2 The bishop now eyes d5, c6 and b7.
Nb6 Steps back in time. The knight was becoming a tactical problem.
O-O Gets the king safe before you start on the queenside.
Be7
a3 Uses the extra tempo to prepare b4.
O-O
b4 Gains space and threatens to push the c6 knight away.
Be6
Rb1 Supports the b-pawn and leaves the long diagonal of any discovered trouble.
f6 Overprotects e5.
d3 Opens the diagonal for the c1 bishop and controls e4 and c4.`,
      middlegame:
        'You are playing a Dragon Sicilian with an extra tempo. Black has central space but has already played ...f6, which softens the light squares near the king.',
      yourPlans: [
        'Put a knight on e4 and then c5.',
        'Push b5 to chase the c6 knight and increase the g2 bishop\'s reach.',
        'Trade the c1 bishop on e3 for the b6 knight if it helps you control c5.',
      ],
      theirPlans: [
        'Occupy d4 with the knight.',
        'Undermine your queenside with ...a5.',
      ],
      arrows: ['c3e4', 'b4b5', 'c1e3'],
      moment: {
        at: '6...Nb6',
        san: 'Be7',
        then: ['Nxe5', 'Nxc3', 'Nxc6', 'Nxd1', 'Nxd8'],
        kind: 'punish',
        why: 'If Black delays, the e5 pawn falls. The d5 knight is loose against your bishop, and in the string of captures that follows you come out a pawn ahead.',
      },
    },
    {
      id: 'english-symmetrical',
      name: 'Symmetrical, 7.d4',
      kind: 'main',
      summary: 'Black mirrors you. You break the symmetry first and keep more space.',
      moves: `
c5 Mirrors your control of the centre.
Nc3 Adds control of d5.
Nc6
g3 Prepares the long diagonal, which matters most in symmetrical positions.
g6
Bg2 Aims through d5 at b7.
Bg7
Nf3 Develops and prepares the d4 break.
Nf6
O-O King safety first, so that d4 can follow at once.
O-O
d4 Being the first to break is what your extra tempo is for.
cxd4
Nxd4 Recaptures with a centralised knight.
Nxd4
Qxd4 The queen is active, but it is on the same diagonal as the g7 bishop.
d6
Qd3 Steps off that diagonal before a knight move uncovers the bishop.
a6 Prepares ...b5.
Bd2 Simple development that connects your rooks and supports the c3 knight.
Rb8
Rac1 Adds protection to the c3 knight and backs up the c4 pawn.`,
      middlegame:
        'You have a small space advantage from the c4 pawn. Black will nearly always aim for ...b5 to remove it. If you control that break, Black stays slightly cramped.',
      yourPlans: [
        'Keep c4 supported with b3 and make ...b5 hard to achieve.',
        'Use Nd5 to provoke exchanges when they favour you.',
        'If ...b5 is stopped, expand with b4 yourself.',
      ],
      theirPlans: [
        'Break with ...b5 to open the b-file and the long diagonal.',
        'Develop with ...Be6 or ...Bf5 and gain time on your queen.',
      ],
      arrows: ['b2b3', 'c3d5'],
    },
    {
      id: 'english-four-knights',
      name: 'Four Knights, 4...Bb4',
      kind: 'sideline',
      summary: 'Black trades on c3 and pushes ...e4. You get the bishop pair and a central pawn mass.',
      moves: `
e5
Nc3 Controls d5 and e4.
Nf6
Nf3 Attacks e5.
Nc6
g3 Prepares the long diagonal.
Bb4 Threatens to damage your pawns and take more control of e4.
Bg2 Takes the diagonal and prepares to castle. If Black trades on c3, you get the bishop pair.
O-O
O-O Castle before opening anything. Black's next push is coming either way.
e4 Gains space and hits the knight.
Ng5 Adds another attacker to e4 and avoids passivity.
Bxc3
bxc3 Recapture towards the centre. The doubled pawns control important squares.
Re8
f3 Breaks up the e4 pawn immediately.
exf3
Nxf3 The f-file is open and your knight is well placed again.
d5
d4 Builds a strong central block and frees the c1 bishop.`,
      middlegame:
        'Your structure is slightly damaged in exchange for the bishop pair, the f-file and a mobile centre. If the position opens, the bishops take over. If it stays blocked, the c-pawns can become weak.',
      yourPlans: [
        'Use the f-file and put a knight on e5.',
        'Pin the f6 knight with Bg5 to increase the pressure.',
        'Resolve the centre with cxd5 when it opens lines for your bishops.',
      ],
      theirPlans: [
        'Occupy e4 with a knight.',
        'Target the c4 and c3 pawns, for example with ...Na5.',
      ],
      arrows: ['f3e5', 'c1g5'],
      moment: {
        at: '7.Ng5',
        san: 'Nd4',
        then: ['Nxd4'],
        kind: 'avoid',
        why: 'The knight looks centralised on d4, but nothing defends it. Your own d2 pawn blocks the queen, so it is simply lost.',
      },
    },
  ],
}

export const catalan: OpeningSource = {
  id: 'catalan',
  name: 'Catalan Opening',
  side: 'white',
  eco: 'E00-E09',
  tagline: "A Queen's Gambit with the bishop on the long diagonal.",
  overview:
    'You combine c4 with a bishop on g2. That bishop presses on d5, and on b7 behind it, for the whole game. Black is solid but often struggles to develop the queenside, which is where your small, lasting edge comes from.',
  ideas: [
    'The g2 bishop is the reason for the opening. Open its diagonal when you can.',
    'If Black takes on c4, you usually regain the pawn with Qc2 or Qa4.',
    'If Black keeps the centre closed, prepare e4.',
  ],
  structure:
    'Black either holds d5 with ...c6 and gets a cramped, solid position, or takes on c4 and gives you a central majority. In the second case Black must achieve ...c5, or the c-pawn stays weak on an open file.',
  stem: `
d4 Claims the centre.
Nf6
c4 Takes queenside space and controls d5.
e6
g3 Prepares the bishop's long diagonal.
d5 Black occupies the centre, right in the bishop's path.
Bg2 Adds pressure on d5 and, behind it, b7.`,
  lines: [
    {
      id: 'catalan-open',
      name: 'Open, 7.Qc2',
      kind: 'main',
      summary: 'Black takes on c4 after castling. You regain the pawn, then fight to stop ...c5.',
      moves: `
Be7
Nf3 Develops and controls e5.
O-O
O-O Finish castling. The c4 pawn can be recovered later.
dxc4 Gives up the centre to gain time for the queenside.
Qc2 Attacks c4 without weakening anything.
a6 Prepares ...b5.
Qxc4 Pawn regained.
b5
Qc2 Keeps an eye on c5 and c7, where Black's weakness will be.
Bb7 Opposes your bishop.
Bd2 Prepares Ba5, which would tie Black to c7.
Be4 Gains time on the queen.
Qc1 The best square. The queen stays on the c-file.
Bb7
Rd1 Supports d4 and takes the sting out of ...c5.`,
      middlegame:
        'You have the better centre and Black has one main task: to get ...c5 in. If that pawn stays on c7, it becomes a target on the open c-file. If it gets to c5, the game is close to equal.',
      yourPlans: [
        'Put pressure on c5 and c7 with your queen and the bishop on f4 or a5.',
        'Develop with Nc3 and take more central space with e4.',
        'Use a4 to challenge the b5 pawn.',
      ],
      theirPlans: [
        'Free the game with ...c5, often prepared by ...Nbd7.',
        'Repeat ...Be4 to bother your queen and control the light squares.',
      ],
      arrows: ['d2f4', 'b1c3', 'a2a4'],
      moment: {
        at: '7...a6',
        san: 'b5',
        then: ['a4', 'c6', 'axb5', 'cxb5', 'Ng5'],
        kind: 'punish',
        why: 'Holding the pawn straight away fails. Ng5 uncovers your bishop against the a8 rook and adds pressure on h7. Black can\'t deal with everything.',
      },
    },
    {
      id: 'catalan-closed',
      name: 'Closed Catalan',
      kind: 'main',
      summary: 'Black keeps a solid wall on d5. You prepare e4 and gain space.',
      moves: `
Be7
Nf3 Develops and watches e5.
O-O
O-O Castle before you open the centre.
Nbd7 Keeps the tension and supports ...c5.
Qc2 Protects c4 and supports e4.
c6 Very solid, but it blocks in the c8 bishop.
Nbd2 Protects c4 and prepares e4. Here c3 would leave c4 loose.
b6
e4 The thematic break.
Bb7
e5 Gains space and pushes the knight back.
Ne8
cxd5 Fixes the centre before Black can take on c4.
cxd5
Re1 Supports e5 and clears f1 for the knight.
Rc8
Qa4 Leaves the c-file with an attack on a7.`,
      middlegame:
        'You have a French-type centre with extra space on the kingside, and your king is safe. Black\'s pieces are passive for now, but the c-file gives counterplay.',
      yourPlans: [
        'Bring the d2 knight through f1 to e3 or g4.',
        'Advance the h-pawn to soften the kingside.',
        'Challenge the c-file with your bishop on d2 and a rook on c1.',
      ],
      theirPlans: [
        'Use the open c-file to invade on c2.',
        'Hit your centre with ...f6.',
      ],
      arrows: ['d2f1', 'h2h4'],
    },
    {
      id: 'catalan-early-capture',
      name: 'Early 4...dxc4 and 5...c5',
      kind: 'sideline',
      summary: 'Black takes early and hits the centre at once. Lines open quickly, which suits your bishop.',
      moves: `
dxc4 Takes before castling.
Nf3 Develops first. The pawn won't run away.
c5 Attacks d4 while you are still regaining the pawn.
O-O King safety before the centre opens.
Nc6
Qa4 Pins the c6 knight and attacks c4.
Bd7 Threatens a discovered attack on your queen.
Qxc4 Regains the pawn and steps away.
cxd4
Nxd4 Opens your bishop's diagonal onto c6.
Rc8
Nc3 Develops. The queen is safe for the moment.
Nxd4
Qxd4 Centralised, and it leaves the c-file.
Bc5 Gains time on the queen.
Qh4 An active square that also eyes the kingside.
Bc6 Offers to trade your best piece.`,
      middlegame:
        'An open position with level material. You are slightly ahead in development because Black has not castled. The advantage is temporary, so use it quickly.',
      yourPlans: [
        'Put a rook on d1 immediately to make castling uncomfortable.',
        'Pin the f6 knight with Bg5.',
        'If bishops are traded on g2, use the c- and d-files while Black finishes development.',
      ],
      theirPlans: [
        'Trade the g2 bishop, then castle.',
        'Play ...Qb6 to attack b2 and f2.',
      ],
      arrows: ['f1d1', 'c1g5'],
      moment: {
        at: '5...c5',
        san: 'b5',
        then: ['a4', 'c6', 'axb5', 'cxb5', 'Ne5'],
        kind: 'punish',
        why: 'Protecting the pawn opens the long diagonal. Ne5 uncovers your bishop against the a8 rook, and you get far more than a pawn\'s worth of pressure.',
      },
    },
  ],
}
