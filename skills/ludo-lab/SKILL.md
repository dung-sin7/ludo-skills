---
name: ludo-lab
description: >-
  Entry point to the Ludo skill set and lookup for the open library Ludo Lab (lab.ludo.school): finds books,
  articles, videos and reference games for the problem at hand, plans a reading path, checks which materials
  may be shared or translated, and picks the right ludo-* skill for the job. Use when the user asks "what
  should I read, watch or play to learn X", mentions Ludo Lab or Ludo School, wants reference games for a
  design idea, is preparing a syllabus or a reading group, or makes a general request for help with a game
  that does not yet point to one area. If the area is already clear (number balancing, levels, puzzles,
  combat, storytelling...), use that area's skill directly.
---

# Ludo Lab: routing and lookup

Reply in the user's language.

## 1. Choose a skill by task

| The user needs | Skill |
|---|---|
| To turn an idea into a concept, core loop, one-pager | ludo-concept |
| To prototype, plan a playtest and read its results | ludo-playtest |
| Numbers, costs, probability, progression, economy | ludo-balance |
| Levels, layout, blockout, wayfinding, lighting | ludo-level-design |
| Puzzles | ludo-puzzle |
| Control feel, juice, HUD, accessibility | ludo-game-feel |
| Attacks, enemies, bosses, health, difficulty | ludo-combat |
| Story, storytelling through mechanics and environment | ludo-narrative |
| Educational games, serious games, gamification | ludo-serious-games |
| Gameplay code architecture, performance, tools | ludo-programming |
| Game analysis, criticism, research | ludo-critique |
| Vietnamese culture, folk games, aesthetics, craft | ludo-play-culture |

If a request touches several areas, start with the one blocking progress. For example, "my game is boring" does not yet point to an area: ask where players stop and what they are doing at that point, then choose. Most complaints of "boring" need `ludo-playtest` to find the fault before changing numbers or adding content.

## 2. Looking up materials

1. Ask for or infer three things: the problem at hand, the time available, whether they read English.
2. Open `references/by-problem.md` to search by symptom. For sample games, open `references/reference-games.md`.
3. To look up a title, author, year or licence grade, grep `references/catalog.md`.
4. Give at most three items, in the order they should be opened. With a long list, people open nothing.

Answer template for each item:

> **Title** (author, year), type, length if known. Link.
> Look at it to answer the question: ...
> Try straight afterwards: one thing that can be done on the user's game in under an hour.

The catalogue is a snapshot from 2026-12-24. If the user asks about new items or current licences, open the live page.

## 3. Licences

| Grade | Sharing the file | Translating, adapting |
|---|---|---|
| A | Allowed | Allowed for the original; a translation may still carry its own rights |
| B1 | Allowed, under the CC conditions | Allowed, unless the item page notes an exception |
| B2 | Allowed, unmodified | Not allowed; ask permission |
| C | Not allowed; send the link only | Not allowed; ask permission |
| D | No readable copy available | Not allowed |
| E | Send the link; personal reading | Ask the author |

NC means it may not be used to make money; SA means derivatives keep the same licence. For a paid course or a product for sale, open the item page and read the actual licence text: this table is only for orientation.

## Common mistakes

- Describing the contents of a grade D book as if you had read it. This skill set only has their introduction pages; say so.
- Suggesting materials when the user needs the game fixed now. Help fix it first, offer one source afterwards.
- Treating the Selected games shelf as a ranking. It is a list of games worth learning from.

Sources and how the three lookup tables were built: `references/sources.md`.

**Citation codes in brackets** (short names, lesson numbers, minute marks) are for verification and are explained in `references/sources.md`. Do not copy the codes into your answers; when a source is needed, name the author or the work.
