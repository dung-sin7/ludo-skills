---
name: ludo-critique
description: >-
  Analyse and critique an existing game: take its systems apart through mechanics,
  dynamics and emotion; read its space and architecture; read trailers, streams,
  communities and mods; place it in history. The result is a piece with a thesis,
  evidence and concrete proposals for change. Use when the user wants to analyse,
  break down, critique or compare games, work out what a reference game does well,
  write an essay, thesis or video essay about a game, or give notes on someone
  else's build ("why is this game so addictive", "do a teardown of Hades", "compare
  these two games", "MDA analysis", "close reading", "game studies paper"). Not for
  making a new game from scratch (ludo-concept), testing with real players
  (ludo-playtest), balance maths (ludo-balance), or debating what play is
  (ludo-play-culture).
---

# Game analysis and critique

Goal: a piece that lets another designer **do something differently** after reading it. Scores, plot summaries and pros-and-cons lists do not meet this goal.

Tell three kinds of writing apart (Schreiber, Concepts L19): a *review* helps someone decide whether to buy, *journalism* reports news, *critique* explains how a game works and why that matters. This skill does the third. If the user needs one of the others, say so and change the way you write.

Reply in the user's language.

## Step 0. Settle the brief

If the user has already made it clear, start working. If something is missing, ask at most three questions, or make your own assumptions and write them down:

1. **What is it for?** Learning to design; feedback for the author; academic work; an article or video for the public.
2. **What is the scope?** One mechanic, one level, one system, the whole game, or two games side by side. Default to narrow: one level read closely gives more evidence than a whole game skimmed.
3. **What material is there?** A playable build, video, screenshots, written rules, notes, data.

### Honesty rules for evidence

Claude usually **cannot play** the game. So label every important claim:

- **[Observed]** seen in material the user supplied, rules, video, source code.
- **[Player report]** from the user or another player.
- **[Source]** from a document that can be cited.
- **[Background knowledge]** Claude remembers it from before and has not checked it; say so and invite the user to confirm.
- **[Inference]** derived from the kinds above.

Do not invent level names, stats, dialogue or developer statements. If the thesis rests entirely on [Background knowledge], give the user a list of 3-5 things to check when they open the game, then write the piece as a draft, with that list after it.

The labels are for the draft. In a finished, public piece, drop them: write sourced claims with a citation, inferences as "I read this as", and cut or confirm anything still only remembered.

## Step 1. Describe first, interpret later

Record the system without praise or blame, because interpreting early makes you see only what fits your idea (*Creating Games* separates the three steps in exactly this order):

- Goals, resources, objects, who sees what information, number of players and how they relate, sequencing, rules for setup, progression and ending.
- The **three decisions** players repeat most, and which resource each one is tied to.
- Version, platform, time played, who you played with. If nobody played for this piece, say what it is based on.

Test: can someone who has never played it read this and picture what they would *do* minute by minute?

Full template and questions for each item: [references/systems-analysis.md](references/systems-analysis.md).

## Step 2. Find what is odd

A thesis grows out of something not yet explained. Look for one of six kinds:

1. **Mismatch**: the game promises A (trailer, genre, dialogue) but its rules reward B.
2. **Absence**: the genre usually has X and this game drops X. Shadow of the Colossus drops regular enemies and levelling up (Ludo Lab).
3. **Reversal**: few rules but deep, or many rules but shallow.
4. **Refraction point**: a place where many players change pace or change approach (Marak).
5. **Personal moment**: when you gave up, laughed, felt guilty. This is a lead, not yet evidence.
6. **Two layers that disagree**: the rules say one thing, the space or the visuals say another.

If you find nothing, play or watch again with one change: play clumsily on purpose, go against the goal, turn off the UI, mute the sound. Blažek, writing in 1990, already advised skilled players to practise being clumsy so they could see the system.

## Step 3. Pick exactly one main lens

| Your question | Lens | Read |
|---|---|---|
| Why does it play this way? Why is it gripping, why is it dull? | MDA, feedback loops, decisions, fun | [systems-analysis.md](references/systems-analysis.md) |
| How do the levels or rules carry a theme (anxiety, grief, class)? | Meaning in the rules: what an action means, and when the same action changes meaning | [systems-analysis.md](references/systems-analysis.md) section 7 |
| Why does this place make people feel lost, tense, free, uneasy? What does the map say about the world? | Isovists, graphs, semantic fields, atmosphere | [space.md](references/space.md) |
| How do trailers, streams, communities and mods change how the game is understood? | Paratexts | [close-reading.md](references/close-reading.md) |
| Where does the game stand in history? Close reading, autoethnography or counting at scale? How do I cite? | Research methods | [history-and-method.md](references/history-and-method.md) |
| Need a comparison game or a sample piece | 32 games and piece templates | [templates-and-examples.md](references/templates-and-examples.md) |

One main lens, plus at most one secondary lens as a check. Choose a lens because the question needs it, not because it sounds impressive.

## Step 4. Write the thesis

Template:

> **[Game]** creates **[a specific experience or meaning]** through **[a specific rule, space or paratext]**, despite **[what people usually assume, or the price paid]**.

A thesis is ready when it passes all four tests:

- **Arguable**: a careful player could object. "The game has beautiful graphics" fails.
- **Pointable**: it points to at least three moments or three rules.
- **Reversible**: it says how the experience would change if that rule were removed.
- **Specific**: if you can swap in another game of the same genre and the sentence stays true, it is still too general.

Example: *Into the Breach* makes players feel guilty about every loss, even though the opponent is a machine, because enemy attacks are announced in advance and outcomes can be calculated, so there is no luck left to blame. (Facts: Ludo Lab. The "feel guilty" part is inference and needs players to confirm it.)

## Step 5. Build the chain of evidence

Every main paragraph goes through all five links:

1. **Moment**: where it is, what the player is doing.
2. **Mechanic**: which rule or layout produces it.
3. **Dynamic**: what behaviour forms when it repeats.
4. **Effect**: the feeling or meaning.
5. **Counterfactual**: what happens if this rule changes, or how another game does it differently.

The link people skip most is number 3. "Ammo is scarce so it is tense" is not enough; say what scarce ammo makes the player do.

Then **argue against yourself**: write the strongest opposing explanation and the evidence for it. If it wins, change the thesis. If both hold for two different groups of players, describe each group.

## Step 6. Judge against the goal, then propose

- Guess the design goal from what the game **rewards, repeats and makes room for** most. Mark it as a judgement if the author has not said so.
- Judge against that goal first, and only then discuss whether the goal is worthwhile. Do not fault a sad game for not being fun.
- A proposal must say **which rule, changed from what to what, what you expect to gain, what may break, how to test it**. "Increase interactivity" is not a proposal (Schreiber, L19).

One-line template:

> Change **[current rule]** to **[new rule]**. Expect **[behaviour]**. Risk **[side effect]**. Check with **[an observation in one play session]**.

## Output template

Default 600-1,200 words. Divide by argument, not by the categories of graphics, sound and gameplay.

```markdown
# [Title that states the thesis]
[Game], [designer or studio], [year]. Build: [version, platform]. Based on: [time played / video / rules].

**Thesis.** [1-2 sentences]

## What the player does
[Enough description for someone who has not played; the three main decisions]

## [Point 1 as an assertion]
[moment -> mechanic -> dynamic -> effect -> counterfactual]

## [Point 2 ...]

## The opposite reading
[strongest objection and the answer to it]

## Takeaways for game makers
- [a usable lesson, with the conditions under which it applies]
- [optional in a thematic essay: a proposed change using the one-line template]

## Not certain
[claims from background knowledge, parts not reached, the writer's biases]
```

Variants by purpose:

- **Feedback for the author**: open with the goal you guessed so the author can correct it if wrong; at most three problems, ordered by how much they hurt the goal; give each problem a timestamp or level.
- **Learning to design**: add a "borrow / transform / avoid" table and the conditions under which the borrowed thing still works in your own game.
- **Comparing two games**: keep one variable the same (same genre or same goal) and compare only the differences that produce different experiences.
- **Academic**: add a research question, method, the writer's positionality, references; see history-and-method.md.
- **Video essay**: a two-column script of picture and voice. The picture must **prove** the voice at that very moment. Copyright of game footage is a grey area; do not promise the user anything definite (Inderst).

## Common mistakes

| Mistake | Fix |
|---|---|
| Retelling the plot | Every sentence about the story must come with something the player does |
| Using "fun", "addictive", "immersive" as explanations | Replace them with an observable behaviour and the rule that causes it |
| Treating yourself as the average player | Watch a few other players, or write openly in the first person |
| Claiming "players feel" with no data | "This rule pushes players towards...", or "I felt..." |
| Sticking a concept onto the game (this is flow, this is the magic circle) | Ask what the concept reveals that plain description misses; if nothing, drop it |
| Taking the author's intent as the answer key | Use it to compare intent with result |
| Treating chance as a flaw and skill as the standard | Ask what job chance is doing: levelling the field, creating stories, giving a rest (DeAnda) |
| Only praise or only criticism | Note at least one cost of a strength and one reason for a weakness |

## Check before delivery

- [ ] The thesis passes the four tests in Step 4.
- [ ] At least three concrete pieces of evidence, labelled by origin.
- [ ] There is one counterfactual and one opposite reading.
- [ ] The designer, the version and how much was played are credited.
- [ ] Proposals say what the rule changes to.
- [ ] The uncertain parts are stated.
- [ ] Spoilers are flagged up front, especially for games where knowledge itself is the progress, such as Outer Wilds.

## Hand over to another skill

- You see a problem and want to test it with real people: `ludo-playtest`. You want to change numbers: `ludo-balance`.
- Going deep into one area: `ludo-level-design`, `ludo-puzzle`, `ludo-game-feel`, `ludo-combat`, `ludo-narrative`, `ludo-serious-games`.
- Questions about play theory or play culture: `ludo-play-culture`. Finding original material: `ludo-lab`.

Sources and licences: [references/sources.md](references/sources.md).

**Citation codes in brackets** (abbreviated names, lesson numbers, timestamps) are there for verification and are explained in `references/sources.md`. Do not copy the codes into your answer; when a source needs naming, name the author or the work.
