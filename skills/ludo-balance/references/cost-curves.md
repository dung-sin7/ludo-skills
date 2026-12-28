# Numeric relationships and cost curves

## 1. Map the resources before changing numbers

1. Each resource is a box, each conversion is an arrow labelled with its rate. Include **time** as a resource.
2. Find the **central resource**: the one tied directly to winning and losing. In Dragon Warrior it is health; magic, attack and defense can all be converted to health (Schreiber, Balance L2).
3. Follow every closed loop. If the rates around a loop multiply to more than 1, it is a resource printing machine. Super Mario: 100 coins buy 1 life, so any level that has more than 100 coins and can be replayed gives infinite lives (L2).
4. Convert everything to the central resource before comparing.

## 2. Choose the type of relationship

| Type | Example sequence | Use when | Watch out |
|---|---|---|---|
| Linear | 5 MP for 50 HP | you want easy mental arithmetic | easily swallowed by something next to it that has a rising curve |
| Triangular | 1, 3, 6, 10, 15, 21, 28 | costs should rise steadily; a good default choice | |
| Exponential | 1, 2, 4, 8 | you want an explosion, short term | "double it" effects are almost always too strong |
| Decreasing | 7, 6, 5 | rewarding accumulation | set a floor before it reaches 0 or goes negative |

When two relationships are combined (L2): linear with linear multiplies the coefficients (2 × 5 = 10); two rising curves reinforce each other and grow faster than either one; exponential crushes triangular; two curves **of the same type divided by each other cancel out**. Baldur's Gate: Dark Alliance needs 1000, 2000, 3000 XP per level and gives 1, 2, 3 upgrade points, so it is really always 1000 XP per point. Looking at each table alone, you would think the game gets harder. Check with `progression.mjs` and `upgradePoints`.

**Thresholds make value jump in steps.** If every unit has 5 health, the 5th point of damage is worth far more than the 4th (L2). Before changing health or damage by 1 point, build a "hits to kill" table for every pair; make changes where the number of hits changes, because elsewhere they are almost invisible.

## 3. The cost curve

Use it for **transitive** items: better things cost more. Convention: cost includes every drawback and limitation, benefit includes everything good; a balanced item has total benefit equal to total cost (L3).

Distinguish two pairs of problems, because the cures differ:

- **Overpowered**: wrong at any price, so reduce the benefit. **Undercosted**: just raise the price.
- **Underpowered**: nobody would take it even for free, so increase the benefit. **Overcosted**: lower the price.

### How to derive the curve

1. Start from **vanilla** items (no abilities). Choose a unit of measurement and set it to 1.
2. Set a **base cost** for existing at all (taking up an inventory slot, taking up a place in the deck). Magic 2011 fits a base of 1.
3. Find **pairs that differ in only one thing** to isolate one unknown at a time.
4. Guess the remaining unknowns, then check them on other items. One item off by 1 unit is normal; a whole group being off means the model lacks a term.
5. Put it into `scripts/cost-curve.mjs`, with `"?"` for the unknown weights.

The Magic 2011 curve Schreiber derived: base 1; colorless mana 1; first colored mana 2; second colored mana 3; a surcharge from 4 or 5 mana depending on color; each point of Power or Toughness 1; most keywords 1. The surcharge from 5 mana has a reason: by then you can no longer count on having enough mana every turn (L3). Look for a similar threshold in your game.

**The script caught something the book does not mention:** running that same model on 29 cards, `U1 1/3` is also 1 point above the curve. The book also contradicts itself on Deathtouch: the calculation gives 3, the summary table says 2. Lesson: recompute the whole list by machine, do not stop at a few sample cards.

### The shape of the curve is a design decision

If benefits get more and more expensive, the early game matters; if they get cheaper and cheaper, the late game matters; a staircase creates distinct phases (L3).

### Pricing rules

- A limited benefit is still a benefit; it never becomes a cost.
- If you may **choose one of two** benefits, the price is at least that of the more expensive one.
- When unsure, err on the **weak** side: items that are too weak get ignored, items that are too strong wreck the whole game (L3; GDC L16).
- Changing one coefficient changes every item that uses it. Record coefficients in one place and generate the numbers from there.
- **Power creep**: a new set gets compared with the best items of the old set. Compare with the *curve*, not with the strongest item.

### When a cost curve does not work

- Items that counter each other: use a matrix, see `intransitive-and-metagame.md`.
- Value that depends on the situation: work out situational value first, see `situational-balance.md`.
- "Apples and oranges" items that cannot be compared: the only way left is a lot of playtesting (GDC L16).
