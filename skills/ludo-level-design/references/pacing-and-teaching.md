# Pre-production, pacing, teaching a mechanic in 4 steps

Source: LDB (Pre-production, Pacing, Research, Worldbuilding, Scope); GMTK "Super Mario 3D World's 4 Step Level Design" (SM3DW), "Zelda 1" and "FPS campaign" by Mark Brown; a video essay on fast travel.

Contents: 1. Pre-production · 2. Beat plan · 3. Pacing rules · 4. Four steps to teach a mechanic · 5. Shooter campaigns · 6. Open worlds · 7. Fast travel · 8. Just enough research and worldbuilding

## 1. Pre-production

Plan according to project size:

| Size | What to lock |
|---|---|
| Jam, one person | Idea in 1-2 sentences; tool; how long it is, how many levels |
| Ordinary project | Add 2-3 pillars, an experience goal for each level, mechanics, asset list |
| 3 or more people, or over 3 months | Add pacing, research, setting, scope by week and a list of what can be cut |

The **experience goal** is written from the player's side: "In this level, the player should [learn/feel/do]...". Test: imagine them telling the story after playing. Nobody says "I enjoyed the non-linearity"; people do say "at first I was surrounded, then I took the high ground". Adding 2 secondary goals (pacing, setting) often generates the layout by itself: fight many enemies + feel overwhelmed at first + defend a camp from zombies suggests a fight that opens in a tight, nearly surrounded spot, with a campfire used as a weapon.

If the **mechanics are not locked**, do not build a real level. Build a wide test gym with many kinds of floor, gaps, platforms and enemies. Design for the game that exists, not for a "genre": swap levels between Doom, Mario 64 and Thief and all of them break, even though all three are 3D games about finding the exit.

**Scope:** beginners should imagine the smallest project, then cut another 50%. Make a vertical slice to measure real speed: if 10% of the content took 5 months, the rest is about 45 months. The number of iterations is usually underestimated: Neon White shipped more than 100 levels and discarded about twice that number; Smackdown alone went through more than 50 revisions.

## 2. Beat plan

A beat is one complete segment: an area, an event, an activity. Choose the form of the document:

| Form | Use when |
|---|---|
| Beat table (list) | The default, a linear main path |
| Flowchart | Many tactics, many branches, puzzles |
| Intensity graph | You need to balance tension and rest |

Four kinds of beat Valve used for HL2: Episode Two and Left 4 Dead: exploration, combat, staged moments (dialogue or scripted scenes), puzzle solving. The horizontal axis is minutes, the vertical axis is intensity 0-5. Define "intensity" before scoring: in Journey it is excitement and connection, not difficulty.

Beat table template:

| # | Area | Minutes | Type | What the player does | Newly learned / reused | Intensity 0-5 | What the player knows now | Why this beat follows the previous one |
|---|---|---|---|---|---|---|---|---|

The last column catches mistakes fastest: if you cannot answer it, the order is arbitrary.

**Pile of beats:** combat or puzzle games should make dozens of separate fights or puzzles, playtest them, keep the good ones, and only then arrange them. Portal did this.

**Set piece:** plan at least one, the thing that excites you. It is expensive, it should not be skippable, and if it can play out in three ways it costs as much as three set pieces. People new to the tool should make a very small one.

## 3. Pacing rules

- Open slowly: have a place to try the buttons before fighting. Half-Life opens with a 6-minute train ride; Doom and Quake also open in a quiet room.
- Alternate tension and rest. A boss fight that runs past about 10 minutes easily becomes tiring (LDB, Pacing).
- The final fight should not be the peak of difficulty. The last boss of Dark Souls has easily read attacks, the last puzzle in Portal is simple and foreshadowed, and the last level of HL2 makes the player overpowered. Put the skill peak before that and use the end for payoff.
- Vary things as music does: set up a pattern of repetition, accent and rest, then break the pattern. You need a pattern before you can break it.
- Multiplayer: rhythm emerges from running time, layout and rules; it cannot be scripted.

## 4. Four steps to teach a mechanic

Koichi Hayashida's framework in Super Mario 3D World, inspired by kishōtenketsu (SM3DW 0:56-2:01). One idea per level, used for about 5 minutes and then dropped.

| Step | The level's job | Example: Cakewalk Flip (panels that flip when you jump) | Check question |
|---|---|---|---|
| 1. Introduce | Let them use the mechanic where a mistake does not kill | The first panel sits above a lower floor; falling costs no life | Can the player see the rule without text? |
| 2. Develop | Same mechanic, no safety net, higher demands | Climbing a wall with flipping panels | Is any failure caused by something not yet taught? |
| 3. Twist | Change the context, or combine with **one** thing already known | Flipping panels inside the blast range of an enemy met earlier in the level | Do they have to think differently, or is it just harder? |
| 4. Conclude | One last, short chance to show off | The flagpole section reuses the flipping panels | Does someone who has just learned it feel skilled? |

Procedure when the user brings a mechanic:
1. Write the rule in one sentence, "when A, then B". Two or more sentences means splitting it into two levels.
2. List the ways it could be misunderstood. Step 1 must expose each of them without punishment.
3. List 5 to 8 variations: change the timing, direction, distance or quantity, combine with an enemy, combine with an obstacle, reverse the purpose. Pick the variation that changes *how they think* for step 3, and the one that changes *difficulty* for step 2.
4. Check that everything used in step 3 has already appeared earlier.
5. Place optional collectibles for skilled players (green stars, stamps): further twists or harder versions that do not block the main path.
6. Decide: throw it away or reuse it? If a later level reuses it, there is no need to teach it again, only to give a reminder.

Output: a 4-row table, each row with the geometry (sizes from the project's metrics), what the player has to realise unaided, the consequence of a mistake, and the sign to watch for in playtests.

Exceptions and disagreements:
- **Distance between steps.** LDB describes Portal's three-beat form of teach, test, twist and stresses that the twist beat does *not* come right away: the fling is taught and tested in chamber 10 and twisted in chambers 12, 15, 18. Mario twists within the same level. Choose the Mario style for a mechanic used once, and the Portal style for a core skill that must be remembered for a long time (inference from the two sources).
- Super Mario Galaxy packs many ideas into one level: more surprising, but the mechanics have no time to mature and sometimes it has to lean on ordinary tutorials (SM3DW 2:51-3:32). Accept this if surprise is a pillar.
- Open levels like Captain Toad's can still follow this framework, but more loosely, because the order cannot be enforced (4:02).
- Teaching through geometry: the first Super Mario Bros. has the mushroom bounce off a pipe and come back towards the player. It is hard to avoid even if you want to, so everyone learns that mushrooms are good (4:02).

Difficulty and skill building: `ludo-balance`. Teaching inside puzzles: `ludo-puzzle`.

## 5. Shooter campaigns

From a comparison of Doom 2016 and Titanfall 2 (GMTK, FPS):
- Pacing has two axes: **how often there is a new idea**, and **how often the type of activity changes**. Titanfall 2 switches between shooting, wall-running, Titans and story; the time machine in "Effect and Cause" lives in only one level and is then taken away before it gets boring (6:06-8:07).
- Doom has an excellent combat loop but drops from intensity 11 to 0 when you go looting; however good the fighting is, it gets boring without change (4:03-5:05). Rest must be a lighter beat, not an empty hole.
- **The system must reward the playstyle you want, and the space must allow it.** Titanfall 2 wants wall-running and shooting at the same time, but its arenas are mostly big boxes while the wall-running sections have few enemies, so players take cover as usual. Only the Gauntlet training course, a winding corridor with scattered groups of enemies, manages it (9:09-10:09).
- Test: play the fight in the safest, most boring way. If that still wins comfortably, fix the layout or the reward.

## 6. Open worlds

- Do not draw one line. Draw **rings** around the objective, smaller and denser as you go in; the outermost is a safe place to observe. Assassin's Creed does this (LDB, Pacing).
- Zelda 1 guides without showing it (GMTK, Zelda 5:07-8:09): the world is small (16 x 8 screens), so it can be learned by heart; winding paths make it feel big; the first three caves are easy to meet while wandering; NPCs give hints that are cryptic but true; secrets are not mandatory. Checklist: does 30 minutes of random wandering lead to content at the right skill level? Does someone who is stuck have a source of hints inside the game? Is any hidden part mandatory?
- Warning: a vague hint must still be correct. Many of the "mysteries" of the English version of Zelda 1 are just translation errors. If your game has several languages, recheck every hint after translation.
- A place the player must return to many times should be central and easy to reach. Skyrim's High Hrothgar stops being fun after the first climb (Fast travel 3:07).

## 7. Fast travel: curing the disease or hiding it

Players have two mindsets: when **exploring** they enjoy stopping at a cave; when **on a mission** they skip everything unrelated. Roadside content only helps the first mindset (2:07). Before adding fast travel, ask:

1. Is there anything to get better at in movement, or is it just holding the forward key? (Prototype, Arkham City and Sunset Overdrive turn it into the challenge of staying off the ground.)
2. Does travelling by hand earn anything? (Oblivion raises running and jumping skills.)
3. Are the events along the way varied enough? The third toll robber is no longer interesting.
4. Does the journey belong to the mission? Try changing "meet X at Y" into "find a way to Y", with several routes: help the ferryman in exchange for a ride, or risk a cave full of monsters.

If it is still needed, the video's author proposes three constraints: a reason in the world (ship, magic), a real price (money, missed opportunity, danger), and travel only between fixed points. This is one person's view; people with little time and people with accessibility needs have legitimate reasons to want to travel fast, so weigh it against the game's audience (inference).

## 8. Just enough research and worldbuilding

- Before building a real place: recreate it accurately in a draft that will not be used in the game, to expose questions about structure. Untitled Goose Game dropped its imagined blockout, strolled through English villages in Google Street View, and then took its layout from a real street.
- Researching other levels: read what the makers said, play and take notes, watch others play. The author of de_dust dropped a dark, square tunnel and replaced it with a shallow slope out in the sun leading down to the short path.
- Minimum worldbuilding is three sentences, each with "how does the player find out?": who built this place; who is here now; what can the player change. Do not write 20 pages of history for a level that may be cut. Deeper storytelling: `ludo-narrative`.
