---
name: ludo-puzzle
description: >-
  Systematic puzzle game design: choose and judge mechanics, find surprising consequences of the rules, build individual puzzles, order them, present them, get unstuck and critique existing puzzles. Use when the user is making a Sokoban, a puzzle platformer, or a line-drawing or tile-filling game like The Witness, Taiji, Braid, Portal or Baba Is You; when they ask "how do I come up with puzzles", "is this level any good", "players keep getting stuck", "should I add hints, undo or multiple solutions"; or mention aha moments, insight, red herrings, misdirection, knowledge gates, sequencing or orthogonal mechanics. Not for: spatial layout and general level pacing (ludo-level-design), general playtest process (ludo-playtest), number balancing (ludo-balance), control feel (ludo-game-feel), educational games (ludo-serious-games).
---

# Puzzle game design

Underlying view: a puzzle is a message about the rules, and the solution is how players answer "I get it" (GMT 5:09). So the quality of a puzzle lies in the **idea** it conveys, not in its difficulty. Making things hard is cheap: just cram in more objects or more steps (Blow, Noclip 22:47).

Scope: games with a rule system that runs throughout. Monkey Island style puzzles, or puzzles inserted to change the pace of an action game, are outside the scope of the sources (VanDevander P1 1:01); the parts on hints, noise and misdirection can still be borrowed.

Reply in the user's language.

## Ask before you start

Ask only for what is missing, 3 questions at most; assume the rest and say so:
1. What are the main verb and the current rules? (If there is a prototype or level files, read them first, then ask.)
2. Which kind: **stateless** (see the whole and deduce, like The Witness) or **stateful** (you must move, push, and can lock yourself out, like Sokoban)? The construction techniques differ.
3. Which stage: looking for an idea, have a prototype, have a pile of loose puzzles, or already playtested and players get stuck?

**Rules still vague** ("swap places with the shadow", but how does the shadow move?): a wrong guess means throwing every level away. If you can ask, ask exactly that question first. If you cannot ask, or the user wants to see something right away, write the assumed rule set as 3-5 bullets at the **top** of the answer and say clearly that the levels are only valid for that rule set.

## Choose a path

| Situation | Do steps | Also read |
|---|---|---|
| No mechanic yet, or doubts about it | 1, 2 | `references/mechanics.md` |
| Have a mechanic, need the first N levels | 2, 3, 4, 5 | `references/building-puzzles.md`; `references/sequencing-and-presentation.md` (for under ten levels, section 4 is enough). Deliver: assumed rules, character maps, the sequence table from step 5, machine-check results |
| Need to invent or fix one puzzle | 2, 3, 4 | `references/building-puzzles.md` |
| Have many puzzles, need to order them into a game | 5 | `references/sequencing-and-presentation.md` |
| Players get stuck, bored or quit midway | 6 | `references/getting-unstuck.md` |
| Need citations, links | | `references/sources.md` |

## Step 1. Judge the mechanic by what falls outside expectations

Make a small prototype, then answer: *what happens that even the designer did not predict?* If you could predict every consequence while thinking up the rule, players can too (P1 7:05). Having to rack your brain for every interesting scrap is a sign that you are digging in the wrong place (P1 8:05).

Conclude with one of three (P1 24:16): **push on** (the idea is intact, the implementation is poor), **branch** (follow a side thing that is more interesting than the main idea), **drop** (put it away). Do not drop an idea just because the first implementation is bad: Taiji's interface took more than 3 years to settle while its puzzles stayed almost the same (P1 26:19-32:20).

When depth is lacking, add things in exactly this order, because every new rule is a memory cost: subrules, variants, meta mechanics, and only then new mechanics, which must be orthogonal. Definitions and tests are in `references/mechanics.md`.

## Step 2. Hunt for consequences first, build puzzles later

Do not start from "I want a hard puzzle about X". Keep a **consequence log**: list the objects and rules, let each pair touch (including each with itself), and write down what happens. Mark each line:
- **Worth a puzzle**: follows naturally from the rules, is surprising, and is not common to the whole genre. "Pushing boxes in a cramped room is hard" is true of every Sokoban, so it is a trivial truth (Q2 20:19).
- **Trivial**: obvious, or set arbitrarily by the designer (the rabbit's turn-left-then-right rule in Paquerette, P2 19:16).
- **Off topic**: unrelated to the game's main idea.

The matrix is only for spotting holes; it is not a list that must be filled. Fill only the cells whose absence would make players feel the game missed something (P2 6:07). Cosmic Express is an example of filling in every combination until it becomes dull (P2 6:07-7:07).

## Step 3. Write the puzzle sheet before drawing

```
Name / code:
Idea (one sentence, in the form "because of rules A and B, C"):
Type: introduction | insight | practice | test | knowledge gate | reminder | joke
Players already know (N):            The only new thing (+1):
The obvious but wrong move, and why it is wrong (if any):
Point of insight: what do players work out themselves BEFORE they can do it?
Known noise / how to remove it:
Other solutions allowed:           Shortcuts to block:
Step-by-step solution (checked):
```

The sheet is a draft for checking yourself. When you deliver one puzzle, include the whole sheet; when you deliver several, condense it to a table and keep the Idea column and the solution.

Hard rule: if you cannot write the "Idea" line, there is no puzzle yet. An insight puzzle carries only one new idea and **cannot be solved without that idea**. Stay within N or N+1; N+2 is only for knowledge gates (P2 16:13).

## Step 4. Build, then filter

- Stateless: use **forwards design**. Place elements in the order players will notice them, with each element forcing one deduction, then make that move and look ahead again.
- Stateful: build around the key situation, then use **confirmers and rejectors** to narrow the directions worth trying. Forwards design still helps but is limited by the moves currently available (P2 58:38).

Detailed methods, two examples, and how to use misdirection are in `references/building-puzzles.md`.

**Mandatory self-check for puzzles invented by Claude** (the skill's inference, not in the sources): language models easily make up levels that look plausible but cannot be solved. For discrete rules, write a small solver (breadth-first search over states) to answer: is it solvable, what is the shortest solution, is there a solution that does not go through the main idea? If you cannot run one, play it move by move on a character grid and write "not machine-checked".

A solver is included (needs Node.js, nothing else to install; paths are relative to the skill folder):

```
node scripts/solve.mjs assets/shadow-swap.mjs     # example with 8 levels that tests for shortcuts
node scripts/solve.mjs assets/ice-sokoban.mjs     # Sokoban with one added rule, also tested
node scripts/solve.mjs assets/sokoban.mjs --show  # prints the board after every move
node <this skill's folder>/scripts/solve.mjs my-rules.mjs   # your own file, run from the project
```

Copy the closest sample file into the project and rewrite `moves`, `isWin` and the grids. The script reports the shortest solution, the earliest mistake that makes the level unwinnable (if it comes early, or is the first thing players will try, add undo or change the level), and **shortcuts**: it bans each rule in the `rules` list and solves again; if the level is still solvable with the rule that holds the main idea banned, the level has a way around it. When declaring rules to ban, group things that are equivalent: with a swap verb, "walls block the player" and "walls block the shadow" can stand in for each other, and if you separate them each one will look avoidable. If you suspect the script is wrong, run `node scripts/self-test.mjs`.

Quick filter; fix whichever item fails:
1. Ask someone who has just solved it "what is this level about?" Does the answer match the "Idea" line?
2. Can it be solved with the first move or by following the only path? If so, it is too easy to teach anything (Heroes of Sokoban level 3, P2 42:34). Exceptions: an introduction level only needs to show what the verb does; a level that opens a new rule may also be short, but check whether players get through by mashing.
3. Is any part hard without belonging to the main idea? Widen the space, pre-place objects, remove hidden asymmetry.
4. Do all remaining solutions go through the main idea? A solution that goes around it is a fault, even when it looks legitimate (P2 65:42).
5. Is any new possibility revealed that the solution does not use? If so, block it; it is a red herring.
6. Once the idea is understood, is it easy to carry out? If it is still laborious, you are grading execution.

## Step 5. Order and present

What depends is linear, what is independent runs in parallel (P3 9:08). Group puzzles into sequences, subsections and areas; each sequence is a paragraph. For each puzzle, also write "what players carry in their heads when they get here", because the same puzzle can fail or shine depending on whether it is placed early or late (P3 61:33).

Do not design backwards from one grand finale: make many puzzles around one idea, find something strange, then revise the earlier puzzles to clear the way for it (P3 72:37-74:39).

Suggested output:

```
Area / theme:
| # | Idea | Role | Reused motif | What players assume | What is true | Required? |
Curve: easy, easy, medium, HARD, easy, ... 
(Opening run: a few levels with one idea each, drop the difficulty every time a new rule opens, the last level combines the ideas taught.)
Gates into/out of the area:            Signs that distinguish the area (colour, music, shapes):
```

## Step 6. Get unstuck

Tell apart **stuck in the right place** (wrestling with the main idea) and **stuck in the wrong place** (misreading the picture, forgetting a rule, a red herring, controls). Only being stuck in the wrong place is a fault. Fix it with the lightest change possible, then test with a new person. The diagnosis table is in `references/getting-unstuck.md`.

## Critique template

When given a puzzle or a level description, answer in this order: (1) what this puzzle says to players, in one sentence; (2) whether it says what the maker intends; (3) the single worst piece of noise and a concrete fix that can be redrawn; (4) suspected shortcuts or red herrings; (5) where to place it in the sequence; (6) the question to watch for in a playtest. Give one best fix, not a list of ten suggestions.

## Common mistakes when Claude advises

- Raising difficulty by adding objects or steps. Instead: find a deeper consequence of the existing rules.
- Proposing a new mechanic before the subrules have been explored.
- Treating a single solution as the gold standard, or the reverse, treating multiple solutions as always good. Both are worship of form (P2 49:35, 65:42).
- Shrinking a level to make it "neat" so that manoeuvring drowns out the main idea (Polarization, P2 38:31-41:34).
- Patching with on-screen instructions when the root cause is a multi-mode interface (Q1 22:17).
- Advising complete openness. New players do not yet know what is in the game, so the first choice means nothing to them (P3 14:09).
- Hiding the good part as a "surprise for later". Bring the unique part out early (P1 62:39-65:40).

## Where the sources disagree

- **Ideas that take work for every puzzle**: VanDevander advises avoiding them and names Storyteller and The Witness as exceptions that took about a decade (P1 8:05). Blow agrees for beginners, but thinks the laborious territory is exactly where few people go (Q1 7:07-9:08). Decide by the team's experience and money.
- **Complete or fun**: Blow keeps even things that are not fun if removing them leaves a gap (GMT 5:09). VanDevander keeps exactly one dose of "a taste of hell" (P2 80:57).
- **Ordering difficulty**: Blow finds that different things are hard for different people, so ordering is only possible statistically (Noclip 33:04), and that if you cut everything someone finds hard, only a withered core remains (34:05). VanDevander still asks for a clear easy-to-hard order. Reconciliation: order by knowledge dependency, and give a way out when stuck.
- **Undo**: nearly mandatory in puzzles where it is easy to lock yourself out (P3 39:21), but drop it if it erases the interesting challenge itself (Q3 59:08).

**Citation codes in brackets** (short names, lesson numbers, timestamps) are there for verification and are explained in `references/sources.md`. Do not copy the codes into your answer; when you need to cite, name the author or the work.
