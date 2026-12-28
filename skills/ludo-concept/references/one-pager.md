# One-pager template and example

Read when: about to write the concept document. One page is for deciding whether to test. Write a longer version only after a prototype shows the core works; at that point, gather the rules, design notes and test results into a text that someone who has never seen the project can understand (Concepts L4).

The template below was written for this skill, combining frameworks from the source set.

## Template

```markdown
# [Working title]
Platform · player count · length of one session · team size

**One sentence.** You are [who], [verb] to [goal], but [obstacle].

**Feeling.** Primary: ... Secondary: ... Not pursued: ...
Target moment: When ..., the player feels ..., because they have just ... themselves

**Core loop.** action → change → feedback → new situation
Medium loop: ... Long loop: ...

**Three decisions**
| Choose between | What is known beforehand | What is lost | When the answer changes |

**Formal elements.** Players / Goal / Opposition / Resources / Information / Sequence / Ending

**For.** Already know: ... Looking for: ... Not for: ...

**Differs from the closest game in.** [one element]

**Not doing.** 1. 2. 3.

**Test first.** Riskiest assumption / Prototype / Sign to continue / Sign to drop

**Assumptions and open questions.** Keep [what the user said] and [what Claude guessed] separate
```

## Filled-in example (fictional, invented for this skill)

Original idea: "a chill boat fishing game set in the Mekong Delta".

> **The Tide**. PC and mobile · 1 player · 8-minute sessions · 1 developer
>
> **One sentence.** You are a sampan rower, casting and hauling nets to catch enough fish for the morning market, but the ebb tide will close off your way home.
>
> **Feeling.** Primary: the light tension of risking one more haul (challenge). Secondary: discovering the side creeks. Not pursued: self-expression, so there is no sampan decoration.
>
> **Core loop.** Haul the net → the sampan gets heavier and slower → the water level on the post drops another mark → a shortcut creek has just run dry, so the way home must be replanned.
>
> **Three decisions**
>
> | Choose between | Known beforehand | What is lost | Answer changes when |
> |---|---|---|---|
> | Haul again or go home | water mark, weight | time | far from or near the dock |
> | Shortcut creek or main river | depth last time | running aground, or time | the water is still high or already low |
> | Keep a heavy fish or release it | market price | money or speed | the sampan is nearly full |
>
> **Not for** people looking for a relaxing game without pressure. This departs from the original word "chill", so **ask the user again**.
>
> **Not doing.** Sampan upgrades, story, multiple net types.
>
> **Test first.** Assumption: seeing the water recede is enough to make people hesitate. Prototype: squared paper, drop one mark per turn, fish cards with weights. Drop it if playtesters always go home at the same moment, because the decision is then obvious.

**Do not copy this approach when the user really does want chill.** A version that keeps to their intent: the rise and fall of the water only changes *which creeks can be entered* today and never closes the way home; the decision is whose house to visit with this catch; give away the spare fish and you hear another story. See the chill section in `feelings-and-players.md`.

The example deliberately exposes a contradiction with the user's words. When a concept drifts from the original idea, say so instead of quietly changing it.

## Checking the one-line sentence

| Sentence | Problem |
|---|---|
| "A vast cultivation fantasy world with massive systems" | no verb, no obstacle |
| "Roguelike meets farming" | only genre names |
| "You are a lamp keeper, splitting scarce oil between three lamps to guide ships in, but every lighting also calls up what lies beneath the water" | has role, activity, goal and price |
