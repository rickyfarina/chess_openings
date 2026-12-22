import type { OpeningSource } from '../types'

export const najdorf: OpeningSource = {
  id: 'najdorf',
  name: 'Sicilian Najdorf',
  side: 'black',
  eco: 'B90-B99',
  tagline: 'Unbalance the game from move one and play for a win.',
  overview:
    'You trade a wing pawn for a central one, then play ...a6, which controls b5 and waits to see what White does. It is ambitious and theory-heavy: White often attacks your king directly while you counterattack on the queenside.',
  ideas: [
    '...a6 keeps pieces off b5 and prepares both ...e5 and ...b5.',
    'The half-open c-file is your main source of counterplay.',
    'The ...d5 break usually solves all of Black\'s problems, so always check whether it works.',
  ],
  structure:
    'With ...e5 you accept a hole on d5 and a backward d6 pawn in return for active pieces and central control. With ...e6 you get a flexible small centre that is easier to defend but more passive at first.',
  stem: `
e4
c5 Fights for d4 with a wing pawn and creates an unbalanced game.
Nf3
d6 Controls e5 and prepares ...Nf6.
d4
cxd4 Trades your c-pawn for a central pawn. This is the long-term gain of the Sicilian.
Nxd4
Nf6 Attacks e4, so White has to block the c-pawn with the knight.
Nc3
a6 The Najdorf. It takes b5 away from White's pieces and prepares queenside expansion.`,
  lines: [
    {
      id: 'najdorf-english-attack',
      name: 'English Attack, 6.Be3',
      kind: 'main',
      summary: 'Opposite-side castling and a pawn race. Your moves on the queenside have to come with tempo.',
      moves: `
Be3
e5 Gains space and makes the knight choose a square.
Nb3
Be6 Fights for d5, the key square in this structure.
f3 Supports e4 and prepares g4.
Be7 Simple development. You need to castle before the g-pawn arrives.
Qd2
O-O Castling into the attack is fine. Your counterplay is just as fast.
O-O-O
Nbd7 Supports f6 and can go to b6 or c5.
g4
b5 Start immediately. Every tempo counts in this race.
g5
b4 Hits the c3 knight before dealing with your own.
Ne2
Ne8 The knight steps back safely. It protects d6 and can return later.`,
      middlegame:
        'Both sides attack on opposite wings. Your pawns on b4 and a6 are already rolling, and your king has enough defenders for now. Whoever opens lines first usually wins the race.',
      yourPlans: [
        'Push ...a5-a4 to hit the b3 knight and open files near the king.',
        'Meet White\'s kingside advance with ...f6 if you need to open lines on your terms.',
        'Bring a rook to c8 and the queen to c7 or b6 along the open files.',
      ],
      theirPlans: [
        'Push f4 and f5 to gain time on your e6 bishop.',
        'Advance the h-pawn to open lines at your king.',
      ],
      arrows: ['a6a5', 'f7f6'],
      moment: {
        at: '7.Nb3',
        san: 'Nf5',
        then: ['d5', 'Bg5', 'd4'],
        kind: 'punish',
        why: 'The knight on f5 looks aggressive but lets you play ...d5 in one go. You hit the centre and the knight together and take over the initiative.',
      },
    },
    {
      id: 'najdorf-bg5',
      name: 'Main line, 6.Bg5',
      kind: 'main',
      summary: 'The sharpest test. Learn the order exactly, because natural moves lose quickly here.',
      moves: `
Bg5
e6 Prevents doubled pawns after Bxf6 and keeps the centre flexible.
f4 Threatens e5.
Be7 Breaks the pin.
Qf3
Qc7 Covers e5 and occupies the c-file. This must come before ...b5.
O-O-O
Nbd7 Supports f6 and gives you a second guard on e5.
g4
b5 Now the push is safe and your counterplay begins.
Bxf6
Nxf6 Keeps the structure intact.
g5
Nd7 Heads for c5 or e5.
f5 Opens lines against your uncastled king.
Bxg5+ Accept the pawn. The check gains the time you need.
Kb1
Ne5 Takes over the central outpost and hits the queen.`,
      middlegame:
        'A sharp position that engines slightly prefer for White, but in which both sides can go wrong. You have an extra pawn and the strong e5 square. White has a lead in development and open lines towards your king.',
      yourPlans: [
        'Keep the knight on e5. It holds your position together.',
        'Answer Qh5 with ...Qd8, which defends the g5 bishop.',
        'Use ...b4 to push the c3 knight away when you have time.',
      ],
      theirPlans: [
        'Hit the g5 bishop with Qh5 and h4 to gain time.',
        'Break open the centre with fxe6 and a knight jump to d5.',
      ],
      arrows: ['b5b4', 'c8d7'],
      moment: {
        at: '9...Nbd7',
        san: 'b5',
        then: ['e5', 'Bb7', 'Qg3'],
        kind: 'avoid',
        why: 'One move too early. White opens the centre with e5 while your king is still on e8. Develop with ...Nbd7 first so that e5 is covered.',
      },
    },
    {
      id: 'najdorf-alapin',
      name: 'Alapin, 2.c3',
      kind: 'sideline',
      stemPlies: 2,
      summary: 'A very common club-level choice that avoids the Open Sicilian. You equalise by hitting e4 at once.',
      moves: `
c3 Prepares d4 with a pawn recapture.
Nf6 The c3 square is taken, so White can't defend e4 with the knight.
e5
Nd5 A good square, because c4 will weaken d4.
d4
cxd4 Opens the c-file and gives White a d-pawn to look after.
Nf3
Nc6 Develops with pressure on d4 and e5.
cxd4
d6 Challenges e5 immediately.
Bc4
Nb6 Moves with tempo on the bishop.
Bb5 Pins the c6 knight.
dxe5 Remove the central pawn.
Nxe5
Bd7 Breaks the pin and offers simplification.
Bxc6
Bxc6 Recapture with the bishop so White has to spend a move trading it.
Nxc6
bxc6 Your pawn on c6 firmly controls d5.`,
      middlegame:
        'Fully equal. White has an isolated d-pawn and you have an isolated pair on a7 and c6, but you control d5. The position is calm, which is often not what an Alapin player wants.',
      yourPlans: [
        'Develop with ...g6 and ...Bg7 to pressure d4.',
        'Put a piece on d5, either the queen or a knight, to block the pawn.',
        'Prepare ...c5 when it liquidates your weakness.',
      ],
      theirPlans: [
        'Pressure your c-pawn along the c-file.',
        'Develop quickly with Nc3 and O-O before you finish castling.',
      ],
      arrows: ['g7g6', 'b6d5'],
    },
  ],
}

export const caroKann: OpeningSource = {
  id: 'caro-kann',
  name: 'Caro-Kann Defence',
  side: 'black',
  eco: 'B10-B19',
  tagline: 'A sound structure, with the bishop outside the pawn chain.',
  overview:
    'You support ...d5 with the c-pawn, which keeps the c8 bishop\'s diagonal open. That is the main advantage over the French. You give White a little space and get a position with few weaknesses and good endgames.',
  ideas: [
    'Get the light-squared bishop out to f5 or g4 before playing ...e6.',
    '...c5 is your main break even though it costs a tempo after ...c6.',
    'Trades usually help you. Your structure gets better as pieces come off.',
  ],
  structure:
    'In the classical line you have pawns on c6 and e6 against White\'s d4. You are solid, and the ...c5 break frees your position. In the advance line, you attack d4 and the e5 chain as you would in a French, but with a better bishop.',
  stem: `
e4
c6 Prepares ...d5 with a pawn recapture available.
d4
d5 Challenges the centre immediately.`,
  lines: [
    {
      id: 'caro-classical',
      name: 'Classical, 4...Bf5',
      kind: 'main',
      summary: 'The traditional main line. White gains kingside space and you complete a very solid set-up.',
      moves: `
Nc3
dxe4 Releases the tension to free your bishop.
Nxe4
Bf5 Develops with an attack on the knight.
Ng3
Bg6 Keeps the bishop on the same diagonal.
h4 Threatens to trap the bishop with h5.
h6 Creates the h7 square.
Nf3
Nd7 Controls e5, so White can't plant a knight there with tempo.
h5
Bh7 The square you prepared with ...h6.
Bd3
Bxd3 Trade White's good bishop. Yours has done its job.
Qxd3
e6 Completes the solid pawn structure.
Bd2
Ngf6 Develops the last knight. The other one on d7 backs it up.
O-O-O
Be7 Prepares castling and avoids an exposed bishop on d6.
Kb1
O-O You can castle short. The h5 pawn gains space, but it also blocks White's own play.`,
      middlegame:
        'You have no weaknesses and an easy plan. White has more space and the option of g4 lines against your king. The timing of ...c5 decides whether you equalise comfortably.',
      yourPlans: [
        'Break with ...c5 to open the c-file towards the white king.',
        'Support it with ...Qb6 or ...Qc7 and put your rooks on c8 and d8.',
        'Trade knights on e4 when offered, because it eases your position.',
      ],
      theirPlans: [
        'Plant a knight on e5 and support it with f4.',
        'Open the g-file with g4 and g5.',
      ],
      arrows: ['c6c5', 'a8c8'],
      moment: {
        at: '4...Bf5',
        san: 'Nd7',
        then: ['Qe2', 'Ngf6', 'Nd6#'],
        kind: 'avoid',
        why: 'The move ...Nd7 is playable, but after Qe2 the natural ...Ngf6 allows smothered mate, because the e7 pawn is pinned. If you ever go this way, answer Qe2 with ...Ndf6 instead.',
      },
    },
    {
      id: 'caro-advance',
      name: 'Advance, Short Variation',
      kind: 'main',
      summary: 'White grabs space and you develop the bishop, then hit d4 with ...c5.',
      moves: `
e5
Bf5 The bishop gets out before ...e6. This is why you chose the Caro-Kann over the French.
Nf3
e6 Locks in a solid structure now that the bishop is outside it.
Be2
c5 Attack the base of the chain straight away.
Be3
cxd4 Opens the c-file and removes the base of White's chain.
Nxd4 Hits your f5 bishop.
Ne7 Protects the bishop and develops.
Nd2
Nbc6 Adds pressure on d4 and e5.
N2f3
Bg4 Pins the f3 knight and prepares to remove a defender of e5 and d4.
O-O
Bxf3 Exchange before White organises Nxc6 or h3.
Nxf3
Nf5 A strong outpost that also attacks the e3 bishop.
Bf4
Be7 Prepares to castle. It also supports a possible ...g5.`,
      middlegame:
        'You have traded your bishop for a knight and have two well-placed knights against White\'s bishop pair. The e5 pawn gives White space but also needs protection.',
      yourPlans: [
        'Use the c-file with ...Rc8 and play ...Qb6 to hit b2.',
        'Castle, then consider ...f6 to dissolve the e5 pawn.',
        'Keep the knights on f5 and c6, where they restrict the bishops.',
      ],
      theirPlans: [
        'Solidify with c3 and use the bishops.',
        'Chase the f5 knight with g4, which loosens White\'s own king.',
      ],
      arrows: ['a8c8', 'd8b6'],
      moment: {
        at: '4.Nf3',
        san: 'h4',
        then: ['e6', 'g4', 'Be4', 'f3', 'Bg6', 'h5'],
        kind: 'avoid',
        why: 'Against 4.h4 the automatic ...e6 loses the bishop to a pawn hunt. Answer h4 with ...h5, which stops the pawns from running.',
      },
    },
    {
      id: 'caro-panov',
      name: 'Panov Attack',
      kind: 'sideline',
      summary: 'White aims for an isolated queen\'s pawn and active pieces. You blockade d5.',
      moves: `
exd5
cxd5 Recapture with the c-pawn and keep a pawn in the centre.
c4 Turns the game into a Queen\'s Gambit type of position.
Nf6 Defends d5 while developing.
Nc3
e6 The solid choice. Your bishop stays in for now, but d5 is firm.
Nf3
Bb4 Pins the knight and lowers the pressure on d5.
cxd5
Nxd5 Recapture with the knight to keep d5 as a blockading square.
Bd2 Breaks the pin and defends c3.
Nc6 Develops and puts pressure on d4.
Bd3
Be7 Retreats to cover the kingside. Trading on c3 would only strengthen White's centre.
O-O
O-O`,
      middlegame:
        'The standard isolated queen\'s pawn position, seen from the defending side. As long as a piece sits on d5, White\'s pawn can\'t advance. Simplify where you can and avoid giving White an attack.',
      yourPlans: [
        'Develop the bishop with ...b6 and ...Bb7, or ...Bd7 and ...Rc8.',
        'Reposition with ...Nf6 or ...Ncb4 to strengthen your hold on d5.',
        'Trade minor pieces and aim for an endgame against the d4 pawn.',
      ],
      theirPlans: [
        'Build an attack with Qe2-e4 and Bd3 against h7.',
        'Use e5 as a knight outpost.',
      ],
      arrows: ['b7b6', 'c6b4'],
    },
  ],
}

export const french: OpeningSource = {
  id: 'french',
  name: 'French Defence',
  side: 'black',
  eco: 'C00-C19',
  tagline: 'Let White have the space, then break the pawn chain down.',
  overview:
    'You build a tough pawn chain and attack White\'s centre with ...c5 and later ...f6. The cost is a passive light-squared bishop. The reward is clear plans: you nearly always know which pawn to attack.',
  ideas: [
    'Attack the base of the chain (d4) with ...c5, then the head (e5) with ...f6.',
    'Queenside pressure with ...Qb6 and ...Nc6 ties White to d4 and b2.',
    'Solve the c8 bishop by trading it or by rerouting it with ...Bd7-b5 or ...Bd7-e8.',
  ],
  structure:
    'The closed French centre has White on d4 and e5 against your d5 and e6. White\'s pawns point to the kingside and yours to the queenside, which tells each side where to play.',
  stem: `
e4
e6 Prepares ...d5 with firm support.
d4
d5 Challenges e4 and makes White choose a structure.`,
  lines: [
    {
      id: 'french-winawer',
      name: 'Winawer, 7.Qg4 O-O',
      kind: 'main',
      summary: 'You wreck White\'s queenside pawns and give up the dark squares. Very double-edged.',
      moves: `
Nc3
Bb4 Pins the knight, which renews the threat to e4.
e5
c5 Hits d4 while the c3 knight is pinned.
a3
Bxc3+ Gives up the bishop to damage White's structure for the long term.
bxc3
Ne7 Develops towards f5 and g6.
Qg4 Goes after g7, now that your dark-squared bishop has gone.
O-O The practical choice. You defend g7 with the king and keep your structure.
Bd3
Nbc6 Develops and increases the pressure on d4.
Qh5 Threatens mate on h7.
Ng6 Blocks the diagonal.
Nf3
Qc7 Pressures e5 and supports queenside play.
Be3
c4 Gains time on the bishop and closes the queenside.
Bxg6
fxg6 Capture this way. It opens the f-file for your rook.
Qg4
Qf7 The queen guards the kingside and lines up on the f-file.`,
      middlegame:
        'The position is closed and White\'s attacking bishop is gone. White has a kingside space advantage and the long-term weakness on c3. You have the f-file and a stable structure.',
      yourPlans: [
        'Play ...Qf5 to trade queens or gain activity on the light squares.',
        'Reroute the bishop with ...Bd7 and target the a4 square.',
        'With queens off, White\'s doubled c-pawns become a lasting problem.',
      ],
      theirPlans: [
        'Use the dark squares, for example with a4 and a bishop on a3.',
        'Attack on the kingside with h4-h5.',
      ],
      arrows: ['f7f5', 'c8d7'],
    },
    {
      id: 'french-advance',
      name: 'Advance Variation',
      kind: 'main',
      summary: 'White locks the centre at once. You pile up on d4 and force concessions.',
      moves: `
e5
c5 Attacks the base of the pawn chain.
c3
Nc6 Adds another attacker on d4.
Nf3
Qb6 Attacks d4 and b2 together, which makes the c1 bishop hard to develop.
a3 Prepares b4.
Nh6 On the way to f5. Bxh6 can be met by ...Qxb2.
b4
cxd4 Trade now, before White can play dxc5 or b5 with more effect.
cxd4
Nf5 A third attacker on d4.
Bb2 The bishop is tied to defending a pawn.
Bd7 Develops your worst bishop and clears c8.
Be2
Be7 Prepares castling. The knight on f5 is already well supported.
O-O
O-O`,
      middlegame:
        'White\'s d4 pawn needs constant care and your pieces are well placed. White has more space on both wings. You are equal here as long as you keep asking questions.',
      yourPlans: [
        'Take the c-file with ...Rfc8 or ...Rac8.',
        'Hit the b4 pawn with ...a5 to win the b5 or c4 squares.',
        'Break with ...f6 when White\'s pieces are busy guarding d4.',
      ],
      theirPlans: [
        'Chase the f5 knight with g4.',
        'Finish development with Nc3-a4 and use c5.',
      ],
      arrows: ['f8c8', 'a7a5', 'f7f6'],
      moment: {
        at: '6.a3',
        san: 'Bd3',
        then: ['cxd4', 'cxd4', 'Nxd4', 'Nxd4', 'Qxd4', 'Bb5+'],
        kind: 'avoid',
        why: 'White seems to leave d4 hanging. If you take it straight away, Bb5+ uncovers an attack on your queen and wins it. Play ...Bd7 first, and then the pawn is a real target.',
      },
    },
    {
      id: 'french-tarrasch',
      name: 'Tarrasch, 3...c5',
      kind: 'main',
      summary: 'You accept an isolated pawn and get free development, including the usually bad bishop.',
      moves: `
Nd2 Defends e4 and avoids the Winawer pin.
c5 With the knight on d2, White has less control of d5, so strike now.
exd5
exd5 Opens the diagonal for your c8 bishop.
Ngf3
Nc6 Develops and presses on d4 before White resolves the centre.
Bb5
Bd6 Develops without fearing dxc5.
dxc5
Bxc5 Regains the pawn with an active bishop.
O-O
Ne7 Avoids a pin on the e-file and keeps c6 supported.
Nb3
Bd6 The best diagonal, aimed at h2.
Re1
O-O`,
      middlegame:
        'You have the isolated pawn on d5 but every piece has a good square, which is rare in the French. White wants to block d4 and trade pieces. You want to stay active.',
      yourPlans: [
        'Pin the f3 knight with ...Bg4 to loosen the grip on d4.',
        'Put rooks on c8 and e8 and a knight on e4 when possible.',
        'Use the b8-h2 diagonal to create threats against the king.',
      ],
      theirPlans: [
        'Blockade d4 with a knight.',
        'Trade dark-squared bishops with Bg5-h4-g3 or Be3-d4.',
      ],
      arrows: ['c8g4', 'f8e8'],
    },
  ],
}
