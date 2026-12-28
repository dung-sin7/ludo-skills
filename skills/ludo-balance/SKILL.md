---
name: ludo-balance
description: >-
  Numeric game balance: cost curves, probability, loot and pity, situational value, XP curves and pacing,
  economy and inflation, playtest statistics, rock-paper-scissors style payoff matrices, metagame,
  theorycrafting. Ships Node.js scripts that calculate and simulate instead of guessing.
  Use when the user asks "is this OP?", "how should I price this weapon/card/hero", "what should the drop rate be",
  "gacha", "leveling feels too slow", "my economy is inflating", "is a 55% win rate a problem",
  "everyone plays the same build", "buff or nerf", "the first player always wins" (video or board games), or shares a stat table, spreadsheet or match data.
  Not for: running playtest sessions (ludo-playtest), hit feel and enemy design (ludo-combat),
  pacing inside one level (ludo-level-design), ideas that have no mechanics yet (ludo-concept).
---

# Game balance

Principle: **never give a balance number you have not calculated**. Human intuition and language model intuition both fail on probability, resource loops and counters. If a script covers it, run it, then report the result. If you cannot run it, show the calculation.

Reply in the user's language.

## Step 1. Ask until you have a solvable problem

If you already have numbers to work with, give a provisional answer first, state your assumptions, then ask at the end. Ask first only when nothing can be calculated without the answer. At most three questions per turn, picked from this list by what would change the answer most:

1. **What does "balanced" mean here?** There are four different meanings (Schreiber, GDC L16): difficulty that suits a single player; two sides that start differently but are fair; several strategies that are all usable; items of the same price that are worth the same.
2. What is the symptom, **who** sees it, at what skill level, over how many games?
3. What is the central resource (the one tied directly to winning and losing)?
4. **How easily can players change their choice** once they know the situation?
5. Is there a stat table or data? Ask for the file. If not, state clearly which numbers are assumptions.
6. If you are calculating by price, also ask: **is price a real constraint?** If weapons are picked for free at the start of a match, or everyone has money to spare, a cost curve is meaningless; compare power directly.

If the core mechanic is still changing, **stop**: tuning numbers now is wasted effort. Move to ludo-concept or ludo-playtest.

Also ask: do players **expect fairness**? The Great Dalmuti and Betrayal at House on the Hill are heavily lopsided and still fun, because players know that in advance (Balance L10). In that case, do not flatten it.

## Step 2. Choose the tool

| Problem | Read | Run |
|---|---|---|
| Better items cost more; pricing; finding off-curve items; resource loops | `references/cost-curves.md` | `cost-curve.mjs` |
| Rates, dice, loot, gacha, pity, "the game is cheating" | `references/probability-and-fallacies.md` | `simulate.mjs` (`loot`, `dice`) |
| Items that are strong only in some situations; DPS, armor, time to kill (TTK), boss health; area damage; combos; support items | `references/situational-balance.md` | `simulate.mjs` (`skirmish`) |
| XP, play time, difficulty spikes, games that drag, snowballing | `references/progression-and-pacing.md` | `progression.mjs` (`progression`) |
| Gold, inflation, markets, auctions, kingmaking, turtling | `references/economy-and-multiplayer.md` | `progression.mjs` (`economy`) |
| Win rate, pick rate, DAU, how many games are needed | `references/metrics-and-statistics.md` | `stats.mjs` |
| This counters that; a one-build meta; depth for skilled players | `references/intransitive-and-metagame.md` | `matrix.mjs` |
| Need to cite sources or licences | `references/sources.md` | |

Read only the files the problem needs. When many items differ in price and also counter each other, work out prices first, then put the prices into the matrix.

### Running the scripts

They need Node.js and nothing else. Paths are relative to this skill's folder:

```
node scripts/matrix.mjs --help
node scripts/matrix.mjs assets/rock-paper-scissors.json
node scripts/simulate.mjs assets/loot-pity.json --seed 7
```

Copy the closest sample file from `assets/` into the user's project and edit the copy; do not edit the sample. Available samples: `rock-paper-scissors`, `knights-archers-flyers`, `game-of-malkav`, `magic-2011`, `weapons`, `skirmish`, `loot-pity`, `dice`, `progression`, `dark-alliance`, `economy`, `economy-with-tax`, `stats-choices`, `stats-times`. Add `--json` to get output for another program. If you suspect a script is broken, run `node scripts/self-test.mjs` (37 tests with known answers, about one second).

If the scripts do not fit the game's rules, write your own simulation, and **check it on a case you can work out by hand** before trusting it.

## Step 3. Find the root, then fix

Keep asking "why" until you reach the layer that produces the imbalance, and fix it at that layer (Balance L1). Distinguish:

- **Overpowered** means reduce the benefit; **undercosted** means only raise the price. The same goes for underpowered and overcosted.
- An item many people buy may simply be **easy to notice**; an item winners own may be a **consequence** of already winning.
- Rarely used does not mean weak. "70% pick item X" is only a pick rate: it may be safe, easy to understand, a good fit with upgrades, or the alternatives may be dull. You need win rates among players of equal skill before calling it overpowered.
- When it involves a boss or an enemy that feels "spongy" or "unfair": calculate the numbers here, and read `ludo-combat` for attack rules and tells (the five fairness test questions).

Tuning rules (GDC L16):

1. **One change at a time.** Otherwise you will not know which one worked. A change and the price offset that pays for it count as one. With two symptoms, fix the one closer to the root first and only measure the other.
2. **Rule of 2:** if you do not know how much to change, double or halve to find the right range, then narrow it down. A 5% nudge inside the noise teaches you nothing. If you have already calculated the target, go straight to it.
3. When unsure, err on the **weak** side.
4. After changing a shared coefficient, recalculate the **whole** list.
5. Record the reason for every change.

First-mover advantage: rotate who goes first, give the later players extra resources, weaken the first turn, or play several games.

## Step 4. Check

- Substitute the result back into the problem; make sure probabilities sum to 100%; try extreme values (0, 1, very large).
- Simulation: run at least two seeds (not needed where the script prints an exact value, such as single-item `loot`). If the conclusion changes with the seed, you have not run enough trials.
- Math, intuition and playtesting **complement each other**; none is enough alone. Name the playtest that would refute this proposal; use ludo-playtest to run it.

## Answer template

```
CONCLUSION: one sentence, with a number.
ASSUMPTIONS: which numbers came from the user, which ones I set.
CALCULATION: a short table or script result (script name, input file, seed).
ROOT OF THE IMBALANCE: which layer, and why; other explanations still possible.
FIX: one priority change, old value -> new value, recalculated result.
        Fallback option, and when to switch to it.
RISKS: what else is affected.
HOW TO CHECK: what to measure, how many games, what result means rolling back.
```

This is a content checklist; in conversation, write it as prose and drop the uppercase labels. For a small question, the conclusion, the calculation and the way to check are enough.

## Common mistakes

| Mistake | Do this instead |
|---|---|
| Buffing or nerfing by a few percent as soon as something looks off | find the root, then double or halve to probe |
| Pricing specialised gear by how often its situation comes up | if players can swap gear, count it as close to 100% (Balance L6) |
| Raising X's reward so that X gets used more | this usually raises whatever counters X; run `sweep` |
| Treating symmetry as balance | a symmetric game can still have a dominant strategy (GDC L16) |
| "A 1% drop means you get it in 100 tries" | after 100 tries about 37% of players still have nothing |
| Drawing conclusions from 20 games | telling 55% from 50% takes about 783 games |
| Looking only at the mean | look at the median, SD, P90, P99 |
| Fixed money sinks against growing income | sinks must grow with income or wealth |
| Using rarity to justify more power | players who spend a lot of money will win (Balance L10) |
| Making everything exactly equal | keep the differences; options need to be **equally worth choosing**, not identical |

When the user wants to secretly bend probabilities, or exploit fallacies to increase spending, explain the trade-offs and the harm to players before doing it (`references/probability-and-fallacies.md`, section 5).

**Citation codes in parentheses** (abbreviation, lesson number, minute mark) are for verification and are explained in `references/sources.md`. Do not copy the codes into your answer; if you need to credit a source, name the author or the work.
