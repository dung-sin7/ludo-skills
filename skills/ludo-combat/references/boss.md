# Bosses

Sources: Mark Brown, *How Cuphead's Bosses (Try to) Kill You* (2017); the God of War and Dishonored parts of *The Level Design Book*; Brown, *How Games Do Health*. Brown says clearly that the Cuphead video only covers how bosses **attack**, not how players **beat** them.

## 1. Three ingredients

A boss fight mixes **memory** (learning patterns), **reaction** (you cannot predict everything) and **execution** (you know what to do and still have to pull it off).

| Leans towards | Becomes | Example |
|---|---|---|
| Memory | learn by heart, then replay the inputs | Little Horn, Super Meat Boy |
| Reaction | luck | |
| Execution | tiring, with nothing to understand | |

The two rows without an example are inference; the source only gives the first example. Write down the ratio you want before you draw any attacks.

## 2. Attack patterns

Attacks exist to force movement. Palette of projectile paths: straight, arcing, returning, splitting, zigzag, sine wave, aimed at the current position, homing. Tune the difficulty of each pattern with speed and size.

Each attack in the fight must be avoided in a different way. In the Baroness Von Bon Bon fight: the Gobstopper homes in, so you must keep moving; the Gumball Machine scatters candy, so you must weave back and forth.

**Fix the structure, loosen the timing**: the cat always splits into four mice, but you do not know when or where. Players can still learn it, and still have to look.

## 3. Telegraphs

- Channels: pose, sound, text. At least two channels for a lethal attack (inference).
- The wider an attack and the harder it is to avoid, the longer the telegraph.
- Colour tells players how to respond: yellow invites a parry, red cannot be blocked (Valkyrie). Add a shape or a sound for colour-blind players.
- Valkyrie Gunnr: backs far away before striking, which adds up to 2-3 seconds to prepare. It teaches through rhythm, not text.

Attacks that break the rule: Cuphead's full-screen laser is almost certain to hit the first time. This is acceptable only when dying is the agreed way to learn: fast retries, a short fight, avoidable the second time. Compare Igarashi's rule: the boss programmer must beat it without being hit. The two do not contradict each other: one is about **avoidable**, the other about **avoidable the first time**. State clearly which one your game promises.

## 4. Raise difficulty by stacking layers

Recommended order:
1. One simple pattern, learned alone.
2. Two known patterns at the same time.
3. Environment: wind that pushes, moving platforms, objects that pass on a cycle (these need telegraphs too).
4. Loss of the safe zone: a spot that used to be safe is now in the line of fire.
5. Deceptive variants: same opening pose, different ending (Valkyrie Kara), or a familiar lead-in cut short (Geirdriful), so that the rhythm must be learned again.

Multiplying health comes last on the list: it is almost never fun.

## 5. Phases

Benefits: length without repetition; each phase is a small reward; players know which patterns belong to which phase; there are surprises.
Cost: losing sends you back to phase one. The more phases there are, the more you must watch for an opening that players know by heart turning into a chore (inference). Ways to reduce this: shorten the first phase when it is played well, or randomise the order, as Von Bon Bon does by picking three of five mini-bosses.

## 6. Beating the boss, not just surviving

Brown remarks that Cuphead often feels more like outliving the boss than defeating it, because holding the button is enough to shoot. Memorable fights usually make players step into danger and use what they understand. Ask:
- Can players win by keeping their distance and tapping steadily?
- Does the boss's opening come from something players **do**, or only from **waiting**?
- What previously taught skill does this fight test?

## 7. Saving on assets

- Nine Valkyries share a model, animations and most of their moves; the order, conditions and a few unique moves differ. The first three are an open classroom with no forced order.
- A boss does not have to be a new species. A regular enemy with its own script works, and so does a puzzle built around an NPC. The arena must be revised in parallel with the boss.

## 8. When the game allows many playstyles

Dishonored's stealth boss Daud: sneaking past and fighting are both valid. The designer wrote the goals first, then drew a flowchart for each strategy and odd case. Her own second lesson: if the document is too long, nobody can keep it up to date. One page of goals plus a flowchart is enough.

Checking a boss in a game with varied builds: list each build path and write down how it wins. An empty cell is a promise broken right at the climax.

An immortal pursuer (Hunter, Dead Space) reverses the rule "kill everything and you are safe", so finally defeating it is a great relief. Use it rarely, and let players know early that shooting will not kill it.

## 9. Boss sheet

```
Promise: avoidable the first time / avoidable after learning
Ratio memory : reaction : execution = .. : .. : ..
Tests the skill taught in: ...
Phase | Attack | Telegraph (channel, seconds) | Avoid by | Fixed | Random | Added layer | Opening appears when
Death: back to where, what is lost, how long to return to the fight
The maker has beaten it without being hit: yes / not yet
```
