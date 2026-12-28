# Rapid prototyping and shortening the loop

GDC = Game Design Concepts by Ian Schreiber, L = Level. One iteration consists of design, prototype, playtest, evaluate. You can hardly playtest faster than the length of the game, so the stage you can shorten most is prototyping (L4). It follows that a 5-minute game allows far more iterations than a 10-hour one; if the game is long, cut out a short playable slice.

A comparison to persuade people reluctant to work on paper: 15 minutes of prototyping plus 1 hour of play can prevent months of programming in the wrong direction (L2). A project that spends 18 months of a 2-year budget on programming has almost no room left to fix the design.

## Paper or digital

| Question to answer | Choose | Reason |
|---|---|---|
| Are the decisions interesting? Are resources tight? | Paper | Rules change with an eraser |
| Level layout, enemy and ammo placement at a rough level | Paper on a grid | Discards bad options before building |
| Timing, dodging, jump feel | Digital | Paper turns reflexes into dice |
| Information hidden from all sides (fog of war) | Digital, or paper in the style of Battleship/Clue | Manual bookkeeping is very heavy |
| Dense formulas | Spreadsheet first | If the calculation is the core itself, think again: perhaps the machine is having the fun in place of the person (an idea of Sid Meier's, cited in L4) |
| Dynamic interface | Digital | Paper only tests static layout |

A paper prototype has a hidden effect: it forces real design. You cannot put "about 50 cards, work it out later" on the table.

Beware of two cases where a prototype deceives:
- Beautiful graphics and technology hide bland gameplay.
- Tabletop RPGs: a good game master rescues bad rules, a poor one kills good rules (L2). Change the game master before concluding.

## Putting real-time action on paper

1. Make one turn equal a fixed span of time, e.g. 3 seconds.
2. Everyone chooses an action face down and reveals together, to keep simultaneity.
3. Aiming or dodging skill becomes dice with a probability you set in advance.
4. Space becomes a grid.

A shortened example from L4: an FPS on hexes, 2-6 players, four cards each (move up to 2 cells; turn; move 1 cell and turn 60 degrees; shoot). A few turns immediately reveal that the rule "who can see whom" has not been defined. That is the value: a paper prototype finds the questions you did not know you had not answered.

Useful for: comparing weapons relatively, trying layouts, estimating enemies and health. Every number must be checked again once on the machine.

## Choosing a grid

| Grid | Gain | Lose |
|---|---|---|
| Square | Familiar, easy to block paths | Diagonal moves cover about 1.4 cells and need a rule |
| Hex | Even distances, easy to go around obstacles | Looks "nerdy", hard to draw square rooms |
| No cells, measured with a ruler | Precise | Pieces get knocked, arguments |

## Toolbox

Paper, 3x5 cards, coloured pens, scissors, clips, coloured beads, coins, dice with 4 to 20 sides (serving as both pieces and health displays), and a notebook used only for playtests. Sleeving cards: print on paper, back it with an old card, put it in a sleeve; at 2.5 x 3.5 inches you can fit 8 or 9 cards on a letter sheet (L14).

## Adding and cutting features

- Build the core first. Stacking rules on a weak base only hides the illness.
- List every idea, then strike them out until you cannot strike any more. Ask another designer to do the striking; they have no feelings for the list.
- Add one rule at a time. Treat it like a unit test: after adding it, does the core still run?
- Be ready for dozens of iterations.
- When the prototype is stable, write the rules down at once with your test notes. In a few months you will forget why you dropped the other option.

A warm-up exercise when stuck: take Battleship, change exactly one rule and play again. Variants in L4: ships that have not been hit may move; a sonar scan of a 3x3 area returns the number of cells containing ships; a hit lets you shoot again; a 6x6 grid. Record the difference in decisions, not "more fun".

## Once it is on the machine: cut the delay between changing and seeing

Bret Victor sets out a principle: creators must see the consequence of what they do immediately, with no delay and nothing hidden. He illustrates it with a platformer: pause the game, rewind, change a parameter, and the machine replays the recorded sequence of key presses (12:07-13:07); then he draws the future trajectory so the jump can be adjusted until it just fits (13:07-14:09).

When helping the user build tuning tools, propose them from cheap to expensive (the order is inference):

1. All feel constants in one file or table, hot-reloaded on save.
2. An in-game slider for the constant under discussion.
3. A key that jumps straight to the section being tested and resets within a second.
4. A ghost of the old value beside the new one. Victor stresses showing the comparison, not only the data (25:37).
5. Draw the trails of character and projectiles.
6. Record input and replay it. This needs a deterministic simulation: fixed time step, fixed random seed. See `ludo-programming`.

A test for the tool: from thinking "let me try another number" to seeing the result, how many seconds pass? If a rebuild is needed, people will only try what they are already sure of and miss chance discoveries. Victor came across a shimmering effect only by dragging a number back and forth (4:00-5:00), and got the idea of reversing gravity from fiddling with parameters (14:09-15:10).

## When to throw a prototype away

Throw it away when other designers play it and nobody can point to a moment worth keeping. Dropping early is cheaper than dropping late (L11). Before you do, try listening: sometimes the game wants to become something else, and the part testers are excited about is not the part you meant to make (L12).
