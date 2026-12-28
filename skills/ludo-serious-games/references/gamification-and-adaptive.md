# Gamification and adaptive learning

GBL = Game-Based and Adaptive Learning Strategies (Miller et al., 2021).

## Quick distinctions

| Name | What it is | Sign |
|---|---|---|
| Game-based learning | Playing to reach a set learning outcome | Has rules, a win, a learning goal |
| Gamification | Attaching game elements to something that is not a game | Remove the game layer and the original activity remains |
| Simulation | A controlled environment for practising behaviour | Asks "what if I do this" |
| Adaptive learning | The path changes with the answers | Two learners see different content |
| Differentiated instruction | The teacher prepares several ways in and several ways to show learning | No machine needed |
| Personalisation | The learner helps set goals and route | The learner has the power to decide |
| Game with a purpose (GWaP) | Players solve a problem for someone else | Foldit; the beneficiary is not the player |

When the user says "gamification", ask which row they want. Most requests blur the first two rows.

## Gamifying a learning experience

A process drawn from GBL ch. 4, reordered by risk:

1. **What is the problem?** Dropping out midway, not practising enough, not seeing progress? Each needs different elements. (step added by this skill)
2. **Story frame.** One reason that runs throughout, used everywhere including the syllabus. The book's example: a flight to Mars, where points are miles and the instructor is the commander.
3. **Vocabulary.** Assignments become quests, groups become guilds. Change only a little and include a lookup table: learners are often confused by the new names.
4. **Ranks.** Five tiers are enough. A rank should unlock a real role, e.g. high ranks lead discussions, and not be only a title.
5. **Several routes to the goal.** An essay, a podcast or a video all earn the same points if they meet the same standard.
6. **Surprises along the way.** Hidden quests, revision gifts unlocked by conditions; mid-course is when people flag most easily.
7. **Regular updates.** A scoreboard that is a week old has stopped working. If nobody can update it, automate it or drop it.
8. **An ending.** There is a moment when completion is announced, with recognition.
9. **A way out.** Nicknames on the leaderboard, the right not to take part. Say clearly that not liking games is fine.

Tools already in the LMS are enough for almost all of this: conditional release, automatic email, to-do lists, badges, hidden grade items. Do not propose writing software before trying these.

### Choosing elements by problem (this skill's table)

| Problem | Try | Avoid |
|---|---|---|
| They do not know where they stand | Progress bar, to-do list | Leaderboard |
| Afraid of being wrong | Retries without penalty, best attempt counts | Negative points, countdowns |
| Not practising enough | Short retrieval, spacing, questions written by classmates | Day streaks wiped out by one missed day |
| Disconnected group | A shared goal for the whole class | Prizes for one person |
| Uneven levels | Branching, points for your own progress | Absolute ranking |

### Leaderboards

Risk (inference): people at the bottom see themselves stuck at the bottom. Reduce it by: showing only a few people around the player, ranking by group, resetting per stage, or winning by passing a threshold instead of passing a person. The investment case in GBL rewards every group above the average, not only first place.

The GBL book only lists Hanus and Fox (2015) under further reading and does not report the results. It is a longitudinal study of classroom gamification and intrinsic motivation; read it directly before claiming that leaderboards help.

### Badges

Design backwards from the evidence to the picture:
```
Name: __   Certifies the ability to: __
Evidence to submit: __   Who reviews it: __
An outsider can trust it because: __
```
An open badge has its evidence data embedded, so it has value outside the classroom. If a badge is only for praise, call it by its proper name, praise, and do not call it a certificate.

## Adaptive learning

The core is branching logic: checkpoint, branch by answer, feedback, review, move on. It needs no AI, and does not necessarily need a machine: a stack of cards saying "if wrong, go to page 7" is already adaptive (GBL ch. 1).

Process for a small module (rebuilt from GBL's description; the details are this skill's):

1. One single goal.
2. List the common misunderstandings, 2-4 of them.
3. Write a diagnostic question where each wrong answer matches one misunderstanding. This is the hardest part and the one most worth the effort.
4. Give each misunderstanding its own review branch. Do not just show the same lesson again.
5. The re-check question differs from the first one.
6. Merge the branches back into the main path.
7. Ceiling: after two failed reviews, hand over to a real person.
8. People who already know it go straight through; do not punish them with extra work.

Output template:
```
[N1 content] -> [Q1 diagnostic]
  correct         -> [N2]
  wrong, type A   -> [Review A] -> [Q1a] -> correct: N2 | wrong: see the teacher
  wrong, type B   -> [Review B] -> [Q1b] -> correct: N2 | wrong: see the teacher
```

Count the branches before writing. Three branching points with three paths each and no merging give 27 endings; merge after each point and you only need to write 9 segments. Always merge.

Tools: forms with branching, an LMS with conditional release, Twine.

Dynamic difficulty in games differs from adaptive learning: games adjust to keep the tension, adaptive learning adjusts to fill gaps. If you only lower the difficulty, players clear the level and still misunderstand (inference).

Be wary of one idea in GBL: the book suggests presenting material by "learning preferences" and cites Gardner's theory of multiple intelligences. Several channels of presentation are good for accessibility, but matching learners to a "learning style" has a weak empirical basis (the skill author's comment, from outside the sources). Branch on what they misunderstand, not on "you are a visual learner".

The same goes for Bartle: the original typology article was written for MUDs/MMOs, and players change type from game to game (GBL ch. 1). Use it to start a conversation, not to split branches.

## Learner data

Adaptive learning collects data about individuals, often children. Defaults: collect the least, say what is collected, allow deletion, never put real names on a public board. The book mentions digital safety as one reason schools left Second Life. Remind the user to check local regulations.
