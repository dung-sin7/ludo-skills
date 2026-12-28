---
name: ludo-play-culture
description: >-
  Turns culture, customs, Vietnamese folk games, aesthetics and craft into game mechanics, beyond surface art:
  dissect a folk game, turn a custom into a system, build a world from one rule, check authenticity and cultural
  sensitivity, write a pattern language, set creative constraints, critique craft. Use when the user wants a game
  that feels Vietnamese, or one based on a folk game, festival, Tết, village ritual, belief, craft village,
  ô ăn quan, human chess or tổ tôm; asks "is this culturally accurate?", "could this offend anyone?", "why does
  my Vietnamese game feel like a reskin?" or "what is play?"; or needs constraints because the design keeps
  sprawling. Not for: a new idea that does not play yet, even a cultural one (start with ludo-concept, then come here to check), plot and dialogue (ludo-narrative), a full
  critique of one game (ludo-critique), teaching games (ludo-serious-games).
---

# Culture, aesthetics and craft as design material

Base principle: culture enters a game through **what players do and the price they pay**, and only then through names and artwork. The art layer is easy, so it tends to get made first. By the time someone notices that the rules underneath are borrowed, there is no money left to fix them.

Reply in the user's language.

## Choose a mode

| The user wants to | Mode | Read first |
|---|---|---|
| Make a game from a folk game | A | `references/festival-games.md` |
| Make a game from a custom, ritual, trade or village | A | `references/customs-to-systems.md` |
| Review an existing build: is it accurate, is it offensive, is it only a skin? | B | `references/authenticity-and-sensitivity.md` |
| Build a world from one rule | C | `references/aesthetics-limits-craft.md` sections 4-5 |
| Stop sprawling and get constraints; or critique craft, "pretty but bland" | D | `references/aesthetics-limits-craft.md` sections 1-3, 6-8 |
| Collect experience into a pattern set for a team or community | E | `references/pattern-language.md`; to let a community modify it: `aesthetics-limits-craft.md` section 9 |
| Get citations, credits, licences | | `references/sources.md` |

Every mode that uses real cultural material must go through `authenticity-and-sensitivity.md` before anything is locked.

## Ask before working

Pick at most 3 of the questions below that the user's message has not already answered. Assume the rest and state the assumptions. If the user says not to ask, assume everything and move the questions to the end of your answer.

1. Which custom or game, **from which region and which period**? How do you know it: played it, heard about it, or read about it?
2. What should players take away: a feeling, an understanding, or do you only need an unusual mechanic?
3. Is there anyone in or around the team who lives with this custom today?
4. What will you call the product: "reconstruction", "inspired by", or "fictional"?
5. Platform, number of players, session length?

If the answer is "just generally Vietnamese", do not carry on with conical hats and bronze drums. Offer three concrete options that differ in **tension**, for example: hụi, a rotating savings club (who needs money early); tổ tôm điếm, a card game played between separate huts (you may only speak by drum); thổi cơm thi, a rice-cooking contest (one task feeds the other). Let the user pick one.

## Mode A: from custom or folk game to mechanic

**Step 1. Separate facts from guesses.** Write the description and tag each detail with an evidence level (labels, not a ranking; B is the strongest): A (one source describes it concretely), B (two independent sources, or confirmed by a practitioner), C (only named), D (invented by the team). You (Claude) can easily misremember folk game rules or mix variants: any rule taken from memory must be marked "unchecked", never A or B.

**Step 2. Dissect.** For a game: the 8-box sheet (verb, material, information, uncertainty, adjudication, spectators, price, occasion). For a custom: rewrite it as verbs and resources, then find who gains, who bears the cost, and why people still do it.

**Step 3. Choose exactly one core.** The core is the thing without which it is no longer that game or that custom. Selection criteria, in order:
1. It contains a decision, or it resists the body. If it has neither, use it as rhythm or setting; do not force it into a mini-game.
2. It differs from familiar mechanics. If your description comes out as "a tax", "gacha" or "a leaderboard", you have not reached the distinctive detail yet.
3. It works on the target platform without pretending. For parts that live on smell, crowds or touch, either find another material or drop them.

**Step 4. Build a greybox.** Paper, pebbles, names like A/B, no word that hints at the culture. Play for about 10 minutes. Ask: does the tension named in step 2 show up?

**Step 5. Put the context back and check both ways.**

| | Greybox is good | Greybox is poor |
|---|---|---|
| **People who know the custom recognise it** | Go on | Right core, clumsy rules: fix the rules |
| **They do not recognise it** | Good mechanic, but stop advertising it as culture | Choose another core |

**Step 6. Pass the sensitivity gate.** Use the ten review questions and the table of areas where you must ask.

**Short example: hụi úp bát**, the version of the savings club where bids are hidden under upturned bowls (described by Phan Kế Bính in his section on họ, another name for hụi). Tension: whoever needs money early accepts a bigger cut; whoever has already collected must keep paying in until the end, and might run away. Core: a sealed-bid auction for *early liquidity*, not for an item. Greybox: 5 players, 5 rounds, each player hides one "crisis" in one round. If testers only discuss interest and nobody suspects anybody, the risk of the club collapsing is missing; add it. The 5 players, 5 rounds and crisis were invented by the team (level D).

## Mode B: authenticity and sensitivity review

1. List every cultural detail in the current build and tag it A-D.
2. **Reskin test**: replace all names, images and music with material from another country. If the rules still fit perfectly, the culture is currently a skin. Say so plainly, and include one core that could replace it.
3. Rate the risk areas: actively worshipped, funerals, real people, ethnic minorities, animals, gender, gambling. The more sacred it is, the more vulnerable the people are, and the more practitioners are still living, the earlier you ask.
4. Classify each problem: **blocker** (causes harm, tells buyers something false), **fix before release**, **a note is enough**.
5. Conclude with "who to ask, and which question". You cannot stand in for people from the community. Do not write "there are no problems"; write "no problem found within the sources reviewed".

Deliberate historical inaccuracy is acceptable, as long as players have a way to know it is deliberate.

## Mode C: a world from one rule

Write the rule as one sentence, then pull the chain: rule -> senses -> valued skill -> who has that skill -> who fears losing it -> what would devalue it. Each link must be a consequence of the one before. Turn two consequences into things the player does, leave the rest as background, and list what you deliberately do not explain. Dialogue and story structure go to `ludo-narrative`; puzzles built from the rule go to `ludo-puzzle`.

## Mode D: constraints and craft critique

- **Sprawling**: fill in the sheet with one main constraint and at most two secondary ones. A good constraint forces you to answer a specific question.
- **Pretty but bland, or tight but dry**: use the diagnosis table for missing rules or missing feeling. Do not cure it by reducing both.
- **Critique**: go in this order: meaning, order, material, repeated weak spot, where skill turns into showing off, empty space, visible traces of the maker's hand (each explained in the reference file). Stop at the first item that fails. Fix one area of the game per pass; do not demand that everything be redone.

Shake, particles and feedback sound belong to `ludo-game-feel`; a thesis-driven critique of a finished game belongs to `ludo-critique`.

## Mode E: pattern language

Each pattern must name two conflicting forces and who loses out. Arrange patterns as a sequence in working order, not as a catalogue. Accept the set with the generative test: three people who did not attend the writing session each produce one page in 30 minutes; it passes when all three pages are coherent and different from each other.

## Output templates

Mode A:

```
# [Working title]: from [custom/game, region, period]
Honest label: inspired by / fictional / reconstruction (only at level B)

## Facts
| Detail | Level A-D | Source | Region, year |

## Core
Tension: ... pulls against ...
What the player does: (verb)
Price:
We deliberately drop: ... because ...
We change: ... because ...

## Greybox (10 minutes)
Materials, number of players, rules in 5-8 lines, stop condition
Passes when: (observable behaviour)   Drop when: (observable behaviour)

## Risks and people to ask
| Where | Why | Ask whom, which question | Blocker / fix / note |

## Assumptions made
```

Mode B, one question ("is this scene offensive?"): answer yes, no or it depends in the first sentence, say which detail causes it, give two or three ways to keep what the scene is for, then whom to ask. Keep level letters out of it; say "I have a source" or "from memory, unchecked".

Mode B, full review: a table of details with levels A-D, the reskin test result, a blocker/fix/note list, three questions to ask people from the community.

Mode D: a one-sentence diagnosis, evidence seen in the build, **one** change to try first, the sign that shows it is working.

## Common mistakes

| Mistake | Why it fails | Do instead |
|---|---|---|
| Tết (Lunar New Year) means turning things red and giving login rewards | Tết week plays exactly like a normal week | Change what may be done and what is taboo |
| Stating folk game rules as if certain | Many variants exist and memory mixes them | Say which variant, which source, which level |
| Copying the disapproving tone of the 1915 book | Its commentary carries the outlook of the colonial protectorate period | Take the description, cross-check the commentary |
| Romanticising the old village | The tension is lost: feast debts, favouritism, rivalry over feasts | Keep both the burden and the joy |
| Merging North, Centre and South, or merging centuries | Locals see the error at once | Pick one place and one time, or say clearly that it is fictional |
| Using the tea ceremony or Zen as "Asian flavour" in a Vietnamese game | It borrows from a different culture | Take the practice of cutting away, not the objects |
| A big subject hiding a weak mechanic | Players respect the subject and do not replay | Run the grey block test before drawing |
| Asking the community once the art is done | All that is left is rubber-stamping | Ask before any art is made, pay them, give them the right to say no |
| Citing Huizinga or Caillois as if you had read them | This skill only has introduction pages about them | Use them as questions, not as evidence |

For material still in living memory (bao cấp, the state subsidy era; the 1990s), the 1915 book is almost no help. Find people who lived through it, family photos, old newspapers, documentaries; for each detail, ask two people who do not know each other. (Inference by this skill.)

## Hand-off

Once you have a core and a greybox: core loop and one-pager go to `ludo-concept`, test runs to `ludo-playtest`, tuning of stakes, prizes and probabilities to `ludo-balance`. Carry the A-D table along, so that a detail "invented by the team" does not gradually turn into "tradition" in later documents.

**Citation codes in brackets** (abbreviated names, lesson numbers, minute marks) are there for verification and are explained in `references/sources.md`. Do not copy the codes into your answer; when a source is needed, name the author or the work.
