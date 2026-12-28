# Intransitive mechanics, payoff matrices and the metagame

## 1. When to use this

Intransitive mechanics: each choice beats one thing and loses to another. The solution is not a price but a **frequency**: under optimal play, what percentage of the time does each option appear? That is the number to compare with the design intent (Schreiber, Balance L9).

`scripts/matrix.mjs` can solve: two sides, simultaneous decisions, zero sum. It cannot solve: turn-by-turn play, three or more players, situations where both sides gain. When two teams fight, treat each team as one player.

## 2. Process

1. **Build the matrix:** rows are us, columns are the enemy, each cell is our net gain. With prices and partial wins: net gain = enemy price × share the enemy loses − our price × share we lose. A knight (50) takes down an archer (75) but loses 20% of its health: 75 − 10 = +65.
2. **Run the script** and read four things: game value, frequencies, the "Range" column, notes.
3. **Compare with the intent** (`targets`) and with **real data** (`actualFrequencies`).
4. **Adjust one cell**, use `sweep` to see how the frequencies drift, and only then change the game.

### Reading the result

| You see | It means | Do |
|---|---|---|
| "NEVER used" | dominated, sometimes by a **combination** of several options | give it a prey of its own, or cut it |
| "can be skipped", range starts at 0% | there is an optimal way to play without it | consider whether it is worth making |
| Game value other than 0 | one side has a built-in advantage | compensate in the starting rules, or accept it |
| Optimal frequencies far from real data | players are not that good yet, or the matrix is missing a factor | ask before changing anything |

## 3. The results are counterintuitive, so always calculate

- **Extra reward for X raises whatever counters X.** If a win with Rock counts double: Rock 25%, **Paper 50%**, Scissors 25%. If you want X used more, do not just raise X's reward; raise the reward of the thing **X beats** (inference from the symmetry of the three moves). Check with `sweep`.
- A win with Rock pays 3, Paper 2, Scissors 1: the ratio is 1:3:2 (GDC L16).
- Knight/archer/flyer priced 50/75/100: 14:10:13 out of 37, nearly even although the prices differ by a factor of two.
- If only one side gets the double reward for winning with Rock: the advantage is only 1/12 point per round. An asymmetry that looks big can be very small.
- Adding Dynamite (beats Rock and Paper, loses to Scissors): Paper dies completely and the game is back to three moves. **Adding an option may add no depth.**

## 4. Two places where the book's calculation is wrong (checked by script, see `self-test.mjs`)

**Game of Malkav (6 × 5).** The book reduces it to P2/P4/P6 and O1/O3/O5 by following a chain of "best responses", and gets a value of 0.31. That reduction is **not valid**: against the opponent's 35:41:24 mix, playing P5 gains 4 × 0.35 + 2 × 0.41 = 2.22, far more than 0.31. The correct solution of the full matrix: P2/P3/P4/P6 ≈ 45/14/32/9%; O2/O3/O4/O5 ≈ 25/28/27/19%; value 110/399 ≈ 0.28. Only options that are truly dominated may be removed; the script solves the full matrix, so you do not need to remove anything by hand.

**Three-player rock-paper-scissors, Rock counts double.** The book gets 3:4:3, but substituting that into the book's own equations gives Rock a payoff of 0.16, not 0. The correct solution: Rock = Scissors = (√17 − 3)/4 ≈ 28.1%, Paper ≈ 43.8%. The book's conclusion still holds: with three players the mix is more even than with two.

Lesson for every solution: substitute it back. Every option in use must gain **the same**, and every option not in use must gain **no more**.

The 5-card deck exercise in L9 has no answer in the book; the script gives, for the first round: match the score / +1 / +2 / +3 / +4 = 7:3:5:0:0.

## 5. Limits

- Optimal frequencies are where **experts** converge in the long run. The more complex the game, the longer real people take to get there; until then, playtests tell you more of the truth (L9).
- As soon as an opponent deviates slightly, the best response uses one move **100%** of the time. The interesting part is reading each other, so the game must give players **information to read**: seeing the enemy's units, having time to change tactics.
- Intransitivity is an emergency brake against dominant strategies, not a substitute for balance.

## 6. Metagame

- Fix an imbalance **at the layer that produces it**. If a sport is lopsided because some teams are rich, the cure is a draft or a salary cap. Printing a card that counters an overly strong deck only turns the meta into: the strong deck, the deck that hates it, and the rest (L1).
- Take away the crutches to see the disease: auctions and players ganging up on the leader can hide an imbalance. Try a few games without them.
- Some things are balanced at low skill and lopsided at high skill: the first-move advantage in Chess only shows clearly when both sides are good. Measure **by skill group**.

## 7. Theorycrafting: give players something to dissect

Secrets are dug up completely within days, so design for **being dissected** (Alex Vu, 2017):

1. Teach the controls and let players find the deep part themselves.
2. Components interact a lot; the value of item A depends on B.
3. Small details must sometimes be decisive: going from 80% to 85% is trivial, but when hit chance has been penalised to nearly 0%, 5% is everything. Conversely, +25% speed is meaningless if you are already the fastest.
4. The problem has more than one answer, and theory must be **able to be wrong** in battle.
5. Block guaranteed wins with randomness, because players will optimise the fun out of the game (Soren Johnson, cited in the article).

Quick test: post the game's stat tables for skilled players. If they agree on the best approach after one session, it is not deep enough (inference).
