# Economy and multiplayer problems

## 1. Take inventory of the economy

For each resource, write down: **where it is created, where it is spent, whether players can trade it, finite or infinite, closed or open** (can it be exchanged for real money?) (Schreiber, Balance L10). Choose a closed economy by default, because in an open one the designer loses control.

- Market prices settle where supply meets demand. With few players, prices swing hard: a 3-6 player board game with a market needs separate rules for small tables.
- **Substitutes** hold each other's prices down; **complements** push each other's prices up, especially the last piece of a set.
- Benefits that increase with quantity create monopolies; benefits that decrease spread things out.
- Scarcity can change the whole genre: limited ammo gives survival horror, unlimited ammo gives a run-and-gun. Finite resources on an RTS map are the match's natural clock.

## 2. Inflation

In a positive-sum economy, gold per player keeps growing and prices follow, and it is **new players** who suffer, not old ones. Track **mean gold per player** by week, not just the total.

Money sinks (L10): consumables from NPCs; repair costs; losing money on death; purely cosmetic status items in limited quantity; a percentage tax on wealth. Reduce sources: monsters drop items that cannot be sold, gold is awarded only the first time a quest is done. Seasonal server wipes only give newcomers one fresh start; they do not treat the root.

Why fixed fees are not enough: income grows with level while the fee stands still. In `assets/economy.json` (illustrative numbers made up for this skill), sinks of 20 gold plus 20% of income only take back about 27-36% of what is created, and an item that costs a new player 8 days of work costs 53 days after half a year. Adding a 3% daily wealth tax brings it to 28 days, and it still has not fully settled. Sinks must **grow with wealth or income**.

## 3. Real money

- Sell **time** or cosmetics, not a competitive advantage. A large collection should give more **choices**, not more power; rarity is not an entry in the cost curve.
- If gifting or trading is allowed, there will be a black market. Three ways: ban it (support work), ignore it (still support work), or open an official market (needs a lawyer). Choose before launch.
- Add usage requirements (wearable only from level 25) so that buying early does not break balance.

## 4. Designing trade

There must be a **reason** to trade: each player holds things that are more useful to someone else than to themselves. Then answer each question: are promises about future turns binding? What cannot be traded? When can players trade (Monopoly allows trading at any time, so property can be parked with someone to dodge a tax)? Must trades be equal? Are gifts allowed (risk of kingmaking)? Is there a tax?

## 5. Auctions

| Type | Favours | Notes |
|---|---|---|
| Open outcry | the buyer | stops just above the **second** highest valuation |
| Fixed price in turn order | the first player | a wrong price is a gift |
| One round | the last player | |
| Sealed | good guessers | has an intransitive element; needs a tie rule |
| Sealed, second price | honesty | bidding exactly what you are willing to pay is optimal |
| Dutch (descending) | the bold | |

If the top two bidders both have to pay, the price can climb past the value of the item, as in the dollar auction. Always decide: where the money goes (to the bank means deflation), and what happens if nobody bids.

An auction is a **very good price-measuring tool during playtests**: let players bid, record the prices, then hard-code them. Keep it in the final version only if the value really changes with the situation (L1, L10).

## 6. Problems of free-for-all multiplayer games

| Problem | Why | Where to cut it |
|---|---|---|
| Turtling | fighting weakens both sides relative to everyone else | reward attacking (RISK: cards, continents), or force attacks |
| Ganging up on the leader | everyone can see who leads and can coordinate | hide scores; score at a few checkpoints; make coordination hard; give the leader a way to defend |
| Sandbagging | being first is more dangerous than being second | treat the root in the row above |
| Kingmaking | a player who is certain to lose decides who wins | keep everyone in with a chance; hide rankings; reduce the ability to give things away |
| Early elimination | sitting and waiting | win on points; end when the first player is eliminated; give eliminated players something to do |

If you remove ganging up on the leader, check again right away: it may be the only negative feedback keeping the game from snowballing.
