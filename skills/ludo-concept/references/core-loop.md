# The core loop

Read when: drawing or diagnosing the core loop; discussing retention, nostalgia, or characters tied to mechanics.

## 1. The skill atom (Daniel Cook 2007)

Four stages: action → simulation → feedback → the model in the player's head. The Mario example: press a button, the character flies in an arc, the screen shows the jump, the player understands "this button jumps". It usually takes several passes to understand.

Link atoms into a chain: jump → get onto a platform → see what is on the platform. When building a concept, draw the first 5-8 atoms (the number is this skill's), one per line:

`skill | which skill it needs first | feedback | what it is used for right afterwards`

Read the chain to find faults:
- **Empty feedback stage**: the player learns nothing from the action.
- **No "used for what"**: the skill burns out (burnout). If there is nothing on the platforms, people stop climbing them, and then stop jumping.
- **Early breaks are more dangerous**: a fault near the start of the chain cuts off the whole branch after it.
- **Short sight**: players can only anticipate value one or two links ahead. Distant rewards need nearer milestones leading to them.
- **Repetition is fine if it has a purpose**: the joy of mastering something comes only once, but people will happily jump thousands of times to reach a higher skill.
- **Decorative bait** (red herring): images and stories that evoke associations give a brief pleasure that fades fast. Do not rest the core loop on them.

Cook argues that MDA lacks a model of the player and is hard to verify, whereas a skill chain lets you measure where burnout happens. Use MDA to choose the destination and the skill chain to check the route.

## 2. Intention and perceivable consequence (Doug Church 1999)

- **Intention**: players form their own plan from the situation and what they know.
- **Perceivable consequence**: the world responds clearly.

Mario 64 manages this with few moves that always work and predictable physics: when a plan fails, you know why at once. A few fully supported actions are better than many half-finished ones. Each world has several goals, so the first visit already shows things meant for a later one.

The test: given a situation in the concept, can the player say "I'm going to... then..., and if it fails it's because..."? The consequence must be tied to a decision the player **knows** they are making. A fork with no clues followed by punishment is a perceivable consequence, but still unfair.

These are tools, not bricks: having all the tools does not make a good game, and they can conflict. The more the designer wants to stage moments, the less agency the player has. Three ways of handling this that Church analyses:
- **Divide the territory**: Final Fantasy keeps the story linear but gives the player full control of combat and party. To turn the story's page, you must win the fight.
- **Let players make the story**: sports and fighting games; the course of the match is the story.
- **Accept losing intention to gain story**: adventure games. Players easily end up guessing what the designer had in mind.

A hidden layer of statistics also blurs consequences: Tekken tells you at once why you lost, while NBA Live or an RPG leaves people blaming luck. Both are usable, but the concept must choose deliberately.

## 3. Every item does two jobs (Downwell, GMTK)

Downwell wanted only three buttons: left, right, jump. In the air, the jump button becomes the fire button. Bullets kill enemies, break blocks and slow the fall. Stomping an enemy both reloads and extends the combo; landing reloads but breaks the combo. The result is a lot of depth from few parts, and two jobs pulling against each other create decisions by themselves (a weapon you dislike that comes with health).

Make a table `item | job 1 | job 2 | do the two jobs pull against each other`. For an item with one job: merge it into another or cut it. Be careful: overdone merging makes buttons unpredictable; each state (on the ground, in the air) should have only one meaning (this skill's note).

## 4. Retain without manipulating (GMTK)

Mark Brown flatly rules out daily rewards, decaying resources and playing on the fear of missing out. Techniques he considers usable:

| Technique | Example | Ask of the concept |
|---|---|---|
| Vary play style and intensity | Uncharted 2 mixes shooting, climbing, puzzles, rest | What comes after the tensest stretch? |
| Regular novelty | Mario changes idea every level | How many variations can the core bear? |
| Tease what is not yet available | doors in The Witness, Hollow Knight | What do the first minutes show that you cannot do yet? |
| Long goals with short milestones | Stardew Valley | How far away is the nearest milestone? |
| Optimisation and automation | Factorio | Which manual job is the player later freed from? |
| Short losses, different next time | Tetris, Spelunky | How many seconds does a restart take? |

Teasing is cheaper than more content because it stretches the gap between two new things. His counterexample: Doom's combat is excellent, but the intensity stays high for so long that he gave up partway. That is one person's experience, not data.

**The motive test** (Phùng Ký, 2007, criticising Chinese online games): for each feature, ask whether it makes the game more fun or is only there to make money. A designer who insists everything makes the game more fun is a bad sign. He once built an elaborate medal system to increase replay, then realised such things are only accents, not the reason people love a game. His second question: do the developers themselves play this game in their free time? This is a subjective essay, not research.

## 5. Nostalgic games (Shovel Knight, GMTK)

Four principles: borrow from many sources instead of one; take the best parts; dare to modernise the bad parts; follow **memory** more than the hardware. Shovel Knight dropped limited lives, lets players destroy checkpoints for extra money (choosing their own difficulty), and uses many scrolling layers the NES could not do. Mighty No. 9 clings to one source and keeps its bad habits too.

A concept "like the games from my childhood" must have two columns: what to keep, what to drop.

## 6. Characters that speak in place of a tutorial

Super Mario Bros.: the Goomba walks towards the player and blocks the way, forcing them to learn to jump; the Koopa has a shell, so after a stomp it can be kicked; the Spiny's red spikes say do not stomp. Dark Souls: spears thrust far, heavy armour is slow and hard to stagger, and movements telegraph attacks.

In the concept, record for each character or enemy: what its shape promises → how it really behaves → which skill it teaches. If one of them breaks the pattern, its shape must warn of it. Combat detail: `ludo-combat`.
