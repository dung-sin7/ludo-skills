# UI that is easy to learn and easy to use

Main source: Ian Schreiber, *Game Design Concepts*, Level 17 (2009), CC BY 3.0, translated by Ludo School. Written for both board games and video games.

## Two different measures

- **Easy to learn**: the first time, do I know what I am allowed to do?
- **Easy to use**: once I know, can I do it fast and with few mistakes?

The two often pull against each other. Icons and keywords are fast for people who know them and silent for newcomers. How to reconcile them: provide both layers, the way Magic prints a keyword with an explanation in brackets, or software has both menus and shortcuts.

## Reading symptoms in a playtest

| You see | Conclusion | Fix |
|---|---|---|
| Every group makes the same mistake in the same place the first time | hard to learn | change the image, label or position; teach at the right moment |
| They are reminded, correct it, then forget again next turn, and apologise | hard to use, which is worse | change the interface or the rule so that the mistake cannot be made |
| A lot of bookkeeping and upkeep before they get to make a decision | chores | automate or remove |

A player apologising is a sign of your mistake, not theirs.

## Match the model in the player's head

There is what the game actually does and what the player thinks it does. When they differ, you can almost never fix the person. The story of the pilots who fired their ejector seats by accident: they had trained on an aircraft where the throttle and the eject control were in swapped positions, and retraining could not remove the habit.

Two ways out:
1. Change the interface to **match** the habit.
2. Change it to be **completely different**, so the old habit is not triggered. The worst option is almost the same.

Finding that model: ask a few people who often play this genre "if you press this, what do you guess will happen?" before letting them play. A few people are enough to see a consensus.

## Procedure

1. List everything the player has to do.
2. Estimate the frequency of each task.
3. The number of actions and the complexity may only be high for rare tasks. A task done every turn must take almost no effort.
4. For each task: is doing it right easier yet? Is doing it wrong harder yet?
5. Every action has immediate feedback: if right, you see it; if wrong, you see it and understand why.
6. Playtest, repeat.

Table template: *task | times per turn | current number of actions | how it goes wrong | feedback | change*.

## Specific tips

- Use shape to prevent mistakes: small square score tokens for small square spaces, star-shaped goods tokens for star-shaped spaces.
- Print the rule where it is used: a summary next to the price track, stats on the piece itself.
- Give everyone a reference card.
- Follow genre conventions: a red heart is health, a blue drop is mana. Breaking a convention needs a worthwhile reason.
- Visual metaphor: person-shaped pieces for people.
- One colour, one meaning. Typical mistake: a green player and a green resource that have nothing to do with each other.
- Do not promise "it will be explained in the manual"; assume nobody has it or nobody reads it.

## A note on colour

Schreiber says the eye catches red and green most easily. But that is also the pair most easily broken by the common types of colorblindness. Using red or green to draw attention is fine; using **red versus green** to distinguish two states needs a shape or brightness difference alongside. See `visual-accessibility.md`.

## When the game has perfect information

Into the Breach needed years of focus on communication because its subject is abstract; with FTL, everyone understands "the engine is on fire, send someone to put it out" (Noclip 7:00-8:00). The lesson: a familiar subject teaches the rules for you. The stranger the subject, the bigger the UI budget. The interface of this kind of game must show the consequences before a move is confirmed.
