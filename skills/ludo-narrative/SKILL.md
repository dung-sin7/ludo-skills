---
name: ludo-narrative
description: >-
  Designs storytelling in games (narrative design): choose a linear or nonlinear story structure, estimate the cost of branching, tell story through mechanics and environment instead of cutscenes, set up emergent narrative, diagnose ludonarrative dissonance, design characters, NPCs, dialogue, flags and affinity, and music that serves the story. Use when the user asks "how should my game tell its story?", "how many endings should I have?", "my choices feel meaningless", "players skip the cutscenes", "the story and the gameplay contradict each other", or mentions branching, environmental storytelling or leitmotifs. Not for: finding ideas and core mechanics (ludo-concept), level layout (ludo-level-design), shake and feedback sound (ludo-game-feel), writing a full critique (ludo-critique), delivering an educational message (ludo-serious-games).
---

# Storytelling in games

First distinction: a **story** is a chain of events, **storytelling** is how it is conveyed. What is unique to games is interaction, so the first question is always *what does the player do to make the story happen?* and not *what is the plot?* (Hitbox). Telling through mechanics does not require dropping the scripted plot. The two layers must say the same thing.

Reply in the user's language.

## Ask before working

At most 3 questions; assume the rest and state the assumptions:
1. Which verb does the player perform most, measured in minutes of play?
2. What feeling or thought should players leave the game with? (One sentence, not a plot summary.)
3. Scale: how many writers, how long is the game, is it replayed?

## Choose a path

| Situation | Step | Read for depth |
|---|---|---|
| Have a story idea, do not know what to tell it with | 1, 2 | `references/story-through-mechanics.md` |
| Branching, multiple endings, NPCs, dialogue | 3 | `references/nonlinear-structure.md` |
| Story and gameplay contradict each other, moral choices feel bland | 5 | `references/dissonance.md` |
| Vague characters, long-winded opening, sagging middle act | 4 | `references/character-and-pacing.md` |
| Need music that tells story, character themes | 6 | `references/music.md` |
| Citations, links, licences | | `references/sources.md` |

## Step 1. Write the two stories side by side

Remove all dialogue and cutscenes; look only at what the player does and what is rewarded. Write:

```
The scripted story says:   The character ___ wants ___ because ___.
The rules' story says:     The player ___ in order to get ___, and loses ___ if ___.
Both are about:            ___   (if you cannot fill this in, go to step 5)
```

Shell and rules drift apart easily: the national parks edition of Monopoly puts peaceful scenery over rules about fighting to buy up property (Story Machines 1, 1:00-2:01).

## Step 2. Choose the channel, cheap and active first

For each piece of plot information, go from the top down and stop at the first channel that can convey it:

1. **Rules and verbs**: the player makes it happen. In Passage, with a partner beside you it is harder to squeeze into the maze than before; the player works out the price alone (Into the Night 7:53).
2. **A goal in space**: something seen and wanted. The bright mountain in Journey replaces the quest-giving speech (Hitbox).
3. **Traces in the scene**, for the player to piece together.
4. **Sound and music.**
5. **Dialogue while the player still has control.**
6. **Cutscene**: only when the five channels above cannot convey it, short, and without taking away an action the player wants to do themselves.

This order is inference by this skill, synthesised from Hitbox, Crawford and Blow. Exception: Schreiber holds that fixed scenes are actually better at revealing a *character's true nature*, because players are always safe and so their choices are not a real test (Schreiber, Concepts L9). If the focus is a character with a strong personality, allow more cutscenes.

Test for a scene: *does what the player wants to do right now match what the story needs them to do?* If it matches, let them do it. If not, fix the motivation first; do not lock the controller.

## Step 3. Choose a structure by budget

| Want | Structure | Price |
|---|---|---|
| Emotional impact measured beat by beat | Linear | The player cannot change the story |
| A few truly different forks | Branching | n independent two-way choices need up to 2^n stories: 2 give 4, 3 give 8, 10 give 1024 |
| Choice, but still writable | Parallel (split then merge) | Easily exposed as linear |
| A wide world, much of it seen in one playthrough | Threaded | Hard to test, sequence errors are easy |
| A short game, replayed many times | Dynamic pieces with many entries and exits | Experimental |

(Schreiber, Concepts L10, using Bateman's classification.) Before proposing branches, **calculate the number of scenes to write and the percentage one player will see**, then give the user that number.

Recommended default for a small team (inference): a parallel spine, a few state variables that remember choices, changing *reactions and lines* and not *scenes*. Pyre does this in its closing song: each character has a verse with several versions of the lyrics, and the game assembles them according to the outcome, giving thousands of combinations from a finite number of recordings (Pyre 9:09-10:09).

## Step 4. Check each scene

- [ ] Connects to the previous scene with "therefore", not "and then".
- [ ] Someone's state changes. If nothing changes, cut it.
- [ ] The main character (ideally the player) causes the development.
- [ ] Leaves at least one thing for the player to infer.
- [ ] The dramatic peak coincides with the challenge peak. A final boss built up enormously who dies in a few seconds is a letdown (Concepts L10).
- [ ] The total of unbelievable things has not exceeded this world's "believability budget" (Concepts L9).

## Step 5. Look for dissonance

Find where these three diverge: **values** (what the rules reward, what the story praises), **agency** (the rules allow choice, does the story?), **role** (when the player is an actor, when they become an audience). The full procedure, the BioShock analysis and the counter-arguments are in `references/dissonance.md`.

Not every mismatch is a fault. Ask: *is the player led to notice the mismatch, and having noticed it, what more do they understand?* If there is an answer, it is a device. If not, fix it.

Fix in order from cheap to expensive: change the framing (dialogue, reasons, who the victim is), change the reward, change what the action causes, change the rules, change the character or plot. **Recommend one way**, say why, and add the cheapest fallback; do not return a whole list of equals.

## Step 6. Music

Decide three things before calling a composer: who or what has its own theme; which game states switch which music layers on and off; whether the music exists inside the story world. The template tables are in `references/music.md`.

## Output template

This template is for building a new story. A diagnostic question needs only: where the two stories diverge, whether it is a fault, one fix, how to check.

```
Target experience (1 sentence):
Scripted story / Rules' story / Common ground:
Structure + reason + number of scenes to write:
Beat table:
| Beat | What the player does | Learns or feels | Channel | Because of the previous scene... | Tension 1-5 |
State variables to remember (name, who changes it, who reads it):
Three dissonance risks and how to fix them:
Playtest questions:
```

A playtest question worth using: "Tell me what just happened." Compare the account with the two sentences from step 1. Does the player describe what *they* did, or what the *character* did in a film? (Inference; for the testing procedure see `ludo-playtest`.)

## Common mistakes when Claude advises

- Writing a world history many pages long right away. Players fill gaps better themselves; write the part that affects action first (Concepts L9).
- Applying the Hero's Journey as a checklist. It is a reference form, not a formula; many games have no hero.
- Proposing many endings without letting players know which choice leads where. When all cause and effect is piled at the end, players cannot connect it (Concepts L10).
- Offering a good or evil choice and then rewarding both almost equally. The sacrifice loses its meaning.
- Calling every awkward spot "ludonarrative dissonance". The term means a contradiction between what the two layers *say*, not a bad story or poor controls.
- Using plot to hide an empty loop. A red door that needs a red key card and a tank that needs a can of petrol are the same task with different fictional scaffolding (Blow, Rice 10:20).

## Where the sources disagree

- **Is gameplay itself a story?** Games & Culture says yes: obstacles breed desire, desire breeds plot; so dissonance is really two stories clashing (Story Machines 1, 26:18). Schreiber and Hocking separate the two layers. When designing, use the separation to find faults and the merger to find ideas.
- **Interacting characters or the experience of space?** Crawford criticises games for being all about things and lacking people, and doubts that space is expressive enough (Dragon 25:40; Into the Night 9:57). Rohrer uses space itself as metaphor, and Crawford acknowledges that this is a direction worth taking (7:53, 45:21).
- **Is linear bad?** Hitbox criticises sandwiching cutscenes between stretches of play, but accepts that Portal is linear and still works because being a test subject justifies the confinement. Schreiber also mentions Aerith's death, which is out of the player's hands and still a classic.

**Citation codes in brackets** (abbreviated names, lesson numbers, minute marks) are there for verification and are explained in `references/sources.md`. Do not copy the codes into your answer; when a source is needed, name the author or the work.
