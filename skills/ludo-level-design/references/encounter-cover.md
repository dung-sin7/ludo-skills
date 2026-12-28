# Encounters, cover, map balance

Scope: the **spatial** side of combat. Attack, health and boss design: `ludo-combat`. Source: LDB (Combat, Enemy design, Encounter, Cover, Map balance); GMTK FPS.

Contents: 1. Order of decisions · 2. The doorway problem · 3. Enemy line-up · 4. Cover · 5. Layout by playstyle · 6. PvE and PvP · 7. PvP map balance · 8. Tuning numbers · 9. Difficulty through space

## 1. Order of decisions

Combat system, then enemy types, then encounters, then cover, and finally map balance. Each step rests on the one before: until you know whether enemies fight up close or at range, you cannot place cover. If the user has no combat system yet but wants to learn to make combat levels, advise modding an existing game.

Identify the game's main axis before drawing:

| Style | Focus | Consequence for space |
|---|---|---|
| Classic, soulslike (Doom, Quake) | Movement, dodging | Wide, room to circle, little cover |
| Military (Counter-Strike) | Aiming, holding angles | Calculated sightlines, fairly flat |
| Modern (Halo), cover shooter (Gears) | Damage management, position | A rhythm of hiding and peeking, dense and clear cover |

## 2. The doorway problem

Without enough information and motivation, players stand in the doorway and shoot in, and the arena is wasted (Yoder, cited in LDB, Encounter). Three ways to open a fight:

| Way | Set-up | Suits | Risk |
|---|---|---|---|
| Player ambushes | Enemies exposed and unaware; reinforcements hidden around the corner | Open worlds, outposts | Cleared too easily without reinforcements |
| Enemies ambush | Empty room, bait in the middle, enemies come out once the line is crossed | Classic shooters, horror | Unfair deaths. The surprise is gone the second time, so do not make it too hard |
| Overlook + one-way path | The player sees enemies from above but cannot fight yet, then jumps down | Big fights, bosses | If they skip the overlook: put items there, make the path to it smoother, partly hide the entrance to the arena |

Answer all of this before building: opening (do the enemies know yet, who chooses when it starts), middle (how many waves, what events, which route do you want to highlight), end (which sign says the fight is over).

Then check the **retreat** path: if it exists, let them rest; if it is locked, warn them beforehand. A gamepad turns slowly, so enemies appearing from behind feel far more like cheating.

## 3. Enemy line-up for one fight

| Number of types | Used for |
|---|---|
| 1 | Teaching that type; later on, a place to rest |
| 2 | The default: two types that complement each other |
| 3 | Complex, three relationships at once |
| 4 | Split into two sides fighting each other so it stays readable |
| 5+ | Chaos; the player ends up watching only one group |

- Ranged enemies are what give terrain meaning. In a fight with only melee enemies, ledges and cover change almost nothing (Stout, Skylanders, cited in LDB).
- Doom 2 tests the player on three kinds of awareness: time (kill it now or it is too late), close range (do not run into the shots), global (where is the cover). Pairing two enemy types on different axes gives a better fight than pairing two similar ones (Linguica, cited in LDB).
- Every fight must have room for the playstyles the game supports. Cyberpunk 2077 has a hacking branch, so every fight needs something to hack.
- To force the use of a neglected mechanic, change the environment: Ravenholm cuts ammo and scatters things to throw; the rain at Zora's Domain blocks climbing.

## 4. Cover

**Role by game:** run *around* cover (classic), fight *with* cover (realistic), move *from cover to cover* (cover shooter).

| Property | Choices and consequences |
|---|---|
| Height | Low: see what is happening on the other side, shoot from any point, vault over. High: shoot only from the two ends, cut off from the fight |
| Width | Narrow makes the position more dangerous and pushes movement |
| Solidity | Soft (bushes, smoke) only hides; hard stops bullets. Counter-Strike lets shots pass through thin boards: it becomes a gamble between checking and giving yourself away with the gunshot |
| Direction | Directional: strong on one side, open flank, suits a front line. Free-standing: duels in circles, suits objective areas |
| Corner | Sharp: hides well, can break pursuit. Rounded: reveals gradually, hard to hide |
| Durability | Breakable: temporary safety. Mobile cover must be slow or very big |

- Gridlock (Gears of War) works because of its low cover: you see the enemy flanking in time to turn the axis of the fight.
- An empty area is not a mistake if players create their own cover: Long A on Dust2 relies on smoke grenades, Fortnite relies on building.
- Teaching fights and boss fights: usually less cover so things are clearly visible.
- Crate syndrome: a row of waist-high blocks, evenly spaced, announces "a fight is coming" and breaks the sense of reality. Replace them with slopes, ledges, vehicles and machinery that suit the setting, keeping the same height thresholds.

## 5. Layout by playstyle

| | Stealth | Cover shooting |
|---|---|---|
| Enemies at the start | Exposed, unaware | Hidden, behind cover |
| Middle area | Held by enemies | Contested zone |
| Going straight | No cover | Covered, passable |
| Going around | Is the main path, with gaps to create tension | Optional, safe as a reward |

Swap the two layouts and the behaviour breaks: the shooter becomes a shooting gallery and the stealth game becomes a solid wall. A hybrid game must check every arena twice, once per style (after Oniscu, cited in LDB, Cover).

## 6. PvE and PvP

- PvE does not need balance: tilt it towards the player on purpose. Enemies choose exposed positions. "Fair" here means enough information and opportunity.
- **Where the source contradicts itself:** the Cover page says less cover is usually better, while the Map balance page advises a slight excess for PvE (to give many routes) and a slight shortage for PvP (so players can keep track). How to reconcile: in PvE, provide an excess of *covered routes* for the player but keep the enemies' cover exposed; in PvP, remove cover gradually until players get shot without knowing where from (inference).

## 7. PvP map balance

Score each area in three columns: **benefit**, **price** (time, noise, exposed flank), **information** (do people know it exists). An area with high benefit and low price that everyone can see becomes a dominant strategy and makes the rest of the map useless.

Checklist:
- Win rate for both sides around 50%. Switching sides mid-match makes map imbalance less serious.
- Every strong position has at least one counter: a flanking route, higher ground, shooting through, smoke.
- One defender cannot cover every way in.
- Some sightlines short, some long. A wide view with many deep sightlines is overwhelming; all short ones leave players blind.
- Symmetry is the easiest to balance; asymmetry is more realistic but costs a great many test rounds.
- A difficult jump used as a shortcut must have a price: on de_cache the jump onto the warehouse roof costs time and makes a metallic noise.

Put **the feeling of fairness** ahead of pretty numbers. Wolfenstein: Enemy Territory had two submachine guns with identical stats, but players complained that the Thompson was stronger, and the data showed they really did get more kills with it. The team fixed it by reducing the bass in its sound. Players are usually right about the phenomenon and wrong about the cause.

Sometimes the imbalance is the content, as in a beach landing map. In that case the player must know beforehand that they are playing the weaker role.

## 8. Tuning numbers and shapes

- The first time, double or halve. If 100 health is too weak, try 200, not 115; subdivide only once you have a range.
- A neglected position: try making it stronger first. If you weaken it, nobody uses it and you get no data.
- Change one thing at a time, then play again.

## 9. Difficulty through space

From Lunaran's Quake experience (LDB, Quake metrics). Do not just remove monsters on easy, because too few is boring. Other knobs:
- **Direction of appearance:** in front is easy, from the side is hard, from behind is close to unfair; from below is easy, from above is hard.
- **When a strong weapon arrives:** before the fight (easy), during the fight (medium), after the fight (hard).
- **Retreat:** the door is left open or locks behind you.
- **Warning:** early or late ambush, with or without a roar.
- **Path:** add ledges, narrow gaps, pits with a way to climb back or pits that kill.
- **Rhythm of supplies:** evenly spread is reassuring, clumped is tense.
