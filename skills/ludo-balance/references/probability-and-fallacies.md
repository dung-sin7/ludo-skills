# Probability, randomness and player fallacies

## 1. Calculate it correctly

- **And** (independent): multiply. **Or** (mutually exclusive, same trial): add. **At least one**: 1 minus the probability of none. All outcomes must sum to 100%; that is the cheapest check.
- At least one 6 on 6d6: 1 − (5/6)^6 ≈ 67%, not 100% (Schreiber, Balance L4).
- When drawing without replacement, the draws are **not independent**; do not multiply the same number.
- **Rare × many people = frequent.** Four 10% items all dropping together is 1/10,000; with 50,000 people farming every day, it happens several times a day (L4). For every "almost impossible" event, multiply the probability by the number of trials of **all** players.
- Revealed information can change the probability, depending on **why** it was revealed. In Monty Hall, switching wins 2/3 of the time, but if the host offers the switch only when it suits him, it goes back to 50/50 (L4). When the game gives players a hint, consider the rule that produces the hint as well.
- If you are not sure of your calculation, simulate. Run again with another seed; if the result still wobbles, double the number of trials (L4).

## 2. Adjust randomness while keeping the mean

`1d6+4` and `5d2` have the same 5-10 range and the same mean of 7.5, but standard deviations of 1.71 and 1.12 (`simulate.mjs`). For **less** luck: many small dice, many events, little impact per event, a narrow range. For **more**: the opposite, or turn a decision into a roll (L4, L5).

## 3. Players misperceive, in predictable ways

| Fallacy | How it shows | What to do |
|---|---|---|
| Self-serving expectation | Shown 75-80%, they expect about 95%; winning at 1/4 odds feels normal (Sid Meier, GDC 2010, cited in L5) | avoid building a life-or-death moment on a single 75% roll |
| Attribution | A hit is my skill, a miss is the game cheating | random losses must be announced in advance and their cause made clear |
| Anchoring | 20:10 seems better than 2:1; a small base plus many bonuses is undervalued | show the **final total**, not just the parts |
| Gambler | Losing twice at 2:1 odds feels "wrong" | pity, or drawing cards instead of rolling dice |
| Hot hand | Believing in streaks although the data does not support it | do not balance by the feel of streaks; or turn streaks into a real mechanic |
| Selection | Remembering and retelling only the extreme cases | show real statistics |

Rare streaks are certain to occur: one game in 32 opens with six identical coin flips, so 3.2 million copies sold means 100,000 people see it (L5).

## 4. Tools against bad luck

1. **Hard pity**: the Nth try is guaranteed. **Soft pity**: the rate rises gradually from try K. **Deck**: draw without replacement, so bad streaks have a natural ceiling.
2. Pity raises the real rate. Example in `assets/loot-pity.json`: a base rate of 2% with soft pity from try 50 becomes an effective **2.92%**; a mean of 34.3 tries instead of 50. Recalculate the economy with the **effective** rate.
   Softening pity without losing income (skill author's arithmetic): with old mean M0 and new mean M1, players must make M0/M1 − 1 more pulls in total, or pay that much more per pull, to break even. Example: 0.6% with hard pity 90 has a mean of 69.7; adding soft pity from try 75 (+6 points per try) gives 62.9, so 10.8%. Lowering the base rate to restore the mean also works, but it takes away early luck. `simulate.mjs` with `variants` prints this. Never promise "no loss" without price and volume data; tell the user to publish the rates and to check the law where they release.
3. Report P90 and P99, not just the mean. A 10% drop without pity: after 10 tries, 34.9% of players still have nothing.

## 5. Where the sources disagree: should you bend displayed probabilities?

- **Bend in the player's favour:** Meier and the first part of L5: when the number matches what players feel, they are less frustrated.
- **Be transparent:** Alex Vu points to the XCOM mod Long War, which removed the hidden aids, and long-term players preferred the clarity; people who dissect the system need the real numbers (Theorycrafting, 2017).
- Schreiber leaves the ethical question open: bending the numbers also teaches players to misunderstand probability.

Inference for choosing: if the game has a community that does the math, competitive play or real money, **show the true number**. A light single-player game can use pity, but announce that there is pity. Do not let the displayed number contradict what players can measure.

**Boundary:** near misses, reward streaks and random rewards are also the tools of casinos. When real money is involved, spell out the harm to the person using this skill, and do not propose mechanics that exploit fallacies to push spending.

## 6. Programming traps

- **Shuffling:** use Fisher-Yates (each position picks only from the **remaining** cards). The "swap each position with any card" approach has 27 paths for 3 cards, which cannot be divided evenly among 6 orders, so it is always biased; repeating it 50 times does not cure the root (L5).
- **Poor seeds:** if you seed with milliseconds 0-999, there will only ever be 1000 different games.
- **Save scumming (reloading to re-roll):** choose one: save the seed too, save only at checkpoints, delete the quicksave on load, limit the number of saves. Each has a price (L5).
- Online games: the server rolls, the client only displays.
