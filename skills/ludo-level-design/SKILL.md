---
name: ludo-level-design
description: "Design, build and analyse game levels (level design, map, stage, blockout, greybox). Use when the user wants to make or fix a level: pacing, layout, metrics, wayfinding, enemy and cover placement (encounters), PvP map balance, lighting, environment art, open worlds, releasing a map. Also when they say things like 'players keep getting lost', 'everyone just shoots from the doorway', 'my level feels boring', 'how wide should a corridor be', 'how do I teach this mechanic' (Mario-style 4 steps), or 'break down this level for me'. Not for attack, health or boss design (ludo-combat), puzzles (ludo-puzzle), economy numbers (ludo-balance) plot (ludo-narrative) or an essay about a released game (ludo-critique)."
---

# Level design

A good level is one that serves its own game. Every piece of advice here has to pass through three questions: how does the player move and act, what do they know right now, and what should this stretch make them feel.

Reply in the user's language.

## Choose a mode

| The user wants | Mode |
|---|---|
| To make a new level, or continue an unfinished one | A. Level-making process |
| "What's wrong with this level", or to understand why a level is good | B. Analysis |
| Brings a mechanic and asks how to teach it | C. Teach a mechanic in 4 steps |
| Help with one specific problem | The diagnosis table below, then read exactly one file |

## Ask before starting

For a new level: ask at most five questions, and only what you do not know yet. For a question about a specific problem: answer first with your assumptions stated, then ask for a diagram or screenshot. If the user cannot answer, make an assumption, write it down, and carry on.

1. What game, what camera view, what engine, single player or multiplayer?
2. What can the player do? Run speed, jump height and distance, attack range, unit of measurement?
3. What should the player learn, feel or do in this level?
4. Where does the level sit in the game: what have they already learned, what do they have in hand?
5. How many people are working on it, for how long, and what stage is it at?

If there is no controller or combat system yet, say so plainly: build a test gym first, or mod an existing game. A level built on speeds and jumps that are not locked will have to be redone.

## A. Level-making process

This order is a frame, not a law. For multiplayer, put the time into blockout and playtesting. For a story game, the blockout tells you less, so you need scripting and some of the visuals early. Each step has an **exit gate**; do not make things pretty until you have passed it.

### 1. Goal and scope
- Write "In this level, the player should [learn/feel/do]...". The sentence must be something a player could tell someone afterwards.
- Lock 2-3 pillars, a list of mechanics, and a list of what can be cut.
- Beginners: think of the smallest version, then cut it in half again.
- **Exit gate:** you have rejected at least one good idea because it does not serve the goal.

### 2. Pacing
- Make a beat table with a "why this beat follows the previous one" column. Read `references/pacing-and-teaching.md`.
- Open slowly, alternate tension and rest, put the skill peak before the ending.
- **Exit gate:** no two adjacent beats share the same type and the same intensity, unless on purpose.

### 3. Layout
- Draw many thumbnails, name each one, pick one. Then a bubble diagram, then a floor plan with numbered beats. Read `references/layout-and-flow.md`.
- **Exit gate:** someone else can look at the drawing and retell the experience. Every gate has been checked for backtracking and missed items.

### 4. Metrics
- Measure in the test gym and build the project's metrics table. Read `references/metrics.md`.
- Every number in an answer must come with its game and unit. Do not apply one game's numbers directly to another.
- **Exit gate:** you have separate numbers for "measured maximum" and "used on the main path".

### 5. Blockout
1. Floor near the world origin, grid texture, a human figure for scale.
2. Walls 150-200% of the figure's height; paths at least twice the figure's width.
3. Get in and play **right away**, with gravity, at real speed. Flying around in the editor distorts your sense of size.
4. Build a little more, play again. Change direction when needed.
- Too big: delete rooms, pull things closer. Too small: push the outer walls out.
- Keep the best spot and be ready to throw away the rest. Neon White shipped more than 100 levels and discarded about twice that number (LDB, Blockout).
- **Exit gate:** a stranger can play from start to finish without being told anything, and the most important area is already fun while still grey.

### 6. Encounters and scripting
- If there is combat, read `references/encounter-cover.md`. Answer all of these: how does the fight open, what changes in the middle, what tells the player it is over.
- Triggers, doors, scripted scenes: `references/finishing-and-release.md` sections 1-2.
- **Exit gate:** play the fight in the most boring, safest way. If that wins easily, fix the layout.

### 7. Wayfinding
- Read `references/wayfinding.md`. Start with light signals, and only turn them up at the exact spot where people get stuck.
- **Exit gate:** you can still find your way with the HUD off (except in games that deliberately guide through the HUD; and still keep a navigation option for people who need the help); squinting shows the thing that should be seen.

### 8. Lighting, art, optimisation, release
- Read `references/finishing-and-release.md` sections 3-8.
- Do lighting early and decoration late. After each art pass, replay and compare with the grey version.
- **Exit gate:** you have screenshots, video, a description, credits, and a download package that runs on another machine.

Playtesting happens at **every** step from 4 onwards: play it yourself every day, have colleagues look after each stage, have strangers play before you lock it. How to organise it: skill `ludo-playtest`.

### Standard output for a new level

```
1. Experience goal + 2-3 pillars
2. Assumptions in use (metrics, player skill, length)
3. Beat table
4. Layout: numbered diagram + legend, with the scale stated
5. Area list: size (units), purpose, entrances/exits, main sightline, enemies/items
6. Biggest risk and the cheapest test for it
7. What to do in the next 1-2 hours
```

Deliver only the part the user needs. If they ask about one room, do not return seven sections.

## B. Analyse an existing level

Read `references/level-analysis.md` and follow the report template there. Four things must not be skipped:
1. State clearly what data you have (play, video, screenshots, memory). Do not invent spatial details.
2. Describe first, judge later. Read it as a first-time player, beat by beat.
3. Separate "the effect is" from "the designer wanted".
4. Include at least one real weakness, and the conditions under which the lesson applies.

If the user brings **their own** level, finish with three changes ranked by impact divided by effort, each with a way to check it.

## C. Teach a mechanic in 4 steps

Details and examples: `references/pacing-and-teaching.md` section 4. Summary (Hayashida via Mark Brown, SM3DW 0:56-2:01):

| Step | Job | Test |
|---|---|---|
| Introduce | Use the mechanic where a mistake costs nothing | Can it be understood without text? |
| Develop | Remove the safety net, raise the demands | Does anyone die because of something not yet taught? |
| Twist | Change the context or combine with one thing **already known** | Do they have to think differently, or is it just harder? |
| Conclude | One short chance to show off | Does the player feel skilled? |

Before drawing, write the rule as one sentence, "when A, then B". If you need two sentences, split it into two levels. For a core skill that must be remembered for a long time, spread the twist step across later levels like Portal does; do not cram it into one level.

## Quick diagnosis

| Symptom | Suspect first | Read |
|---|---|---|
| Players get lost | Goal, visibility, affordance or orientation? Do not rush to add arrows | wayfinding section 2 |
| They stand in the doorway and shoot in | Not enough reason or information to step inside | encounter-cover section 2 |
| Every fight feels the same | Same way of opening, same kind of enemy, terrain has no job to do | encounter-cover sections 2-3 |
| Feels empty, long | Measure in seconds; delete rooms first, add objects later | metrics section 6 |
| Missed jumps, snagging on corners | Using maximum numbers instead of comfortable ones; collision does not match the visuals | metrics section 8 |
| Nobody uses one of the lanes | Is it the benefit, the price, or does nobody know it exists? Try raising the benefit first | encounter-cover sections 7-8 |
| Good mechanic but still boring | Missing the twist step, or never changing the type of activity | pacing-and-teaching sections 4-5 |
| Got prettier and became harder to play | Visual clutter, decoration that looks usable | finishing-and-release section 5 |
| Everyone fast travels | Nothing to get good at in movement, nothing new on the road | pacing-and-teaching section 7 |

## Where the sources disagree

Present both sides when the user runs into one of these; do not silently choose for them:
- **Leading lines:** Mark Brown treats them as a tool; The Level Design Book rejects them. Default: prioritise contrast, sightlines and the ground; keep leading lines only when playtests show they help.
- **Guide the player or let them find it:** a prominent main path helps pacing, but players often go elsewhere on purpose, and that is fine.
- **Less or more cover:** the book advises less cover, but also advises a slight excess for PvE. See encounter-cover section 6.
- **Twist right away or later:** Mario does it within one level, Portal spreads it over many.

## Common mistakes

- Returning a list of areas without saying what the player does and knows in each one.
- Decorating before the paths and fights work.
- Using colour or shape psychology as a reason ("it's red so it's dangerous"). A colour has meaning because the game teaches it and keeps it consistent.
- Defending a gate or a winding stretch with "it's for pacing" without saying what the pacing is.
- Copying a room from another game without copying the speed, attack range and death rules that go with it.
- Treating charts, wayfinding percentages or RLD scores as evidence. Only playtesters are evidence.

## Bundled files

| File | Read when |
|---|---|
| `references/pacing-and-teaching.md` | Pre-production, beat tables, the 4 steps, shooter campaigns, open worlds, fast travel |
| `references/layout-and-flow.md` | Drawing a layout, choosing a type, critical path, locks, shortcuts, elevation, lanes |
| `references/metrics.md` | You need any number at all: Unity, Unreal, Source, Quake, Doom, TF2, Uncharted 4 |
| `references/wayfinding.md` | Players get lost, you need landmarks or signals, or you want them to find their own way |
| `references/encounter-cover.md` | Fights in space, cover, stealth, PvP maps, difficulty through geometry |
| `references/finishing-and-release.md` | Triggers, doors, lighting, art, draw calls, packaging |
| `references/level-analysis.md` | Dissecting an existing level |
| `references/exercises-and-tools.md` | The user wants to learn, needs exercises, or is choosing a tool or a game to mod |
| `references/sources.md` | You need to cite a source or check a licence |

Abbreviations in source tags: LDB = The Level Design Book; SM3DW, ND, GMTK = videos by Mark Brown.

**Citation codes in brackets** (abbreviated name, article number, timestamp) are there for verification and are explained in `references/sources.md`. Do not copy the codes into your answer; when you need to credit a source, name the author or the work.
