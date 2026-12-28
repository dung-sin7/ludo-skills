# Exercises, critique, tools, portfolio

Source: LDB (Teaching level design, Project plans, Tools). Many exercise pages in the book are marked as unfinished. Tool status follows the book and may be out of date: check again before advising the user to install anything.

Contents: 1. Choosing an exercise · 2. One-room arena · 3. Modern encounters · 4. Scoring table · 5. Critique · 6. 15-week course · 7. Tools · 8. Portfolio

## 1. Choosing an exercise

| To practise | Exercise | Product |
|---|---|---|
| Starting from zero | One-room arena (section 2) | A playable 1-2 minute fight |
| Drawing layouts | A 5-minute single-player level: unlock a door, then leave | **Two** drawings, one good and one bad, and you can say why |
| Elevation | Group areas into a few main ground planes, shade them like a height map, lower is darker | A drawing that leaves room for stairs and landings; overlapping floors are drawn separately |
| 2D platformer | A layout with collectibles | A drawing with screen frames at the highlight moments |
| Lighting | Light a blockout room using only real-time lights, placing your own bounce and fill lights | Greyscale version first, colour version after |
| Adapting a real place | Choose the structural logic to keep, light and heavy masses, gameplay that suits the place, indoor/outdoor scope | A drawing and a list of what was left out |
| Encounter with cover or stealth | Section 3 | A 2-3 minute fight |

## 2. One-room arena (Doom or Quake)

Constraints: 2-3 monster types, 1-2 weapon types, 1-2 minutes of play. Beginners should choose Doom because its 2D-style editor is easier.

1. **Research, about 1 hour.** Play 5-10 levels; cheats or easy mode are both fine. Note: two monster types that pair well, two that pair badly, which weapon suits which monster.
2. **Sketch.** More than 10 thumbnails in 1-2 minutes. Then 3 options, 5 minutes each. Pick one and change at least one big thing.
3. **Annotate.** One experience goal, spawn points for the player and monsters, items, hazards, the main path, and the chain of health and ammo that pulls the player around the room.
4. **Present** it for others to score using section 4. Describe a few ways the fight could go.
5. **Blockout, 1-4 hours.** The room is no larger than about 1024 map units (Doom/Quake). Corridors with monsters are 128 units or wider, because monsters do not really know how to pathfind. To keep a ranged monster in one place, put it on a platform higher than it can step.
6. **Playtest** with at least 3 people, after you can beat it yourself.
7. **Revise**, with all three required: one geometry change, one monster or item change, and one added secret that feels fair.
8. **Look back:** which stage did you like and hate? What will you change next time?

Reading the playtest results (LDB's benchmarks for this exercise only):

| Sign | Possible meaning |
|---|---|
| 0 deaths | Too easy |
| A few deaths | About right |
| 10 or more deaths | Too hard, many people will quit |
| Always finished within 1 minute | Too fast |
| Usually 5 minutes or more | Drags on |

## 3. Modern encounters

**With cover (Uncharted 4 style).** Watch at least 10 minutes of gameplay and answer: how does the fight open, how does the player know where enemies are, what beats are there, what tells them the fight is over. Try to think of a fourth enemy role that is completely different from the three existing ones. Then draw a small fight: one experience goal, at least one setpiece, at least two changes of rhythm, with spawn points, items, cover, sightlines and holding positions marked.

**Stealth (Splinter Cell: Blacklist style).** Same frame, different questions: how does the player track enemies, what information does the AI pay attention to, and how does it report that back to the player. The book's page for this exercise only has the research part so far; reusing the drawing and playtest steps above is an inference by the skill.

## 4. Scoring table for an encounter presentation

| Level | Experience goal | Supported playstyles | Clarity of the plan |
|---|---|---|---|
| Good | Memorable, coherent | Several tactics all work | You can picture the whole fight |
| Fair | Predictable | One main route, a few side options | Still missing details |
| Weak | Confusing, contradicts itself | No tactics visible | Too many open questions |

## 5. Critiquing a level

- Name the core strength specifically, then name what is weakening **that same strength**.
- Tell the story of your own session: "I thought the exit was in the basement because...". Avoid "nobody would know where to go".
- Talk about the level, not the person who made it. Phrase suggestions as "you could try".
- Quick pin-up session: a short brief, draw alone for 5-15 minutes, groups of 4, discuss 3-5 minutes per drawing. Little time helps avoid sinking into details.

When Claude comments on the user's level, it follows these rules too. Do not pretend to have played it: say "looking at the drawing, I would guess the player will...".

## 6. Sample 15-week course

| Stage | Length | Notes |
|---|---|---|
| Pre-production | 1 week | Goals and constraints; do not assign many planning exercises to people who have never finished a project |
| Layout | 2 weeks | At least two rounds of revision, with presentations |
| Blockout and scripting | 5 weeks or more | At least 2 weeks getting used to the tool; playtest every 2 weeks; script in the order trigger, button, door |
| Production | 5 weeks or more | Finish the midterm version; the focus depends on the class |
| Presentation | 1-2 weeks | Compare versions from the drawing to the final build |

The whole class uses the same tool at first so that work can be compared. Someone learning alone can still use this order.

## 7. Tools

| Purpose | LDB's suggestion |
|---|---|
| Learning the craft of level design | Mod Quake (TrenchBroom) or Doom: controls, combat and AI already exist, so you can concentrate on the encounter |
| Modding a newer game | Half-Life 2, Counter-Strike 2, Team Fortress 2, Portal 2 Puzzle Maker |
| Learning game making in general | Unity, Unreal, Godot; a walking sim is a reasonable first project. The trade-off is that you have to build the mechanics yourself |
| Building blocks in Unity | ProBuilder, RealtimeCSG |
| Building blocks in Unreal | CubeGrid, Modeling Mode, Scythe |
| Building blocks in Godot | Built-in CSG, Func_Godot, Cyclops |
| 2D | The engine's editor, LDtk, Tiled |
| 3D props | Blender for objects; do not build a whole level in modelling software |
| Free assets | Kenney, Quaternius, Poly Haven, ambientCG, OpenGameArt. Check the licence of each item |

Choose by asking: does the user want to practise encounters or ship their own game? For the first, mod; for the second, use an engine. Join the community of that specific game to find playtesters.

## 8. Portfolio

- The home page says who you are straight away; remove the leftovers of the website template.
- Each project: little text, 3-5 images, one short video, external links. Try opening it on a phone.
- A CV of at most one page, with the position you want. Do not publish your home address or phone number.
- Update after every project. LDB notes that junior positions at AAA studios are fairly rare, so look at small studios too.
