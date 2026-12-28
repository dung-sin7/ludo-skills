# Layout, flow, layout types, gates

Source: LDB, the pages Layout, Flow, Circulation, Verticality, Critical path, Parti, Typology, Gates.

Contents: 1. Five steps to a drawing · 2. Flow · 3. Choosing a layout type · 4. Critical path · 5. Gates, locks, shortcuts · 6. Verticality · 7. Multiplayer lanes

## 1. Five steps to a drawing

| Step | Do | Stop when |
|---|---|---|
| Goal | Write at least one sentence "the player should learn/feel/do..." and split it into beats | The beats can be read off as a list of things you need |
| Parti | 5 to 10 thumbnails, sometimes 30 seconds each, each with a name | One of them can be named. If you cannot name it, the idea is not clear yet |
| Bubble diagram | At least 3 versions. Bubble = area, size = importance, arrow = path | You know what is big and what is next to what |
| Floor plan | Work down from large masses. About 90% right angles, on the grid. Two or more line weights | Enough for a rough build, without drawing every detail |
| Gameplay notes | Start point, exit, numbered beats, arrows, landmarks, area names | Someone else can read it and retell the experience |

- With many elevations, draw in isometric or add small perspective sketches; a top-down view cannot show height.
- A symmetrical map only needs half of it drawn (Warpath, Team Fortress Classic).
- Leave furniture and architectural detail out of the drawing. The Watch Dogs 2 drawings even leave out wall cameras and neutral NPCs because they do not serve the main idea.
- When Claude makes the drawing: output a character grid or SVG, one cell equal to the minimum corridor width, with a legend and a numbered list of beats. This is a practice proposed by this skill, not by the book.

A drawing cannot be playtested. Some people skip this step (the Super Mario 64 team had only a few sketches and notes), but that was a veteran team whose members understood each other. Teams and beginners should draw.

## 2. Flow

Flow here is the feeling of movement, not the state of flow in psychology. There is no absolutely good flow: the Dust doors in de_dust2 break up the running line, and that is exactly how they create tension. Ask "what is the slowdown here for" instead of removing every slow spot.

**Desire line measurement** in one room:
1. Draw a straight line from the entrance to the destination the eye can see.
2. Draw the path the player is forced to take.
3. Does the deviation between the two have a purpose? A U-shaped staircase deviates more than an L-shaped one. It is worth keeping if you want them to look around the room, want to open a climbing shortcut to the landing, or want to put a ranged enemy there. With no purpose, switch to the L.

| To go fast | To go slow |
|---|---|
| Downhill slopes, one-way drops, even lighting, rounded corners, wide paths | Side nooks, patchy light, hidden turns, sharp corners, doors |

**Circulation** has two layers:
- *In the fiction:* which way would a character who lives here go? A wide path reads as the main one and a narrow path as a side one, unless the form says otherwise (if the big door looks like a garage door, people pick the small one). People looking for the way out follow the main path, people looting follow the side paths. Gone Home chose a mansion because it branches deeply, while modern suburban houses cluster around one central room.
- *Form:* strip out all the decoration, and what masses and lanes will a skilled player or speedrunner see?

## 3. Choosing a layout type

| Type | Suits | Watch out for |
|---|---|---|
| Corridor | You need to control order and time. P.T. makes the player walk one corridor at least 12 times and turns familiarity into fear | Long with no change of rhythm gets boring |
| U-shaped switchback | You want them to see the dead end first and only then the way out | An exit that is too hidden gets people lost |
| Loop around a central pillar | Fast fighting, running in circles to dodge shots | Add a one-way drop if you want a fixed direction |
| Arena / POI | Big fights, locations in an open world. Many ways in and out, a large landmark in the middle | Single player needs gates in both directions, otherwise they stand in the doorway and shoot |
| Hub and spokes | You need a shared identity and a place to rest | A hub that does not change after each return becomes repeated walking. Updating it costs work |
| Loop back | Open-world caves, avoiding backtracking | Too convenient reveals the arrangement |
| One lane | Payload: Badwater Basin | The attacking side must have side alleys |
| Three lanes | MOBA, team shooters | The lanes must differ in character |

In the book, several types exist only as a name with no content yet (string of pearls, pass-through, time cave, figure 8). If the user asks, say clearly that this set has no source on them. Use layout types to think with, not as a form to fill in.

## 4. Critical path

Only for single player. Draw the shortest route through the mandatory content and number the beats.

**Scope-cutting test:** shade every area off the critical path. For each area ask "if I remove it, is the experience goal lost?". If not, put it first on the cut list. Then try removing all of them: if the goal collapses (Gone Home needs wandering to become an investigation), then those "extra" areas are exactly the content to keep.

The price of sticking to the critical path is a space that smells arranged. GoldenEye 007 did the reverse: build the place first, then place the objectives and enemies. It wastes more work but feels real and free. Choose this when sense of place is a pillar.

Non-linear single player: learn from Deathloop, where the three initial lanes always converge on two entrances to the boss area; dead ends and long corridors with no escape were forbidden.

## 5. Gates, locks, shortcuts

- A gate is anything that blocks flow: a door, an NPC, a rockfall, a fight. Classify by **hardness** (hard, soft, hidden exit) and **direction** (blocks going forward, blocks going back).
- Soft gates made of **hard enemies** and **information**: Zelda 1 has 128 world screens, and only two screens and two caves are truly unreachable at the start; the rest is held by strong enemies, by dying sending you back to the first screen, and by mazes whose solution must be bought (GMTK, Zelda 5:07-6:07). Use this when you want a sense of freedom with a sensible order still in place.
- Locks and keys: (1) show the lock before the key; (2) when the player gets the key, remind them of the lock with a window or balcony that looks out on it; (3) if three keys are needed, the lock has three holes. When the lock-and-key structure is complex enough to be a puzzle: skill `ludo-puzzle`.
- A shortcut is a gate that opens from the other side: a one-way door, a drop ladder, a lift.
- Check for dead ends: for each gate, suppose the player missed an item or turned back. Do they still have a way?

## 6. Verticality

- Group elevations into clear levels. At most three levels per area: low, middle, high. A fourth is just another middle level.
- Down is stronger than up. A one-way drop both forces the player into a fight and, in a puzzle game, signals that what is behind them no longer matters.
- "Climb to the top" gives a clearer direction than "head north".
- A gamepad turns slowly and players keep the crosshair at head height: use gentle slopes and distinct flat levels, and avoid enemies appearing from behind. Counter-Strike is also fairly flat because competitive players set low mouse sensitivity.
- Adding elevation "to look good" is a mistake. It needs a reason that can be played.

## 7. Multiplayer lanes

- 1 to 3 lanes. More than that, or with no hierarchy, and it becomes a maze where the two teams never meet.
- Lanes differ in length, exposure and reward. Switching lanes (rotating) must take enough time to be a decision.
- 3 to 4 chokepoints for the whole map, split across the lanes. No position may see all the chokepoints.
