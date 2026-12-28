# Situational balance

Situational value = the weighted average of value over all situations (Schreiber, Balance L6). The deciding question is always: **how easily can players swap gear?**

## 1. The two extremes and the middle

- **Cannot swap:** take the expected value over all situations. A sword deals double damage to dragons, and dragons are 10% of enemies: 0.9 × 1 + 0.1 × 2 = 1.10 times. A sword that is 1.5 times as good but terrible against trolls (5% of fights, value −250): 0.95 × 150 − 0.05 × 250 = 130, not 150.
- **Free swapping:** weaknesses are almost meaningless because players put the item away. Count only how much it is **better than the best item they already have**, times frequency. That is why the tenth item is almost worthless; the cure is to lower prices, raise income, or let players choose what to buy.
- **In between:** calculate both and take the range, then playtest.

Versatility is worth as much as the **uncertainty**. A fire shield or an ice shield costs 10 each; a bundle of both is worth: 10 if you know the enemy in advance, 20 if you do not know and cannot swap, about 15 if you can buy in time half the time (L6).

## 2. Who controls the situation?

- Players can create it themselves (combos, choosing their fights): price by the **best case**.
- They cannot create it: price by the **expected value**.
- Specialised gear brought out only when needed (a sideboard): treat the situation as happening nearly 100% of the time. An effect that deals 10 damage but only to the Red faction may be discounted for a 40-50% frequency only if players are **forced** to carry it in the main deck.

The most common mistake of humans and machines alike: seeing "only against dragons" and discounting by how often dragons appear, when players can change weapons before every fight.

## 3. Hard cases

- **Area damage:** multiply by the expected number of targets (evenly 1-3 means × 2), then **subtract some**: if damage is spread evenly and nobody is down yet, enemy firepower has not dropped, and area damage itself makes enemies spread out.
- **Defense and offense:** on a d20, +1 to hit equals +1 armor in a one-on-one duel; surrounded by four enemies, armor is worth four times as much. Adjusting the ratio of crowd fights to boss fights is a way to balance without touching the stats.
- **Ally buffs:** price by the strongest ally who can receive the buff, times how often players are in a group.
- **Multiclassing:** a suggested starting point is that a single class is about 1.5 times as strong as each half of a dual class (single level 10 ≈ dual level 7-8).
- **Combos:** price the whole set at its best, then divide it back according to how useful each piece is alone.
- **Items that let you choose one of several:** somewhere between the price of the best option and the sum of all options.

### Damage per hit and per second (added by the skill author, not from the book)

In a real-time game with attack speed, DPS is not enough. Always make three columns:

| | Damage/hit × hits/second | DPS | +4 per hit | Enemy with 3 flat armor |
|---|---|---|---|---|
| Dagger | 6 × 4 | 24 | 40 (+67%) | 12 |
| Sword | 10 × 2 | 20 | 28 (+40%) | 14 |
| Hammer | 30 × 0.7 | 21 | 23.8 (+13%) | 18.9 |

- **Flat per-hit** bonuses (flat damage, poison, life steal per hit) favour fast weapons; **flat** armor favours heavy weapons. Percentage bonuses are neutral. If the dagger dominates because upgrades add flat damage, fix the upgrades, not the dagger.
- **Time to kill (TTK)** = (health ÷ damage per hit, rounded up, minus 1) ÷ hits per second, if the first hit lands immediately and nothing misses. Then account for the share of time you can actually attack: if a boss is only open 40% of the time, TTK is 2.5 times as long.
- Set boss health from the fight length you want: health ≈ players' median DPS × number of seconds × share of time open. Recalculate with the weakest weapon a player could bring there.
- **Nerfing a widely used weapon raises the health of every enemy** for the people who use it. If the dagger drops from 6 to 5, a 1000-health boss takes about 20% longer. If players already complain about spongy enemies, fix the boss first.

## 4. Hidden costs

- **Sunk costs:** in StarCraft the first Dragoon carries the cost of the buildings: 125 + 150 + 200 = 475 minerals; with ten of them it is about 160 each. Compare units at **realistic quantities**, not at list price.
- **Single use or permanent:** 50 against 500 breaks even after 10 uses. Estimate the number of uses before setting the price.
- **Opportunity cost:** choosing this branch locks the other one.

## 5. Items that strengthen their neighbours

The Desktop Tower Defense exercise in L6: a 4×3 grid, a Swarm tower deals 480 damage for 640, a Boost tower costs 500 and adds 50% to every adjacent Swarm (diagonals included). By hand Schreiber arrived at a row of Swarm, a row of Boost, a row of Swarm: 8640 damage / 7120 = 1.21, and said it had not been checked by machine. `self-test.mjs` has brute-forced all 3^12 = 531,441 placements: **it is indeed optimal**. Boost gives 2.4 damage per coin, Swarm 0.75: support items look harmless because they deal 0 damage themselves, so always measure their **indirect** contribution.

For PvE, the expected value is enough to start with; in PvP, players create the situation frequencies, so you need playtests or data (L6).
