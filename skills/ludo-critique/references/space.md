# Reading game space and architecture

Read this file when the thesis touches maps, levels, open worlds, recreations of places or history, or the feeling of "being in a place". To **build** a level, go to `ludo-level-design`; this file is for **reading** a level that already exists.

Source codes: GWA = *Game | World | Architectonics* (edited by Bonner, 2021); LT = *Ludotopia* (edited by Aarseth and Günzel, 2019).

## Contents
1. Choosing a tool
2. Two layers: walkable and visible
3. Measuring sightlines and the decision graph
4. Boundaries and semantic fields
5. The constellation of atmosphere in one frame
6. Open worlds: breathing room, sightlines, things to do
7. Recreating real places and the past
8. Impossible spaces
9. More reading angles
10. Traps

## 1. Choosing a tool

| Question | Tool | Section |
|---|---|---|
| Why do I get lost, tense up, slow down here? | Isovists, decision graph | 3 |
| Who does this world treat as "us" and who as "them"? | Lotman's semantic fields | 4 |
| What does this scene use to evoke the feel of an era? | Constellation of atmosphere | 5 |
| Why is this open world large but not free? | Three aspects of openness | 6 |
| What has the game done to the real city? | Topography and topology | 2, 7 |
| Why is this space unsettling? | Broken assumptions | 8 |

Choose one or two. Use them all and the piece becomes an inventory with no thesis.

## 2. Two layers: walkable and visible

Aarseth separates game space into **topography**, what the machine draws for the player to see, and **topology**, the area where the player's token can actually move. The two layers overlap but are independent (LT, Aarseth).

How to do it:
1. Draw a map of walkable areas only, with all decoration removed.
2. Put it next to a screenshot of the same place.
3. Mark every mismatch: painted doors, low fences you cannot climb, invisible walls, fake borders.
4. For each mismatch, ask: does the player notice, and are they punished for trusting the picture?

Examples in the source: Half-Life 2 is a single-path corridor disguised as an open world; the hills and mountains of Far Cry 2 (a 50 km² world) form a maze shaped much like Pac-Man. A mismatch is not automatically a flaw. Players overlook a character's hand passing through a wall, but they are disappointed when the setting promises a landmark that the playable path does not let them see, as in Aarseth's complaint about the city tracks of Project Gotham Racing.

## 3. Measuring sightlines and the decision graph

Martin analyses level 6-3 of Wolfenstein 3D with Hillier and Hanson's **space syntax** (LT, Martin). You can do it with pen and paper:

**a. Isovist (the area visible from a point).** At points along the main route, estimate the visible area: small, medium, large. Join them into a sequence.
- Level 6-3: it swells and shrinks regularly, because seven clusters of rooms are almost identical. The repeating rhythm removes landmarks.
- Level 2: it contracts only once, along a spiral path.
- Read it together with the combat rules: in Wolfenstein 3D a wide isovist is usually **safer**, because regular soldiers have no long-range weapons. In a game with sniping it may be the reverse (inference). Do not assign "wide = dangerous" before looking at the rules.

**b. Decision graph.** Node = junction or dead end; edge = connecting path. Set the entrance as the root and count the levels to each goal.
- In 6-3 the main key is nine decision levels from the entrance, and if paths are chosen at random with equal odds the chance of getting there directly without backtracking is under 1%.
- Sort nodes into three kinds: **mandatory**, **possible** (on one of the routes), **missable**.

**c. Integration.** For each node, compute the average number of steps to every other node. A low average = a central place, where lost players tend to return, good for a landmark.

Limit stated by the author himself: integration predicts well for places where many people move in many directions (streets, museums) and poorly for levels with a fixed goal. The key sits in an isolated corner, yet everyone has to go there. It is more useful when the player is lost or exploring. To talk about real behaviour you need movement data or interviews.

**d. Counterfactual test.** Add or remove one path and redraw the graph. If the centre shifts, that path carries the structure of the level. This is how to turn a criticism into a proposed change.

## 4. Boundaries and semantic fields

Schrape uses Lotman: a story world is divided into opposing **semantic fields**; an **event** is the moment a boundary between them is crossed; the protagonist is the one who can cross, while others are bound to their place (LT, Schrape).

For each area, fill in three layers:

| Area | Topology (relations) | Topography (what you see) | Meaning (what value it is given) |
|---|---|---|---|
| example A | left, below, edge | concrete houses, rubbish bins | poor, angry |
| example B | right, above, centre | greenery, large buildings | rich, powerful |

Then ask:
1. Who can cross the boundary and who cannot? What is the player exempt from?
2. Does crossing the boundary change the **rules**, or only the scenery?
3. Does the opposition repeat elsewhere (faction scores, UI)? When many layers coincide, the game's argument is strong and also easily crude.
4. Does the game later reinforce that opposition or dismantle it?

Sample case: Global Conflicts: Palestine builds its map and two score bars as two facing blocs, which is easy to navigate but distorts; later, the conversations begin to unsettle that opposition. At the checkpoint, the journalist controlled by the player always gets through; that very exception shows that others do not. Lesson for the critic: **do not conclude from the map alone, follow the play through to the end.**

Schrape takes his reading of September 12th one step further: the rules say violence is counterproductive, but the spatial arrangement still puts the player in an all-powerful position looking down on passive characters. Rules and space can say two different things; that is often where a good thesis lies.

An adjustment when applying this to games: many games do not tell stories by crossing a boundary but by **delaying** the crossing. In Space Invaders you lose at the very moment the boundary is crossed; Super Mario Bros. splits the road to the final castle into 32 levels.

## 5. The constellation of atmosphere in one frame

Zimmermann proposes moving from the play situation to the **constellation**: stop at one scene and look at how its parts together create an impression (GWA, Zimmermann).

Checklist for a screenshot: UI; sky; architecture; statues and objects; plants; ground material; side characters; player character. Add **sound**, which a screenshot cannot hold.

For each item note whether it strengthens, breaks or is neutral to the atmosphere. Then write one sentence on which item **carries** the impression: take it away and does the scene still stand?

Sample case: the port of Naxos in Assassin's Creed Odyssey. The temple cannot be entered, but it still does a job: it leads the eye and paces movement. Things that break the atmosphere according to the source: identical copied buildings, display glitches, the UI, details that knowledgeable people see as wrong.

## 6. Open worlds: breathing room, sightlines, things to do

Schnaars reads The Legend of Zelda: Breath of the Wild as an answer to the formula of unlock towers and icon-packed maps (GWA, Schnaars). Use its three aspects as a comparison table:

1. **Breathing room.** Do quests lock the player into an area? Do map markers point straight at the place of completion or only at the quest giver? Do towers reveal terrain or dump icons? In BotW players place their own markers.
2. **Exploration.** Does the terrain hide and then reveal so as to force a choice between going round and climbing (the triangle rule)? Are there pairs of viewpoints and hiding places (prospect-refuge)?
3. **Things to do.** Does the system answer what the player tries? How many times does the game suggest "you can do this" and then refuse? Is trial and error cheap?

Ten-minute test (this skill's tool): turn off quest markers, set out from a high point, and record every change of direction and its reason. If the reason comes from the scenery, the space is leading; if it comes from an icon, the UI is leading.

Two notes from GWA: an open world is a **way of staging** space and time more than a genre (Bonner), and freedom inside it is still set in advance by the developer. So ask "what is the feeling of freedom made from" instead of "is there freedom".

## 7. Recreating real places and the past

**Bending space for gameplay (ludoforming)** means turning a real, historical or fictional place into a game world (LT, Aarseth). Record the operations:
- **Select**: which pieces are kept and which are dropped?
- **Cut and splice**: S.T.A.L.K.E.R.: Call of Pripyat rearranges real areas into a new map.
- **Compress**: The Lord of the Rings Online shrinks a 200-mile road in the story to about ten minutes on horseback.
- **Bend for balance**: where is it harder or easier than the original?

More faithful does not mean better to play. Aarseth finds that the area kept closest to the real site in S.T.A.L.K.E.R. is the weakest one, and that Brothers in Arms rebuilds its battlefields carefully but plays dully. This is the author's personal judgement.

For the past, separate three words (Zimmermann):
- **Accuracy**: matches the historical record.
- **Authenticity**: the *feeling* of touching the past, which is subjective.
- **Plausibility**: fits what the player already imagined.

Writing "this game is authentic" without saying which kind is a mistake. A game can get details wrong and still feel real, and the reverse. Watch for surfaces so perfect that they hide where historians still disagree (Beil, in *Paratextualizing Games*).

For Vietnamese subjects (inference): make a table of "real place / place in the game / operation / gained / lost", and ask a local to read the last column.

## 8. Impossible spaces

Backe reads Antichamber and P.T.: what is shaken is not only how we see but also the belief that objects stay there when we turn away (GWA, Backe). Five questions (rearranged from this chapter):
1. Which everyday assumption does the game break: that objects persist, that paths are reversible, that the inside is smaller than the outside?
2. Is the technical trick (usually instant teleportation) hidden or exposed?
3. Can the new rule be **learned**? Portal is strange but stable, so it can be solved. P.T. allows at least three ways to understand its looping corridor and confirms none of them.
4. What meaningful action does the player still have? At minimum, control of their steps.
5. Does the uncertainty serve fear, a puzzle or a theme?

## 9. More reading angles

- **Social places**: markets, squares and taverns show who holds power; the player is usually an outsider (GWA, Giappone and Vella).
- **The maze as a decision support system**: each choice eliminates options, while the frame of choice is already in the algorithm (GWA, Nohr).
- **Photo mode**: the player observes and acts at the same time, like a tourist (GWA, Rizov).
- **Glitches as data**: music that changes when the camera rotates reveals how the game ties sound to space (GWA, Erbe).
- **Two ways of seeing one level**: Martin shows that the top-down map of Wolfenstein 3D is a secret that splits fans into two classes, while someone walking through the level does not see that shape. Always say whether you are analysing the map or the experience of walking in it.
- **Distance to danger**: Möring reads game space as the gap left between the character and whatever can end the run. The closer it gets, the fewer the choices, until only what must be done remains. It applies even to a budget running dry in SimCity (LT, Möring).
- **Places to dwell**: besides paths there are also places to return to, such as a camp, a house, a campfire. Ask whether the player has a reason to stop and tend it, or whether there is only a house icon (LT, Vella).
- **Steering a character or being there yourself**: Dubbelman separates games that let us control someone else's fate (Heavy Rain) from games that stage events happening to us (Half-Life). Neither is better (LT, Dubbelman).
- **Procedurally generated space**: what needs critique is the range of possibilities and the parameters, not one particular map; look at many generations (LT, Wolf).
- **Space whose meaning changes because of players**: the lake in Winterspring in World of Warcraft is remembered for the funeral raid, not for its original design (LT, Aarseth calls this reverse direction deludification).

## 10. Traps

- Describing beautiful scenery and stopping there. Always connect the scene to an action or a decision.
- Deducing the player's mood from the map. A map gives hypotheses; behaviour needs data.
- Analysing a still image and forgetting sound, motion and time.
- Calling a game "apolitical" because it has no political dialogue. Boundaries, maps, and poor and rich areas are already choices.
