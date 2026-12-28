# Mechanics: creating depth with few rules

Read this when choosing an idea, judging a prototype, or planning to add/remove a mechanic.

## The formula for judging

Depth = maximum richness and surprise for minimum contrivance (P1 9:05). Every rule is a contrivance because someone made it up; the question is what it buys. If two designs give the same result, the one with fewer rules wins.

The eight criteria of Jonathan Blow and Marc ten Bosch that the course relies on (P1 1:01, P2 18:15), turned into questions:

| Criterion | Ask |
|---|---|
| Richness | How many genuinely different situations does this rule generate? |
| Completeness | Will players think "why didn't they do X?" |
| Surprise | Is there any consequence that we ourselves did not foresee? |
| Lightest contrivance | Which rules can be removed while keeping what is good? |
| Strength of boundary | Does this belong to the game's subject? |
| Compatibility | Does its mere presence make another part worse? |
| Orthogonality | Does it care about something another rule already cares about? |
| Generosity | Does the value reach players without chores attached? |

Deliberate difficulty is not on the list. It is only a consequence of a deep subject (P2 67:43).

## The ladder of extension

1. **Subrule**: a mechanic behaves differently in one situation. Stephen's Sausage Roll: push a sausage into a wall and it sticks to the fork. A Monster's Expedition: two logs that fall into the same water cell become a raft (P1 14:07).
2. **Variant**: always behaves differently in one way. The rotatable block shapes in The Witness; the two log lengths (P1 15:08).
3. **Meta mechanic**: an object that turns other objects into variants. The blue beam in Promesst lets the character walk through walls; The Witness's eraser symbol allows another symbol to be wrong, but also demands that there be something wrong to erase (P1 16:09).
4. **A new orthogonal mechanic**: only when the three rungs above are not enough.

### Orthogonality test

For each mechanic write a phrase "cares about ___". A repeated phrase is a red light. Taiji chose four things on a tile grid: region size, symmetry between symbols, number of symbols in a region, local configuration (P1 19:10).

A failed example: adding a "region has 4 cells" symbol next to a "region is exactly a 2x2 square" symbol. The second already contains the first, so combining them only produces redundancy or contradiction. Taiji's rescue: the shape symbol only requires regions of the same kind to be *the same as each other*, and does not require a size (P1 20:11-23:14).

Outside puzzle games, Pseudoregalia has exactly this fault: wall sliding is so easy that it nullifies the more skilful wall kick (P1 55:33). Also ask: *which mechanic, given early, means players never need a better mechanic?*

Orthogonality is a good starting point, not a goal. If A next to B creates nothing new, A and B are still just two separate games (Q1 27:19).

## From the big idea back to the action

Two routes that have succeeded:
- **From a rule**: Braid has time rewind; while programming, Blow saw that some objects could be made immune, and a whole world of puzzles came out of that (GMT 1:01).
- **From a moment of insight**: The Witness started from the image of standing on a mountaintop, looking down and realising that the path just walked is a symbol. The original magic game did not work, so he threw everything away, kept only that image and looked for the smallest reason for players to draw lines (Noclip 18:39-21:45).

The common lesson: when the supporting idea fails, keep the moment and discard the shell.

Sources of ideas when you run dry: game jam themes; "a game I like, with one thing changed"; a demake. Blow warns that a demake is only worth making if the reduced version brings something into relief (Q1 2:02). Ideas from real life work too: a tree trained into a shape in a museum became Taiji's tree puzzles (Q1 29:19).

## Signs that you should cut

- You try drawing a few puzzles and the solving process is annoying. Taiji dropped a background-colour matching symbol after exactly one first batch of puzzles (P2 2:02).
- The mechanic is good alone but does not mesh with the rest: Blow dropped a branch of black and white stone variants that he himself found engaging (P1 53:32).
- Six months have gone by on a technical problem and you still do not know whether it is fun. Ask regularly "do I know yet that it is interesting?" VanDevander once let the machine take away the good part of a puzzle and had to turn the design around (Q2 38:34-40:36).
- Try it on paper first. Most Taiji mechanics worked or failed right on paper (Q1 14:09). Exception: one symbol was cut because players solved it without understanding, and came back later when his craft had improved (Q1 15:10). Put it away, do not delete it.

## Control feel in puzzle games

One sentence to test with: is the barrier between intention and action more interesting than it is annoying? (P1 38:22). Double-size birds in a Snakebird clone had to take two steps before they could turn, so they were constantly annoying. Unusual controls are still acceptable if players master them early and they buy many good puzzles, as in Stephen's Sausage Roll (Q2 44:37-45:41).

Avoid giving one key two meanings depending on the mode. Do not announce a win automatically while players are still adjusting: the great moment is when they believe they are right, and then the game confirms it (P1 28:19-29:19).

## Generating puzzles by algorithm

The sources lean towards no, because a puzzle sequence is a line of communicated ideas and a random puzzle is noise on that line. It only fits when the focus is on a strategic layer above individual levels (Spelunky), or when it is contained in a separate area, like one part of The Witness (Q1 49:36-51:38, Q3 33:37-34:38).
