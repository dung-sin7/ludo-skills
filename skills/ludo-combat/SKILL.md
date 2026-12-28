---
name: ludo-combat
description: >-
  Design and critique combat systems: attacks and frames (anticipation, recovery, cancels), dodge, block and parry,
  enemy rosters, encounters, bosses and telegraphs, health and healing, consumables, stealth, shooter pacing,
  difficulty and flow (DDA, difficulty modes). USE WHEN the user is making an action game, shooter, soulslike,
  tactics game, roguelike or horror game; says "combat feels boring", "players just spam one move", "parry is too
  strong", "my boss is unfair" or "a damage sponge", "my enemies all feel the same", "nobody uses potions",
  "players hide behind cover all the time"; or asks "regenerating health or health packs?" or "should I add an
  easy mode?". NOT for damage formulas, stat curves, TTK or economy (ludo-balance); cover and arena layout
  (ludo-level-design); hitstop, shake, sound or HUD (ludo-game-feel); AI code (ludo-programming).
---

# Combat, enemies, health and difficulty

Good combat is a chain of decisions under pressure: who to hit, where to stand, what to use, when, and how to answer an attack (Brown, Combat 15:00). Every proposal you make must say which decision it adds, removes or makes clearer. "Add a cool boss" is not a proposal.

Reply in the user's language.

## Which file to read

| Task | Read |
|---|---|
| Attacks, frames, animation cancels, parry, anti-spam, stunlock | `references/melee.md` |
| Enemy roster, role matrix, building and tuning one enemy, encounters | `references/enemies-and-encounters.md` |
| Bosses: attacks, phases, telegraphs, asset reuse, stealth bosses | `references/boss.md` |
| Choosing a health system; why players hoard potions | `references/health-and-pickups.md` |
| Shooter pacing, horror, defence with advance warning: Doom, Titanfall 2, Dead Space, FTL, Into the Breach | `references/rhythm-and-pressure.md` |
| Difficulty modes, DDA, flow, organic difficulty, "cheesy" play | `references/difficulty-and-flow.md` |
| Stealth: sight, noise, suspicion state | `references/stealth.md` |
| Tracing sources, licences | `references/sources.md` |

## Step 1. Ask, five questions at most

1. Who should players feel they are: a predator, a survivor, a stalker, a tactician?
2. PvE or PvP? PvE promises a victory that is delayed but certain; PvP promises fairness. Different promises, different rules.
3. What is the main way to avoid damage: moving, timing, aiming first, taking cover, or planning moves?
4. What does losing cost, and how far does the loss go?
5. What are players doing over and over right now? If there is a playable build, this is the most important question.

If there is a project, read: the function that applies damage, attack and enemy data, AI states, spawn tables. Make a table of the current state before commenting.

## Step 2. Choose the defensive axis

Every game has one main answer to "how do I avoid getting hit". Everything else must fit it.

| Axis | Examples | Requires | Broken by |
|---|---|---|---|
| Movement | Doom 1993, 2016 | projectiles slower than the player, accurate fire while running | hitscan enemies, aiming down sights |
| Timing | Dark Souls, Cuphead | readable telegraphs, invincibility frames | attacks faster than reaction time with no warning |
| Aim and information | Counter-Strike | high damage, clear sightlines | enemies with far too much health |
| Take the hit, then recover | Halo, Gears of War | regenerating health or shields, cover | small scattered damage |
| Planning moves | Into the Breach | full advance warning, visible consequences | hidden chance |

A common system-level fault is **mixing axes without knowing it**. Titanfall 2 wants players to charge ahead, but hitscan enemies, regenerating health and reloading push them back into cover (Brown, FPS 8:00-9:00). If players are not playing the way you intend, find the rule that pays for the wrong playstyle before you write a tutorial.

## Step 3. Check every player tool

One line for each attack, weapon and spell. Force each one to have its own niche with little overlap.

`Name | Use it when | Strong at | Price (slow, exposed, costly, cooldown) | What else can also do this`

- The last column is full: merge or cut.
- The price column is empty: this will be the only move players use.
- Kinds of broken decision: meaningless (different name, same result), obvious (always one answer), blind (no information to choose with). Fix in this order: remove, automate, give more information (Schreiber L7; "give more information" is inference).
- Time pressure turns an obvious choice into a real one. That is why, at high speed, each decision must be simpler.

## Step 4. Check the balance of offence and defence

Ask: can a skilled player win **without ever defending**? Can they win by **only waiting to counter**? If either answer is "yes", half of the system is dead.

- Offence only: add poise/super armour, stamina, several enemies at once, uninterruptible attacks, enemies that break out of stun.
- Defence only: narrow the parry window, punish a miss, charge a resource, change the reward from an instant kill to an opening.

Details and numbers are in `references/melee.md`.

## Step 5. An enemy is a question, a group is a problem

1. Build the role matrix; find empty cells and any two enemies that duplicate each other.
2. Each enemy forces players to move or switch tools in its own way.
3. A normal encounter has 2 types; 3 types is already hard to read. 1 type is for teaching or resting.
4. Check priority: is there an enemy worth killing first, and can players see that?
5. An enemy that **resists** some attacks is good; an enemy that **only dies** to exactly one attack kills all choice.

## Step 6. Test for fairness

For every source of damage, ask all five questions:

- [ ] Can players see or hear it before it hits?
- [ ] Is there at least one way to avoid it with the resources they have at that moment?
- [ ] Is there enough time to react on the first encounter? If not, is the price of learning small?
- [ ] After being hit, do they understand why?
- [ ] Has the person who made the boss beaten it without taking a hit? (Igarashi's rule, Brown, Health 1:00)

Hard rule: an unavoidable attack must give the health back somehow; that is why regenerating health arrived together with hitscan enemies. But if you can remove the undodgeable attacks, you may be able to remove regenerating health too.

## Step 7. Difficulty

Do not jump straight to Easy/Normal/Hard. Go in this order:
1. Does the gameplay already contain ways to make it easier or harder for yourself (another route, another tool, a level of risk)?
2. Are there separate settings for things unrelated to the core skill?
3. Only then consider difficulty modes and automatic DDA.

Reasons, evidence and counterarguments are in `references/difficulty-and-flow.md`.

## Output template

```
SUMMARY: this system wants players to feel ... ; the current rules pay for ...

DEFENSIVE AXIS: ...   Rules that contradict the axis: ...

PROBLEMS (ordered by harm)
1. Observable symptom -> rule that causes it -> decision that is lost
   Smallest fix: ...   Expected side effect: ...   How to test: ...

TOOLSET: table from Step 3
ENEMY ROSTER: Role | Speed | Health | Range | Attacks | Telegraph | What it forces players to do | Pairs with
ENCOUNTER: Opening (who sees whom first) | Waves | Mid-fight change | End signal
BOSS: Phase | Attack | Telegraphed by what, for how long | How to avoid | What is learned | Added layer

HANDOFF: numbers -> ludo-balance; layout -> ludo-level-design; impact -> ludo-game-feel
```

Use only low/medium/high for stats at this stage; settle exact numbers once there is a playable build.

## Tuning rule once it is playable

Make big changes first. If a 100-health enemy feels weak, try 200, not 115. If 200 is too tanky, go to 150; if it is still weak, 300-400 (Yang, Enemy design). You are looking for a range, not yet for a number.

## Common mistakes

- Making a boss hard by multiplying its health. The fight gets longer, with no new decisions.
- A parry that is both easy and an instant kill: the whole game becomes standing and waiting (early Assassin's Creed).
- Teaching with a wall of button prompts instead of letting players meet each enemy type alone first.
- Smart enemies with little health: they die before they can show they are smart.
- Melee enemies only: terrain loses its meaning.
- Plentiful potions in an easy game, or scarce ones in a brutal game: both leave the inventory full at the end.
- Treating the number of deaths as a measure of boredom. Some people die a lot and still have fun.
- Patching "cheesy" play on sight. First ask whether it is more boring than playing well, and who needs it as a lifeline.
- Copying a rule from a reference game without the rules that go with it. Removing regenerating health but keeping hitscan enemies is a recipe for frustration.

**Citation codes in brackets** (short names, lesson numbers, timestamps) are there for verification and are explained in `references/sources.md`. Do not copy the codes into your answer; when you need to cite, name the author or the work.
