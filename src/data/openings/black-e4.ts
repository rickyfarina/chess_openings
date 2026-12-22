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
Qc7 Backs up d6 and occupies the c-file. This must come before ...b5.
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
      arrows: ['b5b4'],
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
        'Start with ...Nf6 or ...Bf6. The immediate ...b6 leaves the d5 knight short of support.',
        'Then develop with ...b6 and ...Bb7, or ...Bd7 and ...Rc8.',
        'Trade minor pieces and aim for an endgame against the d4 pawn.',
      ],
      theirPlans: [
        'Build an attack with Qe2-e4 and Bd3 against h7.',
        'Use e5 as a knight outpost.',
      ],
      arrows: ['c6b4', 'd5f6'],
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

export const openGames: OpeningSource = {
  id: 'open-games',
  name: 'Classical 1...e5',
  side: 'black',
  eco: 'C44-C99',
  tagline: 'Meet 1.e4 head on with equal space and quick development.',
  overview:
    'You take your own share of the centre and develop naturally. White chooses the opening, so you need an answer to each of the main tries: the Ruy Lopez, the Italian and the Scotch. In return you get sound positions and learn classical chess.',
  ideas: [
    'Hold e5. As long as that pawn stands, White has no easy central advantage.',
    '...d5 is the freeing break. When you can play it safely, you are usually equal.',
    'Develop and castle early, because the centre can open at any time.',
  ],
  structure:
    'Most lines have pawns on e5 and d6 against e4 and d3 or d4. The side that gets its d-pawn break in under good conditions takes over the initiative.',
  stem: `
e4
e5 Claims an equal share of the centre.
Nf3
Nc6 Protects e5 and develops.`,
  lines: [
    {
      id: 'e5-ruy-breyer',
      name: 'Ruy Lopez, Breyer',
      kind: 'main',
      summary: 'You move the knight back to b8 in order to reach a better square. Extremely solid.',
      moves: `
Bb5
a6 Makes the bishop choose.
Ba4
Nf6 Counterattacks e4.
O-O
Be7 Solid. It closes the e-file before White can use it.
Re1 Now e5 is really threatened.
b5 Remove the pressure on c6.
Bb3
d6 Protects e5 and opens the c8 bishop.
c3
O-O King safe, and ready for White's d4.
h3
Nb8 The Breyer. The knight heads for d7, where it supports e5 without blocking the c-pawn.
d4
Nbd7 Rerouted, and it supports both e5 and f6.
Nbd2
Bb7 Attacks e4. The knight on c6 would have blocked this.
Bc2
Re8 Adds more pressure on e4.
Nf1
Bf8 Opens the e-file for the rook and prepares ...g6 and ...Bg7.`,
      middlegame:
        'All your pieces support the centre, and e4 is under steady pressure. White has more space and will bring the f1 knight to g3. Nothing is urgent, so improve your pieces first.',
      yourPlans: [
        'Rebuild the kingside with ...g6 and ...Bg7.',
        'Challenge the centre with ...c5, or with ...d5 if e4 is weak.',
        'Bring the d7 knight to c5 after an exchange on d4.',
      ],
      theirPlans: [
        'Bring a knight to g3 and aim at f5.',
        'Close the centre with d5 and gain queenside space with a4.',
      ],
      arrows: ['g7g6', 'c7c5'],
      moment: {
        at: '4.Ba4',
        san: 'Bxc6',
        then: ['dxc6', 'Nxe5', 'Qd4', 'Nf3', 'Qxe4+', 'Qe2', 'Qxe2+', 'Kxe2'],
        kind: 'know',
        why: 'White seems to win the e5 pawn after trading on c6. You get it straight back with ...Qd4, which forks the knight and the e4 pawn. You are left with the bishop pair and a comfortable game.',
      },
    },
    {
      id: 'e5-italian',
      name: 'Italian Game, ...Bc5',
      kind: 'main',
      summary: 'The quiet Italian. You mirror White\'s development and trade off the strong bishop.',
      moves: `
Bc4
Bc5 Active development that looks at f2.
c3
Nf6 Attacks e4 before White can play d4 comfortably.
d3
d6 Supports e5 and opens the c8 bishop.
O-O
a5 Gains queenside space, prevents b4 and gives your bishop a7.
Re1
O-O Now that White has committed, castle.
h3
h6 Stops Bg5, which would be an annoying pin.
Nbd2
Be6 Offers to trade White's best piece.
Bxe6
fxe6 Doubled pawns, but they control d5 and f5, and the f-file is yours.
Nf1
Qe8 Heads for g6, where the queen points at the king.`,
      middlegame:
        'Your doubled e-pawns are a strength here. They keep White\'s knights out of d5 and f5, and the open f-file gives you play against f3 and f2. You are fully equal.',
      yourPlans: [
        'Put the queen on g6 and the knight on h5, looking at f4.',
        'Double rooks on the f-file.',
        'Keep the c5 bishop, which pins down f2.',
      ],
      theirPlans: [
        'Bring the knight to g3 and challenge your bishop with Be3.',
        'Prepare d4 to open the centre.',
      ],
      arrows: ['e8g6', 'f6h5'],
    },
    {
      id: 'e5-scotch',
      name: 'Scotch, Four Knights',
      kind: 'main',
      summary: 'White opens the centre early. The pin on c3 and a quick ...d5 give you easy equality.',
      moves: `
d4
exd4 Take. There is no good way to hold the tension.
Nxd4
Nf6 Attacks e4 immediately.
Nc3
Bb4 Pins the defender and renews the threat to e4.
Nxc6 Needed, because e4 was about to fall.
bxc6 Recapture towards the centre, supporting ...d5.
Bd3
d5 Frees your whole position at once.
exd5
cxd5 A healthy central pawn.
O-O
O-O King safe before anything opens on the e-file.
Bg5
c6 Protects d5, so the pinned knight isn't overloaded.
Qf3
Be7 Breaks the pin and covers the kingside.`,
      middlegame:
        'You have a sound pawn centre on c6 and d5 and a half-open b-file. White has slightly quicker piece play against your king. Finish your development and the position is balanced.',
      yourPlans: [
        'Put a rook on b8 to pressure b2.',
        'Challenge the g5 bishop with ...h6 when it helps you.',
        'Develop with ...Be6 or ...Bg4, and later push ...c5.',
      ],
      theirPlans: [
        'Build pressure on f6 and h7 with the queen and bishops.',
        'Bring rooks to e1 and d1 and use the knight on e2 or a4.',
      ],
      arrows: ['a8b8', 'h7h6'],
      moment: {
        at: '7.Bd3',
        san: 'e5',
        then: ['Qe7', 'Qe2', 'Nd5'],
        kind: 'punish',
        why: 'The push looks strong but comes too early. ...Qe7 pins the e-pawn, and then the knight reaches d5 and adds a second attacker to c3.',
      },
    },
  ],
}

export const pirc: OpeningSource = {
  id: 'pirc',
  name: 'Pirc Defence',
  side: 'black',
  eco: 'B07-B09',
  tagline: "A King's Indian approach against 1.e4.",
  overview:
    'You let White build a centre and develop behind it, then attack it with pieces and pawn breaks. It is less common than other defences, so opponents often know less. It is also riskier, because White gets real space and attacking chances.',
  ideas: [
    'Hit the centre with ...e5 or ...c5. If you wait too long, you get squeezed.',
    'The g7 bishop and pressure on d4 and e4 are your main assets.',
    'Match your plan to White\'s set-up: against each system a different break is best.',
  ],
  structure:
    'White has pawns on e4 and d4, sometimes f4, against your d6 and g6. After ...e5 and d5 you get a King\'s Indian structure. After ...c5 and dxc5 you get a Sicilian Dragon structure.',
  stem: `
e4
d6 Controls e5 and prepares to attack e4.
d4
Nf6 Forces White to defend e4.
Nc3
g6 Prepares the long diagonal.`,
  lines: [
    {
      id: 'pirc-austrian',
      name: 'Austrian Attack, 4.f4',
      kind: 'main',
      summary: 'White\'s most aggressive set-up. You hit the centre with ...c5 before it rolls forward.',
      moves: `
f4 Threatens to run you over with e5.
Bg7 Develops and watches e5 and d4.
Nf3
c5 Strike right away. Slow moves are dangerous here.
dxc5
Qa5 The point. It pins the c3 knight, so e4 is suddenly weak.
Bd3 Protects e4.
Qxc5 Regains the pawn and stops White from castling at once.
Qe2
O-O Castle now that the centre is less dangerous.
Be3
Qa5 Retreats to a useful square and keeps an eye on c3.
O-O
Bg4 Pins the f3 knight, a defender of d4 and e5.
Rad1
Nc6 Completes development with pressure on d4.`,
      middlegame:
        'You have reached a good version of a Sicilian Dragon. White has attacking chances with f5, and you have the half-open c-file and dark-square control.',
      yourPlans: [
        'Trade on f3 and use the d4 and e5 squares.',
        'Play ...Nd7 to open the bishop and attack c3.',
        'Put a rook on c8 and press down the file.',
      ],
      theirPlans: [
        'Push f5 and bring the queen to the kingside.',
        'Play h3 to make your g4 bishop decide.',
      ],
      arrows: ['g4f3', 'f6d7'],
      moment: {
        at: '7.Bd3',
        san: 'cxd6',
        then: ['Nxe4', 'dxe7', 'Nxc3'],
        kind: 'know',
        why: 'White grabs pawns while the king is still in the centre. ...Nxe4 is the answer: the c3 knight can\'t recapture because it is pinned to the king. The complications are fine for you.',
      },
    },
    {
      id: 'pirc-classical',
      name: 'Classical, 4.Nf3',
      kind: 'main',
      summary: 'White develops calmly. You pressure d4 with the pin and then play ...e5.',
      moves: `
Nf3
Bg7 Develops onto the long diagonal.
Be2
O-O Castle. White has no quick attack here.
O-O
Bg4 Pins a defender of d4.
Be3
Nc6 Increases the pressure on d4.
Qd2
e5 Forces White to decide in the centre.
d5
Ne7 The knight goes to the kingside, as in the King's Indian.
Rad1
Bd7 Keep this bishop. It supports play on both wings.
Ne1
b5 Gains space and threatens ...b4 to undermine e4.`,
      middlegame:
        'The centre is closed, so play moves to the wings. You can choose between ...b4 on the queenside and preparing ...f5 on the kingside. White has more space and slightly better control.',
      yourPlans: [
        'Push ...b4 to drive the c3 knight from the defence of e4.',
        'When b5 is protected, move the f6 knight and break with ...f5.',
        'Support the queenside with ...a5 or ...a6 when needed.',
      ],
      theirPlans: [
        'Support e4 with f3 and then attack your b-pawn.',
        'Bring the knight to d3 and prepare f4 or c4.',
      ],
      arrows: ['b5b4'],
      moment: {
        at: '9.d5',
        san: 'dxe5',
        then: ['dxe5', 'Rad1', 'Qc8'],
        kind: 'know',
        why: 'White opens the d-file and gains time on your queen. Calmly step to c8. The structure is symmetrical, there are no targets, and you have equalised.',
      },
    },
    {
      id: 'pirc-150',
      name: '150 Attack, 4.Be3',
      kind: 'main',
      summary: 'White plans Qd2, Bh6 and a direct attack. Delay castling and start on the queenside.',
      moves: `
Be3 Prepares Qd2 and Bh6.
c6 Hold back the bishop, so Bh6 gains nothing. Prepare ...b5 instead.
Qd2
b5 Threatens ...b4, which would hit the defender of e4.
Bd3
Nbd7 Supports ...e5.
Nf3
e5 Take your share of the centre before White attacks.
dxe5
dxe5 The position is much less dangerous with the centre fixed.
h3
Bb7 Points at e4, ready for ...c5 or ...b4.
O-O
Bg7 Now that White has castled short, this is safe.`,
      middlegame:
        'White\'s attack has lost most of its force because both kings go to the same side. White is a little better developed. Your task is to finish castling and then use your queenside space.',
      yourPlans: [
        'Castle at once.',
        'Use ...a6 and ...c5 to open the b7 bishop.',
        'Bring the d7 knight to c5 when the square is available.',
      ],
      theirPlans: [
        'Undermine your queenside with a4.',
        'Trade dark-squared bishops with Bh6.',
      ],
      arrows: ['e8g8', 'a7a6'],
    },
  ],
}

export const scandinavian: OpeningSource = {
  id: 'scandinavian',
  name: 'Scandinavian Defence',
  side: 'black',
  eco: 'B01',
  tagline: 'Challenge e4 on move one and play the same set-up every time.',
  overview:
    'You remove White\'s e-pawn immediately. It costs a little time because your queen comes out early, but the positions are easy to understand and White has few ways to avoid them. The structure is much like the Caro-Kann.',
  ideas: [
    'The set-up is ...c6, ...Nf6, ...Bf5 and ...e6. The c6 pawn gives your queen a way home.',
    'Get the light-squared bishop out before ...e6.',
    'You are slightly behind in development, so stay solid and don\'t open the game early.',
  ],
  structure:
    'White has a d4 pawn and more space. You have c6 and e6, which control d5 and give nothing to attack. ...c5 or ...e5 frees your game later.',
  stem: `
e4
d5 Challenges e4 immediately.
exd5
Qxd5 Recaptures. The queen will have to move again, and that is the known cost.`,
  lines: [
    {
      id: 'scandi-main',
      name: 'Main line, 3...Qa5',
      kind: 'main',
      summary: 'The classical set-up with a solid structure and a queen that returns to c7.',
      moves: `
Nc3 Develops with an attack on your queen.
Qa5 Keeps the queen active and pins the c3 knight if d4 is played.
d4
Nf6 Develops and controls e4 and d5.
Nf3
c6 Gives the queen a retreat and takes d5 from White's pieces.
Bc4
Bf5 Gets the bishop out before ...e6.
Bd2 Threatens a discovered attack on your queen.
e6 Completes the structure and covers d5 again.
Qe2
Bb4 Develops and meets the discovery by pinning the knight.
O-O-O
Nbd7 Finishes minor piece development.
a3
Bxc3 Trade, as the bishop has done its work.
Bxc3
Qc7 Safely home. The queen supports ...e5 and ...c5.`,
      middlegame:
        'White has the bishop pair and a little more space. You are solid and have no weaknesses. The kings may end up on opposite sides, so each move with your queenside pawns counts.',
      yourPlans: [
        'Castle, usually kingside, and start with ...b5 to gain time on the bishop.',
        'Put a knight on d5 to block the d-file and trade the c3 bishop.',
        'Keep control of e4 with your f5 bishop.',
      ],
      theirPlans: [
        'Play Ne5 and push the kingside pawns.',
        'Break with d5 to open lines for the bishops.',
      ],
      arrows: ['b7b5', 'f6d5'],
    },
    {
      id: 'scandi-nf3',
      name: '3.Nf3, active line',
      kind: 'sideline',
      summary: 'White delays Nc3, so your queen stays in the centre. Castle long and attack.',
      moves: `
Nf3
Bg4 Pins the knight. Without Nc3, your queen isn't being chased.
Be2
Nc6 Develops quickly and prepares to castle long.
d4
O-O-O Puts the rook on d8, opposite White's d-pawn.
Be3
Nf6 Brings out the last knight.
O-O
Qf5 Avoids c4 with tempo and moves towards the kingside.
c4
e5 Opens the centre while your pieces are more active.
d5
e4 Ignore the threat to c6 and create a bigger one.
Nd4
Nxd4 Remove the centralised knight.
Bxd4
Bxe2 Trade before the bishop can be trapped or bypassed.
Qxe2
Bd6 Points at h2. All your pieces face the kingside.`,
      middlegame:
        'The kings are on opposite sides and you have active pieces near White\'s king. White has a queenside pawn majority that will come at yours. Play with energy.',
      yourPlans: [
        'Play ...Ng4 to threaten h2.',
        'Bring the h8 rook to e8 to support the e4 pawn.',
        'Use the e5 square for a queen or bishop.',
      ],
      theirPlans: [
        'Advance the queenside pawns with b4 and c5.',
        'Develop with Nc3 and attack e4, or trade on f6.',
      ],
      arrows: ['f6g4', 'h8e8'],
      moment: {
        at: '10.Nd4',
        san: 'dxc6',
        then: ['Rxd1', 'Rxd1', 'exf3', 'Rd8+', 'Kxd8'],
        kind: 'punish',
        why: 'White takes the knight and misses that the d-pawn was shielding the queen. ...Rxd1 wins her, and White\'s follow-up doesn\'t bring enough back.',
      },
    },
    {
      id: 'scandi-advance',
      name: '2.e5 Advance',
      kind: 'sideline',
      stemPlies: 2,
      summary: 'A common club reply. You get a French or Caro-Kann with your bishop already free.',
      moves: `
e5
Bf5 A better French: the bishop is outside the chain.
d4
e6 Supports d5 and opens the other bishop.
Bd3
Bxd3 Trade White's good bishop.
Qxd3
c5 Attack the base of the chain. You haven't spent a move on ...c6 as in the Caro-Kann.
c3
Nc6 Adds pressure on d4.
Nf3
Qb6 Attacks b2 and d4 together.
O-O
Nge7 Heads for f5, where it attacks d4 again.
dxc5
Qxc5 The c-file is open and White's centre is smaller.
Be3
Qa5 Keeps the queen active and out of reach.`,
      middlegame:
        'You are fully equal and arguably more comfortable. The e5 pawn has lost its support from d4 and needs constant protection.',
      yourPlans: [
        'Put the knight on f5 to hit the e3 bishop, or on g6 to attack e5.',
        'Use the c-file with ...Rc8.',
        'Play ...Qa6 to trade queens when the endgame suits you.',
      ],
      theirPlans: [
        'Use d4 for a knight or bishop.',
        'Gain queenside space with b4.',
      ],
      arrows: ['e7f5', 'a8c8'],
      moment: {
        at: '6.c3',
        san: 'dxc5',
        then: ['Nc6', 'Nf3', 'Bxc5'],
        kind: 'punish',
        why: 'Taking on c5 gives up the centre. You develop with tempo, regain the pawn, and the e5 pawn is left without support.',
      },
    },
  ],
}
