# Metrics and statistics

## 1. Write the question first, measure later

For every question, fill in all four columns **before** running the playtest (Schreiber, Balance L8):

| Question | What to measure | Analysis | Which result means change it, which means leave it |
|---|---|---|---|

If you cannot fill in the last column, do not measure yet. Small team: measure only what you already have a question for. Team with a data analyst: logging broadly is fine, but remember that if you dig deep enough you will always find false correlations.

The things you want to know (fun, difficulty, fairness) cannot be measured directly; you have to choose a proxy and say how it could be wrong. Players may come back because it is fun, or because they are afraid their crops will wither.

## 2. Reading the numbers

- Always look at the **mean together with the median and the standard deviation**. Mean 5 minutes, median 6 minutes: most people take longer than 5 minutes and a few are very fast. Look for a shortcut, or for people skipping dialogue.
- Outliers: remove them if you are looking for typical play; if you are hunting bugs, **keep them and look closely**. One person taking 30 minutes may have gone to make coffee; three or four people means something is going on.
- Data tells you **that** something is happening, not **why**. Write down at least three explanations, then measure more to rule some out.

**Correlation with winning.** Suppose 95 of 100 Puerto Rico winners bought a Factory. Four possibilities: the Factory is too strong; players who are already winning buy it; an early move causes both; chance. How to separate them (inference): compare the win rates of buyers and non-buyers **at the same score just before the purchase**.

## 3. Sample size

`stats.mjs` with type `sampleSize`: telling 55% from 50% takes about **783 games**; telling 60% from 50% takes about 194. With 20 tabletop playtest games, **do not claim a win rate**; use observation and the cost curve. Schreiber once built a 60-card deck with only 16 lands because a few tries looked fine; counting and calculating showed the problem at once (L8).

If you look at 20 characters at once, on average one of them will look "off" purely by chance. The script already widens the confidence intervals for the number of choices.

The sample must resemble real players: the development team does not represent the general audience.

## 4. Reading the pick × win table

| | Wins a lot | Normal win rate | Wins little |
|---|---|---|---|
| **Picked a lot** | suspect it is overpowered, check the cause | attractive; learn from what makes it good | players like it for another reason, fix it gently |
| **Picked little** | hard to use or not discovered yet; **a time bomb** | complex or not fun | weak or too expensive |

Magic's Necropotence was almost ignored for about six months, then became one of the strongest cards (L8). Rarely used does not mean weak.

Also measure **seat advantage**: turn order against results. Go gives the second player 6.5 or 7.5 points of compensation; the half point prevents draws.

## 5. Online games

- MAU/DAU: 1 means everyone logs in every day, about 30 means nobody comes back. Outside roughly 1-31 the data is wrong. Check how it is calculated before comparing two sources.
- The same revenue can hide two different problems: few people pay but pay a lot (high ARPPU) is a **conversion** problem; many people pay a little is a **spending ceiling** problem.
- Star ratings cluster at the two ends, 1 and 5; trust behaviour over what people say.
- A/B tests: split **randomly**, not by account creation date. Avoid testing on things that affect competitive balance, unless you tell players clearly.
- Growth is usually S-shaped; do not extrapolate an exponential curve.

**Limits:** metrics take you to the nearest peak; they do not show you a different mountain. And they measure behaviour, not whether the game is good for players' lives. If a change raises the numbers by making players afraid of losing things, say so plainly.
