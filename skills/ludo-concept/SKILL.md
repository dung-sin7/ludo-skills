---
name: ludo-concept
description: >-
  Turns a rough game idea into a concept that can be built: target feeling (MDA, aesthetics), core loop,
  formal elements, meaningful decisions, player audience, prototype scope, and a one-page document
  (one-pager, game concept, pitch). Includes an interview mode that asks one question at a time.
  Use when the user says "I have a game idea", "help me brainstorm a game", "how would this game actually play",
  "write a concept/GDD/one-pager", "what's my core loop", "who is this game for", "it's like X but...", or when an
  idea so far has only a setting, a craft or culture, a story or a feature list.
  Not for: running playtests (ludo-playtest), writing story and dialogue (ludo-narrative), tuning numbers
  (ludo-balance), building levels (ludo-level-design), taking apart a released game (ludo-critique), or
  educational games (ludo-serious-games).
---

# From rough idea to concept

The output is a testable hypothesis, not yet a promise about a product. A designer only touches the rules directly; behaviour and emotion emerge from the rules (Hunicke et al., MDA). So a good concept states the chain **rules → behaviour → feeling** and points to the least certain link.

Reply in the user's language.

## Choose a mode

| Situation | Do this |
|---|---|
| The idea is under about 3 sentences, or the user wants to be asked | Interview: read `references/interview.md` and ask **exactly one question per turn** |
| There is already a long description | Draft all 7 steps, mark what you guessed, ask at most one question about the biggest gap |
| "Just write it, don't ask" | Decide yourself, fill in an Assumptions section, deliver the one-pager |
| "Give me a few ideas" | Offer 3 directions that differ in **verb or goal**, not only in setting; 3 lines each |
| A concept exists but feels bland | Jump to Step 4 and Step 5; diagnose before adding features |
| Sandbox, toy, game with no win or loss | Read `references/toy-to-game.md` section 2; in Step 5, fill the Goal field with "set by the player" and say which materials suggest goals |

If the user wants a game with artistic aims or heavy emotion, do not force it to be "fun". Fun is one route to a meaningful experience, not the only one (Schreiber, Concepts L6, L8).

If the idea is tied to a real culture, period or trade: keep this skill as the main one, then go through `ludo-play-culture` (mode B) to check details before finalising.

## Process

### Step 1. Find the entry point and what is missing
Did the idea start from a feeling, a story, a mechanic, an existing game, a technology or a market? Each entry point usually lacks something different: see the table in section 5 of `references/formal-elements.md`. Ask about what is missing. Do not ask again about what the user has already made clear.

If the user describes it as "X meets Y": ask **what** they are taking from X. This kind of description only means something when both people have played X (Concepts L1).

### Step 2. Fix the target feeling
"Fun", "addictive" and "good gameplay" are banned as goals. Choose 1 primary feeling and at most 2 secondary ones from MDA's 8 categories, then write a sentence with a situation in it:

> When [something happens], the player feels [feeling], because they have just [done something themselves].

Add **one feeling you are not pursuing**, so there is a reason to turn features down later. The table feeling → dynamics → mechanics is in `references/feelings-and-players.md`.

### Step 3. Draw the core loop
Write the 30-second loop in verbs, then examine it as a skill atom (Cook): **action → simulation changes → feedback → player understands more**. Then connect it to the 5-10 minute loop and the long loop.

The 30-second and 5-10 minute marks are this skill's convention; change them to suit the genre.

It passes when:
- you can name the verb the player repeats most;
- the loop's output changes the situation in the next loop, instead of only adding points;
- the skill just learned is used straight away in the next link. With no use for it, players drop that skill, and the skills around it collapse too.

How to draw the chain, Downwell's "one item, two jobs" test, and how to retain players decently: `references/core-loop.md`.

### Step 4. Check the decisions
Take the 3 choices the player meets most often. For each one, write: what they choose between, what they know beforehand, what they lose, and when they see the consequence. Then classify:

| Type | Sign | Treatment |
|---|---|---|
| Meaningless | every choice gives the same result | remove it |
| Obvious | there is always one answer | automate it, or add a cost or time pressure |
| Blind | there is no information | give clues, or leave it to chance |
| Sound | the value of each option shifts with the situation | keep it |

(Schreiber, Concepts L7.) If more than half are broken, go back to Step 3; adding content will not save it. The one-half threshold is this skill's own. Types of trade-off, exceptions and fixes: `references/decisions.md`.

### Step 5. Lock the formal elements
Fill in the 9-field table in `references/formal-elements.md`. An empty field is an open question; write it down as one. If the concept resembles an existing game, change exactly one field and rewrite the core loop. Do this 3 times and pick the version that delivers the target feeling most clearly.

### Step 6. State who it is for
Avoid "casual" and "hardcore": these labels help marketing more than design (Concepts L8). Write down:
- which skills they already have (moving in 3D with two sticks is a skill, not a given);
- which feeling they are looking for;
- who **will not** like it, and why that is acceptable.

If the audience changes, rework the whole chain. MDA uses a game of hide and seek with a baby: for children aged 3-7 it is about expression and discovery; for ages 7-12 it needs a time limit and more babies; for an older group it becomes a stealth game.

### Step 7. Cut, and choose what to test first
1. List the features and strike them out until striking one more would make the game unplayable.
2. Find the riskiest assumption: the newest thing the whole game depends on.
3. Propose the cheapest prototype that answers exactly one question. Prefer paper; go digital when the question is about reflexes or control feel.
4. Write down in advance which sign would make us **drop** this direction.
5. If there is a deadline, convert it into a **number of content pieces**: count them (scenes, characters, levels), build one to shippable quality, time it, multiply. Set the "stop if it isn't fun yet" milestone at about one third of the time, leave at least the last quarter for testing and fixing, and note in advance what gets cut first. (These ratios are general experience added by the skill author, not taken from a source.)

How to run the test session belongs to `ludo-playtest`.

## Output

Full template and a filled-in example: `references/one-pager.md`. Read it when you are about to write the document. Minimum frame:

```
WORKING TITLE · platform · player count · session length
One sentence: You are [who], [core verb] to [goal], but [obstacle].
Feeling: primary / secondary / not pursued
Core loop: action → world changes → feedback → new situation
3 decisions: choose A or B | what is known | what is lost
Target moment: When ..., the player feels ..., because they have just ... themselves
Formal elements worth mentioning (all 9 fields are in references; list only the unusual ones)
For / not for
Differs from the closest game in: [one formal element, not the setting]
Not doing: [3 things]
Biggest risk: [assumption] → test with [prototype], drop if [sign]
Assumptions Claude made: ...
```

## Self-check before delivery

- [ ] With all proper names and setting removed, the one-line sentence still describes a game.
- [ ] Every remaining feature points back to a feeling from Step 2.
- [ ] The player can form a plan and, when it fails, understands why (Church: intention, perceivable consequence).
- [ ] At least one thing is explicitly rejected.
- [ ] You asked this, or left it as the closing question of the document if the user said not to ask: if you had not made this game, would you play it in your free time?
- [ ] No invented market data, revenue or game titles. If unsure, write "needs checking".
- [ ] What the user said can be told apart from what Claude added.

## Common mistakes

- **Praise and pile on.** The user offers an idea and Claude adds ten features. Ask about the verb, and cut.
- **Adding systems to cure a bland core.** Crafting, skill trees and daily quests only hide the fault.
- **Story dressed up as gameplay.** "You uncover the village's secret" does not yet say what the player does.
- **Fun for the designer.** A complex simulation the player can neither see nor affect.
- **Invisible consequences.** Resting at an inn and getting ambushed because of a hidden rule: to the player that is just bad luck (Church).
- **Chocolate-covered broccoli.** The learning or message is separate from the play and the game is used as a reward. Switch to `ludo-serious-games`.
- **Nostalgia copied wholesale.** See the section on nostalgic games in `references/core-loop.md`.

## Companion files

| File | Read when |
|---|---|
| `references/interview.md` | Running the one-question-at-a-time interview |
| `references/feelings-and-players.md` | Choosing a feeling, defining the player; chill games. For a single-player game, skip the Bartle part |
| `references/core-loop.md` | Drawing or fixing the core loop; discussing retention, nostalgia, characters |
| `references/decisions.md` | Choices in the game are bland or confusing |
| `references/formal-elements.md` | Locking rules, looking for variants, stuck for ideas, feedback loops |
| `references/toy-to-game.md` | There is a toy that is not yet a game; sandbox. Read section 3 (CD Projekt) only when discussing team size |
| `references/one-pager.md` | Writing the document |
| `references/sources.md` | You need to cite a source or check a licence |

**Citation codes in brackets** (short names, lesson numbers, minute marks) are for verification and are explained in `references/sources.md`. Do not copy the codes into your answers; when a source is needed, name the author or the work.
