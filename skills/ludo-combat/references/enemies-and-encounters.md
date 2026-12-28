# Enemies and encounters

Main source: *The Level Design Book* (Robert Yang et al.), the chapters Combat, Enemy design and Encounter; CC BY-NC-SA 4.0, Vietnamese translation by Ludo School. Additions from Mark Brown. The book still has many sections marked TODO (how to build combat, arenas, bosses), so that part is thin.

Contents: 1. Roster; 2. Four core questions; 3. Build and tune; 4. Readability; 5. Group composition; 6. Opening, middle, end; 7. Entering the fight; 8. Steering behaviour; 9. Checks.

## 1. Roster by role

| Role | Speed | Health | Range | DPS | Forces players to |
|---|---|---|---|---|---|
| Regular grunt | medium | weak | close | medium | keep their distance, practise tools |
| Squad | medium | medium | mid | low | break firing angles, avoid being surrounded |
| Commander | medium | medium | mid | medium | choose targets |
| Tank | slow | strong | close | high | dodge, wear it down |
| Swarm | fast | weak | close | low (*) | run, use area attacks |
| Sniper | slow | weak | far | high | use cover, close in |

The last column is the skill's own. (*) The book itself is inconsistent: the role description says swarms deal high melee damage, while the balance table lists low DPS. Treat this as your decision: should players fear each one, or the crowd?

Read the table to find: is only one enemy fast? Is there no mid-range, high-DPS cell? Do you need extra columns for size or behaviour? An empty cell does not automatically need filling.

A compact axis of difference for shooters: **keeps distance / rushes in** × **projectile / hitscan** (Worch, analysis of Doom 2, cited in the book). Two enemies in the same cell must differ very clearly in something else.

Four smaller starting templates: Close, Far, Swarm, Heavy (Stout, Skylanders). His caution: melee enemies alone are fairly boring, because high ledges and cover make no difference; terrain only has meaning once there are ranged enemies.

Six criteria for the whole roster: distinct; a visible hierarchy; not obsolete later on; combine into new situations; appear to have a mind and feelings; predictable. The last two pull against each other: make the reactions lively but the rules stable.

## 2. Four core questions

Health, speed (relative to the player), damage, range and behaviour. At this step write only 10/50/100% or low/medium/high. Think of health as **how many resources it takes to neutralise**, including shields and stagger thresholds.

Three more questions (from the skill): how does it telegraph? Where is its opening? What does it do when it is the last one left?

## 3. Build and tune

1. A big box room, done in a few minutes. For ranged enemies add ledges, gaps and obstacles. The three-lane template works for many types.
2. Coloured blocks sliding back and forth. No models needed yet.
3. Behaviour: a state machine, a behaviour tree, or a chain of ifs.
4. A debug command to spawn more enemies while the game runs.
5. Tune in big steps and bracket the range: from 100 try 200; if too much, 150; if not enough, 300-400.
6. Leave it, and come back when there are new weapons and new levels. An enemy that is perfectly balanced today will drift.

Enemies cut because of deadlines, or a boss downgraded to a reusable mini-boss: normal. Design so that downgrading is possible.

## 4. Readability first

- A distinct silhouette, recognisable from about 10 metres or more. Colour is a secondary layer.
- Concentrate detail and contrast around the chest (Valve, cited in the book).
- High-priority threats have their own sound, like the Exploder in Dead Space.
- Something big that hits hard should look slow. Appearance must match the promise.

## 5. Group composition

| Types at once | Used for |
|---|---|
| 1 | teaching; later on, a rest |
| 2 | the standard encounter: one relationship |
| 3 | complex, three relationships |
| 4 | a brawl; easier to read if two factions fight each other |
| 5+ | a short climax; players will split it up themselves and ignore the rest |

Find pairs with this question: does enemy A break exactly the method players use against enemy B? A sniper punishes standing still, a swarm punishes standing close: a good pair. Two enemies that both only demand backing away: a redundant pair.

Dead Space splits the game in two: the first half introduces each species, the second half mixes them. Players must set priorities: Exploder and Infector first; a Lurker can be left alone and dodged.

Doom 2016 gives each enemy one action: Pinky has front armour, so you dodge and shoot it in the back; the Summoner must be killed early; Cacodemon shots are for weaving through. The speed is 100 miles per hour, but it is still planning.

## 6. The encounter as a story

- **Opening**: who knows about whom first? Can players choose when to start? Have they seen the layout and the enemy composition?
- **Middle**: how many waves? Does anything shift the balance? Does the original plan have to be revised?
- **End**: how do players know it is over? Are there several ways to end it?

Test: ask players to retell the fight. If they can say "because... so...", the fight is readable; if they only say "I shot for a while and then it was over", it lacks beats.

## 7. The doorway problem

When players do not understand a room, they stand in the doorway and shoot. Three ways to give them somewhere to stand:

| Method | Suits | Risk |
|---|---|---|
| Players ambush: enemies are unaware and exposed | open worlds, outposts | too easy; hide reinforcements |
| Enemies ambush: the room is empty, crossing a line sets it off | classic, horror | only good the first time; do not make it hard, because repeated deaths here feel unfair |
| An overlook, then a one-way entrance | bosses, climaxes | players do not look: place an item at the overlook, partly hide the entrance |

For room shape and cover: ludo-level-design.

## 8. Steer behaviour without forbidding

- To get a forgotten tool used: cut off the alternative supply and set out the right conditions. Ravenholm in Half-Life 2: little ammo, plenty of throwable objects, slow enemies.
- To reduce overuse: make the environment get in the way. Zora's Domain in Breath of the Wild has constant rain, so climbing is hard.
- Every encounter must leave at least one thing for each build you promised. Cyberpunk 2077: every fight needs something to hack.
- Create temporary motivation: make upgrading old gear cost more than finding new gear (Meyer, God of War Ragnarok). Numbers go to ludo-balance.

## 9. Checks

- [ ] Hide the colours and look only at silhouettes: can you tell every type apart?
- [ ] Does each type have a different "it forces me to..." sentence?
- [ ] If you remove this enemy from the game, which encounter breaks? None: really remove it.
- [ ] Do the tactics against each enemy still work when they appear together?
- [ ] Are there at least two ways to win that testers come up with on their own?
