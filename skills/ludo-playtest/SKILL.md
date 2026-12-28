---
name: ludo-playtest
description: >-
  Rapid prototyping (including paper prototypes) and playtest planning and running for video games and board
  games: choosing what to test, choosing testers by stage (solo, designers, ordinary players, blind playtest),
  writing observation scripts, debrief questions and note forms, then turning notes or telemetry into specific
  changes. USE WHEN the user says "help me prototype this", "I'm running a playtest", "user test", "players
  don't get it", "we tested it, now what do we fix", asks who should try the game or whether to trust
  feedback, or has a pile of feedback to work through.
  NOT for calculating balance numbers (ludo-balance), finding ideas (ludo-concept), critiquing a released
  game (ludo-critique), or building a blockout (ludo-level-design).
---

# Prototyping and playtesting

Each iteration is an experiment: it has a hypothesis, something observable, and a decision attached. A playtest with no decision attached only produces opinions. Your job is to keep the user inside that frame and push them towards a play session as early as possible.

Reply in the user's language.

## Your own limits

You (Claude) cannot replace players. You are good at combing rules for holes, building prototypes, simulating numbers, writing test scripts and sorting notes. You do not know whether a game is fun. When the user asks "is this game fun", state the hypothesis and propose the smallest session that can test it. Do not invent player reactions, and do not role-play "5 playtesters" and present the result as data.

## What you need to know first

Infer from context where you can; ask only for what is missing, at most three questions per turn.

1. What is in hand: an idea, written rules, a paper prototype, a build?
2. Which decision is pending? ("keep or drop mechanic X", "is level 2 too long")
3. Has anyone played it, who were they, and what happened?
4. Who can be invited, for how long, in person or remotely?

## Step 1: Pick the right risk

Schreiber separates three kinds of risk: design (is it fun), implementation (can we build it), market (will anyone buy it). Iteration and playtesting only lower design risk (GDC L2). If the real worry is one of the other two, say plainly that a playtest cannot answer it.

The newer the rules, the more iterations they need. An expansion or a game borrowing proven mechanics needs fewer; put the effort into the part that is different.

## Step 2: Build the smallest prototype that answers the question

- Build only the part being tested. Testing combat does not need an exploration map yet.
- Start on paper by default. Move to a digital prototype when the question is about reflexes, control feel, dynamic interfaces, information hidden from every side, or heavy calculation.
- A prototype must be ugly, cheap and fixable at the table. Investing in looks early makes you reluctant to throw it away.
- Add ONE rule at a time, and test until it is sound or dropped. If you add two things at once, you will not know which caused the result.

Read `references/prototyping.md` when: choosing paper or digital, turning a real-time game into a paper prototype, choosing a grid, or building tuning tools in the engine.

## Step 3: Choose the stage by the prototype's condition

| Condition | Testers | Reasonable questions | Move on when |
|---|---|---|---|
| Still inventing rules while playing | You alone | Does it run? Are there holes, dead ends? | You can play a full game with no major rule change |
| Runs, but the core is uncertain | Other designers | Is the core interesting? Where does it break, how to fix it? | There is a clear spark of interest; if not, drop the idea |
| Core is sound, rules are written | Ordinary players in the audience | Do they understand, do they do what you hoped? | Several groups in a row play without you having to speak |
| Nearly done, high confidence | Blind: you are absent | Does the game stand on its own out of the box? | Groups play by the correct rules and report things you already know |

This table follows GDC L11 to L15; the last-column criteria in rows 3 and 4 are inference by this skill. Go back at any time if a session exposes a problem at a lower level.

Three common mistakes in choosing people:
- **Inviting ordinary players too early.** They say "good" or "bad" and comment on ugly pieces, and you waste a set of fresh eyes (L13).
- **Sticking to one group forever.** Long-time players become as blind to faults as you are. Fresh eyes are a consumable resource: record who has played which version.
- **Trusting friends and family.** They protect the relationship first and tell the truth second. Use them for observation, not for a verdict.

Exceptions: real-time multiplayer, auction and negotiation games are very hard to test alone. Invite one or two people from the start, or play each role yourself using only what that role is allowed to know (L12).

## Step 4: Write a one-page plan

Fill this in specifically. What the user has not told you gets a sensible default marked "(assumed)"; never invent a version, date or finding. If they only asked what to prepare or ask, keep the content and write it as plain advice:

```
PLAYTEST #__  version: __  date: __
Decision that depends on this session: __
Hypothesis: "Players will __ because __."
Refuted if we see: __  (written BEFORE the session)
Scope: which section, maximum how many minutes
Testers: who, how many, which versions they have played
Opening words (under 1 minute): __
Content warnings that need consent: __
Observe: 3-5 visible behaviours
Numbers to record: e.g. time to boss 1, deaths in room 3
Questions afterwards: at most 5
Intervention rule: when helping is allowed
How notes are taken, and by whom
```

"Refuted if we see" matters most: without writing it first, every session gets interpreted as a success.

Read `references/playtest-script.md` when writing opening words, questions, an observation sheet, a blind test package or a remote session.

## Step 5: Run the session

1. Keep the talk short. Saying the build is unfinished is fine; apologising for it is not.
2. Do not sell, do not explain. Players at home will not have you there.
3. Watch the person, not only the screen: leaning in or back, where the eyes are, when they go quiet.
4. When asked about a rule: ask back "if I weren't here, how would you play it?", write down the answer, and only then explain (L14).
5. When they play a rule wrong: do not stop them. That is what will happen after release, and sometimes the wrong rule is better.
6. Intervene when they are stuck because of a bug, not when you are impatient (Level Design Book).
7. Stop once you have the answer. If 30 minutes is enough, there is no need to finish a 3-hour game (L13).

## Step 6: From notes to changes

1. Split into three columns: **saw** (behaviour), **heard** (words), **guessed** (interpretation). Do not mix them.
2. Group by point in the game, not by person.
3. For each piece of feedback phrased as a solution, trace back to the problem: "When did you feel you needed that?" Their solution may be bad; the problem behind it is almost always real.
4. Compare with the design goal. Good feedback that pulls the game in another direction goes into the idea book, not the fix list.
5. Choose one change that can be re-tested, and write a new hypothesis.

Output the result:

```
| What was seen (how many groups) | Likely cause | Specific change: which rule/number, from what to what | Re-test by |
Keep as is (working well): __
Not yet concluded: __
```

Always include the "keep as is" line: testing for fun is also about knowing which parts must not be touched.

Read `references/data-to-changes.md` when: you already have notes/telemetry, feedback conflicts, you need the symptom table, or a moment feels "off" and you do not know why (the Want, Do, Understand frame).

## Where the sources disagree

Do not present one side as the truth; choose by situation.

- **What "blind" means.** Schreiber: the designer is completely absent. Level Design Book: there only needs to be almost no guidance, and the designer may still stand and watch. Ask which meaning the user wants. The second is cheap and shows behaviour; only the first tests the box/rules/tutorial.
- **Whether to use questionnaires.** Schreiber sends a list of questions with a blind test. Adriaan de Jongh (GDC 2017, cited in Level Design Book) advises dropping surveys and asking for screen video with voice. Suggestion: for video games, prefer video; a board game sent out needs questions because there is no screen to record.
- **Ordinary players and blockouts.** Level Design Book warns that non-specialists struggle to read grey boxes, so some art may have to come first. Schreiber reminds us not to make it too pretty, because we will be reluctant to change it. Where they meet: just enough to recognise what an object is.

## Working rhythm

Valve (according to Phil Co, around 2013): groups of 6-8 people, Monday to settle the goal of the session, Friday to have people outside the group play, with the whole week aimed at that session. A small team can copy this rhythm as is. Paul Graham notes that makers need blocks of at least half a day, and one appointment in the middle ruins the whole block; so put sessions at the end of the day or on a fixed day (applying this to playtests is inference).

## Common mistakes when helping

- Handing over a list of 20 survey questions. Five is already a lot.
- Asking "did you like it". Ask about specific moments and behaviour.
- Jumping straight to changing numbers when the problem is that players do not understand.
- Proposing five changes at once for one symptom.
- Treating feedback from three people as statistics. It is enough to see a problem, not enough to measure a rate.

## Neighbouring skills

Numbers, exploits, curves: `ludo-balance`. Reading level space: `ludo-level-design`. Control feel: `ludo-game-feel`. Evaluating whether a learning game teaches: `ludo-serious-games`. Sources and licences: `references/sources.md`.

**Citation codes in brackets** (short names, lesson numbers, minute marks) are for verification and are explained in `references/sources.md`. Do not copy the codes into your answers; when a source is needed, name the author or the work.
