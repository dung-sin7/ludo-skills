# Progression and pacing

## 1. Working formula

Perceived difficulty = (skill demanded + power demanded) − (player skill + player power) (Schreiber, Balance L7). These four numbers can be adjusted independently, so when players say it is too hard, ask: are they **not good enough yet** or **not geared enough yet**? Raising stats does not teach skill; teaching again does not rescue someone who lacks gear.

The typical shape: entering a new area is a spike, it eases as the player grows stronger, the boss is another spike, and after the boss power jumps. The `progression.mjs` table prints a "Change" column so you can see these spikes.

## 2. Build the leveling curve

1. Choose the **maximum number of minutes for the last level**, then work backwards. Do not start from the XP table.
2. Minutes per level = XP needed ÷ XP per activity × minutes per activity. Only this ratio matters.
3. If XP rewards grow more slowly than XP needed, the start is fast and the end is slow; that is usually what you want (L2).
4. Look for spikes: run the script with `maxJump` 1.5 and `maxMinutes`. This threshold is an inference; change it for your game.

XP by level is also **negative feedback**: fighting monsters below your level gives little XP, so players gather around the intended level by themselves.

Smells of a bad curve: a grind where nothing changes; spikes with no reason; dungeons that are a walkover; the hardest point sitting in the middle of the game (L2).

## 3. Rewards

- Many small rewards beat one big one. Alternate power, new areas and story; do not pile them up in one place.
- Random rewards are more gripping than regular ones, but they must be tied to **deliberate actions**. An achievement for logging in is an empty reward.
- Each area is a little longer than the one before; the story climax coincides with the hardest point.
- Ask directly: would this game be better if it were twice as long? What about half as long? Portal and Braid are short and do fine (L7).

## 4. PvP: sums and feedback

- **Positive / zero / negative:** Catan creates wealth; Poker is zero sum (negative if the house takes a fee); in Chess you only lose pieces. Monopoly pumps in money every lap but makes you win by bankrupting others, so it drags. Check whether the **economy** and the **win condition** pull against each other.
- **Positive feedback** ends the game; **negative feedback** prolongs it and keeps the race close. A good pattern for zero-sum games: negative early, fading out, positive at the end.
- Measure each player's **power over time** in playtests (for an RTS: resources plus the price of units and buildings) and plot it. Two lines braided together mean negative feedback; lines that separate and never meet again mean positive feedback.
- The moment the outcome is decided should be close to the end of the game. If the game is decided but has 30 minutes left: increase positive feedback or shorten it. Do not patch it with a hard turn limit.
- Negative feedback controlled by **players** (refusing to trade with the leader in Catan) feels fairer than feedback controlled by the **machine** (rubber banding in Mario Kart).

## 5. Adaptive difficulty and difficulty levels

- Automatic difficulty can **punish good players**; letting players adjust it themselves is safer (flOw, Pirates!).
- If the AI cheats at the highest level, say so.
- Easy mode must be tested with people who have **never played**; each person can be used only once (a kleenex tester). The people who make the game cannot judge easy mode.
- Skill follows a bell curve: aim for the middle, and use difficulty levels or handicaps for the two ends (GDC L16).
