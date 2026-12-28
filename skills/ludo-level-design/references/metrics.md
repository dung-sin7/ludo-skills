# Metrics

Main source: The Level Design Book (LDB), the pages Metrics, Doom metrics, Quake metrics, Cover, Encounter. The Quake and Doom figures in the book come from community wikis.

Contents: 1. Rules for using numbers · 2. Player and architecture by engine · 3. Cover and combat ranges · 4. Quake 1 · 5. Doom 1/2 · 6. Travel time · 7. Sense of speed · 8. Metrics test gym · 9. Modular kits

## 1. Rules for using numbers

- **Every number must come with its game and unit.** 128 Quake units is not 128 Unreal cm. Do not convert units with one shared factor: scale in Quake-family games was never consistent.
- Separate two kinds. **Player metrics** are facts measured in the engine: collision box, speed, jump height. **Building metrics** are conventions the team sets for itself: how wide a "normal" corridor is. The first kind must be measured, the second must be agreed.
- The tables below are starting points for a blockout. If the user's game already has a controller, real measurements from that controller beat every table.
- Do not copy real-life sizes. The collision box is bigger than a person, the camera is lower than real eyes, and run speed is higher than a real person's, so a room at true scale usually feels wrong. Skyrim is only about 14 square miles, its tallest mountain is 766.5 m, and the character jogs at 11.7 miles per hour, yet it still feels vast (LDB, Metrics).
- If you want a place to feel strange, break the standard on purpose, after the rest is normal enough to serve as a baseline for comparison.

## 2. Player and architecture by engine

Collision box, not the hitbox and not the model size.

| System | Unit | Player width x height | Eye level |
|---|---|---|---|
| Unity (common convention) | m | 1.0 x 1.8 (or 2.0) | 1.5 to 1.7 |
| Unreal (default character) | cm | 60 x 176 | 152 |
| Half-Life / Source family | "inch" | 32 x 72 | 64 |
| Average adult in the US, real life | inch | 20 x 69 | 66 |

Modern architecture:

| System | Wall (thickness x height) | Narrowest corridor | Door (width x height) | Stair step (height x depth) |
|---|---|---|---|---|
| Unity, m | 0.1 x 3.0 | 2.0 | 1.25 x 2.5 | 0.1 x 0.15 |
| Unreal, cm | 20 x 300 | 150 | 110 x 220 | 15 x 25 |
| Quake / Source family, inch | 16 x 128 | 64 | 56 x 112 | 8 x 12 |
| US, real life, inch | 6 x 96 | 48 | 36 x 80 | 7 x 11 |

How to derive numbers when the engine is not in the table:
- Narrowest corridor = 2 times the player's width, and at that size it still feels cramped.
- Blockout walls are 150 to 200% of the height of the scale figure.
- Doors are narrower than the corridor to leave room for the frame.
- Modern stairs slope 30 to 35 degrees, with a landing after every 12 to 16 steps. Leave a large clear space at both ends of a slope so that fast runners do not shoot off the edge.
- Take the building grid from the character's width: Doom/Quake (32u) uses a grid of 32 or 64; Unity (1 m) uses 1 or 2; Unreal (60) uses 50/100 or 64/128. With a modular kit, the grid equals the module size.

**Data trap:** the "Quake family" table lists the player as 32 x 72 with eyes at 64; the dedicated Quake 1 page instead lists a collision box of 32 x 32 x 56 and a camera at 46. For a Quake 1 map, use the numbers in section 4.

## 3. Cover and combat ranges

**Uncharted 4 (m)**, three thresholds so the player can tell at a glance (Schatz, cited in LDB, Cover):

| Type | Height |
|---|---|
| High cover (can hide standing) | 1.75 and up |
| Low cover (hide crouching) | 1.0 to 1.25 |
| Not cover | 0.5 and below |

The part worth learning is the **two gaps**, 0.5 to 1.0 and 1.25 to 1.75: do not place objects there, because the player cannot guess whether they provide cover. When applying this to another game, keep the idea of forbidden ranges and re-measure the numbers against your character's standing and crouching poses (inference).

**Team Fortress 2 (Hammer units)**, measured by the TF2Maps community:

| Quantity | Value |
|---|---|
| Close range | up to 256 |
| Mid range (projectiles start to be easy to dodge) | up to 1024 |
| Speculative rocket fire, sniping | 2048 |
| Fall without losing health | up to 256 |

In Badwater Basin, most drops are 256 high, a few are 320 for a light penalty, and 512 is rare because it cuts off options and makes close-range weapons useless. Walls are usually 128 or 256, platforms without railings 64 or 128.

## 4. Quake 1 (unit u; treat as inches, but not exact)

| Player | Value |
|---|---|
| Collision box | 32 x 32 x 56 |
| Camera above the floor | 46 |
| Absolute minimum corridor / ceiling | 33 / 57 |
| Maximum run speed | 320 u/second |
| Highest step that can be walked up | 18 |
| Longest running jump / highest standing jump | 244 / 43 |
| Fall damage starts | above 256 (lose 5 health) |
| Gravity | 800 u/second² (E1M8: 100) |

| Structure | Recommended |
|---|---|
| Low / standard / high ceiling | 64 / 128 / 256+ |
| Corridor | 128+ |
| Small / medium / large room (width) | 256 / 512 / 1024+ |
| Slope | 1:2 (26.57 degrees) |
| Stair step | 16 high 32 deep, or 8 high 16 deep |
| Railing | 32 |
| Vent | 64 x 64 (there is no crouch button) |

- The maximum jump numbers are the limit of a perfect player. The main path must be well below them. Slope jumps, grenade jumps and rocket jumps are only for shortcuts and secrets.
- Place monsters in a space at least twice as wide and as high as their box, at least 16u away from walls and floor. Small monster box 32 x 56, large monster 64 x 88. The Fiend and the Spawn jump a lot, so they need a ceiling of 128+, ideally 256.
- Grid: rough build at 64 or 32, refine at 16 or 8.

**Ammo budget** (Lunaran, cited in LDB, Quake metrics). The total damage the ammo in the map can deal, divided by total monster health:

| | Easy | Medium | Hard |
|---|---|---|---|
| Survey average | ~3:1 | ~2.2:1 | ~1.7:1 |
| id's maps | 4:1 | 3:1 | 2:1 |
| Well-known community maps | 2.5:1 | 2.0:1 | 1.5:1 |

At around 1.3:1 only people who count every shot get through; 1.4:1 on hard already draws complaints about running out of ammo. Ammo that arrives late, sits in a secret room, or is picked up when nearly full counts as not being there. These ratios are true for Quake; in another game use the *method of calculation* and then measure your own curve. Deeper number balancing: skill `ludo-balance`.

## 5. Doom 1/2 (map units)

| Item | Value |
|---|---|
| Player | fits through a minimum corridor of 33 x 58 |
| Very narrow / narrow corridor | 64 / 128 |
| Small / medium / large room | 256-512 / 512-1024 / 1024-1536 |
| Average map in Doom 1 episode 1 | about 4000 |
| Keep geometry within | 16384 of the world origin |
| Corridor for monsters, recommended | 128 wide 128 high, on a 90-degree grid |
| Steps for monsters, recommended | 16 high 64 deep, or 8 high 32 deep; above 24 monsters will not step up |
| Melee / longest ranged distance / Arch-vile | 64 / 2048 / 896 |

Doom monsters only turn in 45-degree increments, so a narrow corridor at an odd angle makes them zigzag. Rockets and plasma are poor at very long range; if you want a long-range fight to favour the player, put the monsters on exposed pillars where they cannot dodge.

**Data trap:** the book has two conversions from Doom to metres that do not match (32 units = 1 m on the general page; 16 horizontal units = 1 foot = 0.6 m on the Doom page, while a real foot is about 0.3 m). Do not convert Doom to metres.

## 6. Travel time

Measure in seconds, not metres, because character speed differs in every game.

- Dirty Bomb, Castle map, 8v8: 8 to 12 seconds from the respawn point to the objective. Any longer and dead players get annoyed, any shorter and it is chaos. The team's rule: if it feels long, it is too long (Massey, Splash Damage).
- Team maps: compare the time each side takes to reach every chokepoint. A difference in time is a difference in balance.
- Single player: time the stretches where nothing happens. If an NPC is talking, measure the distance the player can cover during the dialogue.

## 7. Sense of speed and size

- Lock the camera height early: it changes how big or small everything feels.
- A wide FOV feels fast and gives some people less motion sickness; it distorts the image. A narrow FOV feels intimate and suits shots of faces. Quake defaults to 90 degrees, competitive players often use 120. You should provide a slider, usually in the range of about 60 to 90.
- Super Hang-On on the ZX Spectrum created its "turbo" with a louder engine sound, a rising number on the speedometer and slower opponents, without drawing anything faster. Before stretching a map because "it feels slow", try changing the sound, the roadside objects and the FOV. For control feel in detail: skill `ludo-game-feel`.

## 8. Metrics test gym (metrics zoo)

Build it before the real level, and rerun it every time the controller changes. It contains:

1. A row of gaps of increasing width and a row of platforms of increasing height, to find the comfortable jump and the maximum jump.
2. A row of stairs and slopes at various angles; a row of doors and corridors of various widths.
3. Drop heights: painless, slightly painful, fatal.
4. The different cover heights; marks for close, mid and long firing range.
5. A human scale figure at every station.

Use a grid texture aligned to world coordinates (triplanar). Do not use flat colour, because it loses the sense of depth, and do not use highly detailed textures, because they deceive the sense of scale. A game with a lot of jumping should have an in-editor tool that draws the jump arc by running the real jump code, like Psychonauts 2, so that changing a jump number immediately shows what broke.

The output of the test gym is the project's metrics table. Template:

| Quantity | Measured maximum | Used on the main path | Used for secrets | Unit |
|---|---|---|---|---|
| Jump gap | | | | |
| Jump platform | | | | |
| Safe fall | | | | |
| Corridor | | | | |
| Low / high cover | | | | |
| Close / mid / long range | | | | |

The RLD method (rational level design, associated with Ubisoft) assigns a difficulty percentage to each parameter, for example a 3 m gap is 0% and a 10 m gap is 100%, then adds them up per level. It can be used to find holes in the pacing; LDB warns against treating the total score as quality, because the method easily produces formulaic levels.

## 9. Modular kits

Only make your own when you have many level builders and few art resources, and have already used someone else's kit. Beginners should download an existing kit. Order: lock the grid and unit, make the basic pieces, **stress test**, and only then make variants. Changing the grid size midway usually means rebuilding every level.

Three tests, mostly from Joel Burgess's talks on Skyrim and Fallout 4 as cited by LDB:
- **Loop closure:** assemble corridors that run in a loop back to the exact starting point. A gap means the sizes are wrong.
- **Stacking:** stack two floors. A paper-thin floor is a failure; floors need thickness too.
- **Gaps:** rotate to odd angles. Are there enough pieces to connect? Most important for caves and tunnels.
Also: walk along every corner to check for snagging on collision; agree on naming between level builders and artists. Texture variants are cheaper than geometry variants because the geometry does not have to be rechecked.
