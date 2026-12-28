# From data to changes

## Symptom table

The "check by" column matters as much as "try fixing": one symptom has many causes. Rows marked (inf.) are inference by this skill.

| What you see | Usually means | Try fixing | Check by |
|---|---|---|---|
| Every group gets the same thing wrong the FIRST TIME, then stops | Hard to learn | Change shape, position or wording to match what they guess | A new group; count first-time errors |
| Still wrong after being reminded, and they blame themselves | Hard to use, which is more serious | Reduce steps, automate tasks with no decision in them, let the game remind them | Count errors in the second game |
| Standing still, looking around | They do not know the goal, or know it but cannot see the way | Ask "what are you trying to do" to separate the two | Their answer |
| Always choosing one thing | It dominates, or the others are not understood (inf.) | Do not rush to nerf it; ask what they think the other options do | Go to `ludo-balance` if they understand well enough |
| One person directs the whole table in a cooperative game | Information is fully open (inf.) | Hide some information, or limit time | Count the decisions made by the quieter players |
| Tired, although each section is fine | Too much of one kind of play | Mix in another rhythm. After feedback like this, Valve added a rooftop climax with Alyx sniping to HL2: Episode Two's zombie section | Record an energy score per section |
| Playing by the wrong rules is more fun | Your rule is less natural | Consider adopting theirs | Have another group play the new rule |
| Praise, but nobody asks to play again | Politeness (inf.) | Trust behaviour | Offer a second game and see if they stay |

The hard to learn/hard to use distinction comes from GDC L17.

## Interface faults: find the player's mental model

Players arrive with a picture of how the game works. It is hard to change that picture with a tutorial passage; changing the game is easier (L17). Two routes:
- Make the interface match the picture.
- Make it different enough that they do not bring out the old picture. Half different is the worst (this last sentence is inference).

How to find it: ask a few people who know the genre to guess what this button or card does before you explain. If the answer they guess is complicated, you have quite possibly misheard.

Do not cure it with "it's in the rulebook". Also check: colour must not be the only signal; the shape of a piece should match the shape of its space; the most repeated task should take the fewest operations.

## Reading numbers

A four-line process:
1. Write down the distribution you EXPECT before opening the data.
2. Look for clusters or gaps.
3. Ask why through video or players. A number tells you where, not why.
4. Change one thing, measure again.

Example: a 20-person test of God of War Ragnarok tracked which armour set was worn by day; many people stuck with one Alfheim set, and the team reduced its power (Rob Meyer, 2023). The pattern "early on, everyone wears the first three sets" was ignored because nothing else was available yet: both are clusters, but one matched expectation.

Most small sessions only need hand-recorded time, deaths and win rate. Heart-rate measurement and eye tracking are rarely worth the effort for level design (Level Design Book).

"Bad data", according to de Jongh, is data that distracts, is vague, or misleads. Quick filter: if this number doubled, what would I do differently? If you cannot answer, do not collect it (the filter is inference).

## Conflicting feedback

1. Separate it by type of person. Newcomers tend to be too polite, veterans tend to nitpick.
2. Ask what they are playing for. Both may be right for two different audiences; in that case, return to the target audience.
3. The same point criticised from two directions (too long/too short) usually means the point has a problem but neither diagnosis is right yet (inference).
4. Weight of sources: visible behaviour, then accounts of moments, then general opinion, and last of all feature suggestions.

Note a tension: designers give immediately usable feedback in the middle stage (L13), but towards the end the reaction of the right target audience is more reliable than colleagues' opinions (L14).

## The Want, Do, Understand frame for a moment that feels "off"

From the talk "Thiết kế game nhân bản" (Humane game design) by Vũ Trí Hùng (5/2025). The speaker says himself that the frame is still under study and little proven in production, so use it as a lens, not as a law.

For one moment, write three lines:
- **Want:** what does the player want right now? (to win; to stay consistent with the role; to make a good story)
- **Do:** what are their hands really doing, through which controls, camera and sound?
- **Understand:** what do they think the situation is, and where do they think each choice leads?

Then find the mismatched pair:

| Mismatched pair | Example in the talk | Direction for a fix (inference) |
|---|---|---|
| Do and Understand | XCOM: the gun is touching the target but the game says 65% | Change the picture or the number so both say the same thing |
| Understand and Understand | BioShock: save or kill the Little Sister, with nearly equal rewards | Let the mechanical consequences diverge as the story promises |
| Want and Do | The Skyrim horse climbing cliffs; QWOP | Ask whether it is intended; QWOP is deliberate and is the whole joke |
| Want and Understand | The mother in the story who tells you about the "first top-up" | Take system information out of the character's mouth |

A mismatch is not bad in itself. If deliberate, push it so it is clearer; if accidental, fix it.

To sweep a whole game: treat each node of the core loop as a keyframe, write the three lines for each node, compare each node with the next, and only then look at the secondary systems (quest log, leaderboard, login rewards) that push in between (115:36-117:38).

The talk also compares three ways of working: by data (the unit is the A/B variant), by system (the unit is the interaction between parts), by experience (the unit is the moment). Choose the test to match: A/B needs many people; systems need long play; moments need close observation of a few people (the latter half is inference).

## Iteration log template

```
Iteration 12 | version 0.4.1
Changed: cards drawn per turn 2 -> 3 (one change)
Because: 3/4 groups ran out of cards before turn 5
Expect: nobody passes before turn 7
Result: __
Keep / revert / test further: __
```
Keep the failed iterations too. It prevents retrying the very thing that failed, three months later.
