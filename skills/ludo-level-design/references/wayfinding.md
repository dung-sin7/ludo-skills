# Wayfinding and composition

Source: LDB (Wayfinding, Composition, Prospect-refuge); GMTK "Why Nathan Drake Doesn't Need a Compass" (ND); GMTK on Zelda 1.

Contents: 1. Two ways of thinking · 2. Diagnose before adding signs · 3. The signal ladder · 4. Composition tools · 5. Checks · 6. The map in the head · 7. When you want the player to get lost

## 1. Two ways of thinking, and where the sources argue

- **Guiding:** the main path must be the most dominant thing in the frame, and players follow it without noticing (ND).
- **Helping people find the way:** players lead themselves, and the designer only supplies information. LDB rejects the idea of "secret control": players often avoid the main path on purpose to see every side branch first.

What this means in practice: signals must be **readable**; they do not need to be **hidden**. Make the main path easy to recognise, so that people who want to progress can, and people who want to loot know which path to save for later.

The specific disagreement about **leading lines**: ND lists lines and frames as main tools; LDB holds that eye-tracking research does not support them. This skill treats lines as a supplement: use them only once you have contrast, a clear sightline and an obvious path, and keep them only if playtests show they work (inference). The same goes for colour and shape psychology (red is danger, round is safe): LDB rejects it outright; a colour has meaning because the game teaches it and uses it consistently.

## 2. Diagnose before adding signs

When someone gets lost, work out where it broke:

| In their head | What you see them do (inference) | Broken at | Fix |
|---|---|---|---|
| Does not know what to do | stands still, opens the menu, tries everything at random | Goal | Restate the goal, show the destination |
| Knows the destination, cannot see the way | hugs walls, sweeps the camera around the room | Visibility | Open the sightline, light the exit |
| Sees the way, thinks it is not passable | looks straight at the path and turns away | Affordance | Make the signs for grabbing, climbing and opening consistent |
| Can move but goes in circles | returns to the same spot, hesitates, takes the same branch again | Orientation | Landmarks, areas that differ from each other, a clear loop back |
| Sees the way but goes elsewhere on purpose | looks at the main path, takes a branch, then comes back unaided | Nothing | Leave it alone, or reward the side branch |

**"Can I just add an arrow?"** An arrow only cures not knowing which way to turn; it does not cure an unclear goal or a path that is hard to read. Separate two kinds:
- *In the world* (paint on a cliff, area name signs): fine to use, placed at the exact fork where people get stuck, after you have tried light, the ground and landmarks.
- *Floating on the HUD*: should be help that is turned on when needed or appears after the player has struggled. In one small study of five people, nobody felt BioShock-style arrows made the game better (`ludo-game-feel`, file hud-and-ui-space).

**Where everywhere looks the same** (mines, sewers, caves, spaceships), suggestions from the skill: one mark that runs continuously only along the main path (rails, a string of lights, a water pipe) and breaks off at side branches; at each major junction, a landmark with a completely different shape; change the material or sound per area; on mandatory stretches, block the wrong direction with terrain. Break the convention in one place and it stops working for the whole area.

## 3. The signal ladder, from light to heavy

The percentages are the LDB author's estimates, which he himself calls unscientific. Here they serve only to **set the order**; when answering the user say "lighter, stronger" and do not give the numbers.

| Level | Tools (estimated share of people who notice) |
|---|---|
| Subtle, 1-20% | place associations (1), familiar architectural type (4), following an NPC or animal (7), odd detail (10), sound (15), familiar room shape (20) |
| Clear, 35-60% | composition and sightlines (35), light and colour (40), signs in the world (40), the game's conventions (45), traces that tell a story (50), ground with a function such as jutting planks or rails (55), repeating a signal already taught (60) |
| Situational, 70-93% | scripted scene (70), trail of items (80), cutscene (90), dynamic direction marker (92), enemies attacking (93) |
| Direct, 95-98% | pits and drops (95), always-on HUD (97), walls (98) |

How to use it: start at a light level, playtest, and only climb a level at the exact spot where people get stuck. A **mandatory** path needs at least one signal at the Clear level or above plus walls blocking the wrong direction; a **secret** room only needs the Subtle level (inference from the table). Noticing a signal does not mean following it: enemies standing in front of a door say "this is the main path" and at the same time push away a player on low health.

## 4. Composition tools

- **Three habits of the eye** (LDB, using the opening plaza of HL2): nobody looks up unless something draws them; players look in the direction they are moving; the eye catches contrast and movement. If you want them to see the tower, aim a doorway straight at it and have birds fly up.
- **Contrast with a fixed meaning:** one colour for one job, used through the whole game. Mirror's Edge uses red, Uncharted yellow, Tomb Raider white (ND 4:22).
- **Push and pull:** enemies and danger push, items and landmarks pull.
- **Landmarks must be useful:** visible from many places, and located where the player will go or needs them for orientation. A tower that is only painted on the skybox helps nobody (LDB).
- **Ground:** clearly separate what can be walked on from the boundary.
- **Camera:** let the destination fall in the middle of the frame while the player moves naturally, without grabbing control (ND).
- **Space first, screenshots later:** create contrast with height, density and direction. A corner that looks good when standing still does not prove the level is good.
- **Prospect-refuge:** a 2016 review of 34 studies supports the "people like open views" half and does not support the "people like hiding places" half (LDB). In a game, safety comes from the game state, not from the shape of the room.

A warning about fake doors that look the same: players learn the rules from every attempt. The Last of Us Part II covers houses you cannot enter with dense ivy and clears it from houses you can; that meaning only holds when every artist follows the same rule.

## 5. Checks

1. **Squint:** blur a screenshot at each decision point. Is the most prominent thing the one you want them to see? (ND 6:00)
2. **Turn off the help:** turn off the HUD, objective markers and guidance vision. Can you still get through? (ND tries this with Mirror's Edge)
3. **Blind play by a stranger:** no instructions; note where they stop for more than a few seconds, turn their head, or go backwards.
4. **Go back:** stand at the end of the level and walk back. Are the signals still correct?
5. **Redraw the map from memory** after playing. An area that disappears or is connected wrongly is an area without identity. The idea comes from the Mapstalgia collection mentioned by LDB; using it as a test is this skill's proposal.

How to run the session: skill `ludo-playtest`.

## 6. The map in the head

Kevin Lynch's five elements, used as a checklist for large levels: **paths, edges, districts, nodes, landmarks**. Each area must answer: where is its main path, where is its edge, how does it differ from the area next door, at which node do they meet, which landmark can be seen.

Signs have four jobs; do not mix them up: information (where you are), direction (placed at forks), identification (placed at the destination), regulation (what is forbidden).

Players also have many ways to find their way: following traces, guessing from common sense (in a hospital, where would the operating theatre be), aiming for something tall, reading a map, following someone else. A good level supports at least two of them (inference).

## 7. When you want players to get lost or explore for themselves

- Too many landmarks, signs and lures turn a place into a theme park. For real wilderness, cut back.
- Zelda 1: "lost" but still fair, thanks to a small world that can be learned, secrets that are not mandatory, and hints scattered among the NPCs (see `pacing-and-teaching.md` section 6).
- Marek Kapolk's zk map: scatter blocks almost at random, walk it yourself, and patch only the absurd dead ends. According to Bennett Foddy, a path laid out in advance, however skilfully, kills the feeling of making your own way. Choose this only when finding your own route is a pillar, and remember to test the risk of getting hard-stuck.
