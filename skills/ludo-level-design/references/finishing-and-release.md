# Scripting, lighting, environment art, optimisation, release

Source: LDB, the pages of the same names. Code architecture: skill `ludo-programming`.

Contents: 1. Scripting · 2. Doors · 3. Lighting · 4. Dark scenes · 5. Environment art · 6. Storytelling through space · 7. Optimisation · 8. Release

## 1. Scripting

- Design on paper first: a flowchart for a quest, a fight diagram for an encounter, a script for a cutscene.
- Basic fight frame: a trigger volume that spawns enemies, a gate that holds the player until it is over, a sign that it has ended.
- Triggers: in single player, invisible; in multiplayer, they **must be visible** (bomb site, capture point).
- A gate that is too soft does harm: players walk straight through without knowing, then get confused on the other side.
- A quick hack is reasonable when you are sure it will be used only once. Fallout 3 faked a subway train with a piece of armour shaped like a train car, worn by the player. Projects under 1 month should favour the quick way; from 6 months up, favour systems.
- Before a scripted scene: turn off the actors' combat AI, block nearby enemies, make the actors immortal, and place an exclusion zone that pushes outsiders away. Voice-over in multiple languages changes the length of a scene: the French version of The Witcher 3 is 16% slower.
- Test overlapping states. A famous bug in The Outer Worlds: the player started a conversation exactly while a companion was climbing a ladder, the companion could not leave the ladder, kept climbing into the air, then fell to their death and broke the quest.

List of ways to break a script: run backwards through the trigger, enter it twice, die halfway through, save and reload, kill enemies from afar before it triggers, skip the cutscene, drag enemies out of the area (added by the skill).

## 2. Doors

Ask first: do you need a door? No door is the kind of door with the fewest bugs.

| Decision | Suggestion |
|---|---|
| Sliding or swinging | Sliding is much easier to make, but suits industrial and science-fiction settings. Swinging doors jam easily |
| Opening direction | Both ways, always away from the person opening it |
| After opening | Exploration level: leave it open to mark places already visited. Tense or combat level: closes by itself gradually |
| When blocked | If the state does not matter, stop ajar. If it must close, push objects out with a capped force |
| NPCs | Do not let them stand in the door's swing area |

Separate the kinds of "locked": a lock opened with a key; a lock that can be picked; a quest lock that cannot be picked; a fake decorative door. Store the reason for the lock, not just true/false, so that an event that locks the whole world can be restored correctly: The Witcher 3 once had to be fixed by hand, door by door.

## 3. Lighting

Do it early, during or right after the blockout, because it decides how the space is read. Four passes, each without breaking the previous one:

1. **Global:** sky, ambient, fog. Do a low-quality test bake right away.
2. **Wayfinding:** entrances and exits on the main path are clearly lit *as seen from the direction of approach*. Side paths are dimmer.
3. **Gameplay:** the direction enemies come from, enemy silhouettes, puzzle elements.
4. **Mood:** fine-tune, and stop early.

- Every lit area should have an object that emits the light. One fireplace can cover for many hidden lights: Harley Wilson's sample scene has two visible sources but more than 11 lights.
- Choose a D6 strategy by the job to be done: one highlight (come here), two lights as a frame (go through here), a strip of light along a wall (follow), cover the whole area, area with a highlight, area with a path. This LDB page is unfinished: the last three strategies are names only.
- Three-point lighting (key, fill, rim) assumes a fixed camera. Use it for cutscenes, or where the layout already forces the viewing direction.
- Shadows too black after a bake: check the albedo before raising the lights. Base textures should usually sit in the 50-100% brightness range.

## 4. Dark scenes

Make it **feel** dark; do not make it actually dark. Raise contrast and reflections, put dark characters against a lighter background, add rim light. Leave some areas fully black and do not spread light evenly. Avoid having only blue and orange. Do not paint shadows into textures. Exception: horror, or games where the flashlight is a mechanic, can be truly dark at a few climaxes.

## 5. Environment art

**Condition for starting:** the layout and metrics have been through playtesting. Making it pretty early locks the design mistakes in. If the team has artists, insert an **art blockout** step like Valorant: test architectural masses and palettes while the geometry can still be changed.

Order: large masses, palette, materials, landmarks, and only then small props. Bring many things to 50% and step back to look, instead of finishing each item.

Check readability after each pass, against a blockout screenshot from the same angle:
- Do enemies and interactive objects still stand out?
- Is there any decoration that looks climbable, openable or usable as cover but is not? Does the collision match the visuals?
- Are cover heights still at the right thresholds?
- Is detail clustered, with empty areas to rest the eye?
- Has decoration used up the colour reserved for gameplay?

de_cache went from dark and harshly contrasted to brighter and more even so competitive players could read it. Valorant's Icebox keeps its materials in the same tonal range and adds light to corners where people often lurk. Hidden object games are the opposite: visual clutter is the game.

Hero assets go only in important places and are used once, so that the area has an identity and a name. Build a showcase scene with **every** object in the game to compare colour, silhouette and scale. When modules meet at odd angles, let them intersect and cover the join with columns, rocks or vehicles.

## 6. Storytelling through space

- Environmental storytelling tells what **has already** happened in one specific room; what **is** happening needs staging.
- After Emily Short (cited in LDB): make a short list of what must be known, draw the dependencies, then place it on the main path so that the player has to **use** the information, not just come across it. The rest of story: skill `ludo-narrative`.

## 7. Optimisation

Do not guess; measure first. Unity: the Stats panel, Profiler, Frame Debugger. Unreal: turn off Smooth Frame Rate, `stat unitgraph`, `stat scenerendering`.

- CPU bound: too many simulated objects or AI, faulty scripts. Cut the count, fix the encounter.
- GPU bound: too many draw calls, lights, shadows, transparency. Merge materials (batching), use identical copies (instancing), use occlusion.

LDB's estimated draw call budgets, only for sizing; always measure on real hardware:

| Machine | Draw calls per frame |
|---|---|
| Old phone, mobile VR | 50-100 |
| Modern phone | 100-400 |
| Weak PC, PC VR | 500-1000 |
| PS4, Xbox One, Switch | ~1000 |
| Mid-range PC | ~2000 |
| PS5, Xbox Series X | ~3000 |
| Powerful PC | ~5000 |

Ask from pre-production: which machine, how big and open are the levels, how far does the camera see. In open outdoor areas it is hard to cull what is hidden; winding alleys and doors are both pacing and a place for the machine to rest.

## 8. Release

There is no need to wait for perfection; a demo or beta can be released too. LDB's minimum set:

- 3 or more in-game screenshots, at least 1920x1080, HUD and AI off, showing the layout and not one pretty object.
- A normal gameplay video of 2-10 minutes, 1280x720 and 30 fps or better.
- A 50-100 word description: single player or multiplayer, theme, mechanics, scope.
- Full credits, including the source of every asset.
- Download link: a ZIP with a readme, keeping the subfolders intact; a Windows build. For a mod, put it on that community's usual channel.

For a job portfolio, add: a top-down image of the map with numbered beats, enemy positions or spawn points; a few process images; about 100 words of self-assessment on strengths, weaknesses and changes after playtesting. LDB advises against putting Minecraft, Fortnite or Roblox in a portfolio because of industry prejudice; that is a comment on the hiring market and may differ by place and time.

Realistic expectations: most levels get only a few dozen players. Making one for a small community, or for one person, is still a legitimate goal. fy_iceworld is small, symmetrical and dead flat, yet it ranks among the most played maps: judge a level by who it serves.
