# Difficulty and flow

Sources: Hùng Vũ (Alex Vu), *A Different Approach to Difficulty* (2018, Vietnamese version by Ludo School); Jenova Chen, *Flow in Games* (2006); Ian Schreiber, *Game Design Concepts* Level 7 (2009); Razbuten (2019).

Contents: 1. Flow; 2. Four directions; 3. DDA; 4. Choices inside play; 5. The efficiency and beauty spectrum; 6. Windows of success; 7. Cheesy play; 8. Where the authors differ; 9. Process; 10. Tests.

## 1. Flow, in moderation

Conditions: the task needs skill and is within reach; goals and feedback are clear; the outcome is uncertain but you can influence it. Harder than your ability brings anxiety, easier brings boredom, and there is a tolerance band in between.

Two reminders:
- Flow is not the same as fun. Filling in a form can also produce flow (Schreiber, after Koster).
- Skill grows with hours played, so constant difficulty is falling difficulty.

Chen adds something often forgotten: **a sense of control**. A system that only balances challenge against ability has done half of the job.

## 2. Four approaches

| Approach | Suits | Weakness |
|---|---|---|
| Mode chosen in a menu | players who know the genre; replays | chosen before you know anything; not an interesting choice; easily feels like being judged |
| Separate settings | accessibility; skipping parts you dislike | needs clear descriptions (Dragon Quest XI is Razbuten's example) |
| Automatic DDA | number-based challenges | see section 3 |
| Organic, inside play | many kinds of players, when immersion matters | demands depth; costs design effort |

They can be combined. Celeste has both optional challenges and an Assist Mode; short rooms and instant retries make the difficulty sting less (Celeste page, Ludo Lab).

## 3. Automatic DDA: a list of warnings

- It cannot read minds; score is not flow. Someone jumping around at random in Mario may be having a great time (Chen).
- Its assumptions are wrong for some people: dying a lot in GTA may be putting on a show (Chen).
- The degree of adjustment is still the designer's taste (Chen).
- When noticed, it feels like pity; or it is exploited by playing worse (Vu).
- Getting better immediately makes it harder, so players do not see their own progress (Vu).
- It makes no sense in the world: rival cars that rubber-band (Vu).
- Puzzles with a fixed solution have no numbers to adjust (Vu).

If you still use it (the skill's suggestion): only loosen, never tighten; adjust things that are hard to see, such as drop amounts; allow it to be turned off; do not adjust in the middle of a boss fight; log it for testing.

## 4. Choices inside the action

Chen tested two versions:
- **Traffic Light** asks after every round: faster, slower, or the same? Play time rose from 1-2 minutes to about 5-12 minutes. But the repeated question breaks the flow.
- **flOw** turns the choice into eating and swimming: eat this to go down to a harder layer, that to go up. Death only pushes you up one layer.

Conclusion: choose often, but with your hands rather than through a dialog box. The figure of 350,000 downloads in two weeks shows appeal; it does not prove that active DDA was the cause; the thesis has no control group in the strict sense (the skill's comment).

Translated to combat (inference): dangerous shortcuts, charms that raise both reward and difficulty, help that can be called at a price, choice of boss order, powerful weapons that leave you exposed, side quests only for showing off.

Note: these choices must be visible early. New players do not know by themselves that an easier path exists.

## 5. The efficiency and beauty spectrum (ELS)

Vu proposes dropping the "bad player to good player" scale, because each person's position moves up and down within a single playthrough. Look at the **way of playing** instead:

- The **efficiency** end: get the job done by the surest route.
- The **beauty of play** end (ludoaesthetics): looks great, for showing off, for the satisfaction of overcoming difficulty, or fits the character you are role-playing.

Design consequences:
- An efficient path must exist, and may be a little bland. The beautiful path must be harder and feel better.
- Punishment only has to be enough to say "you are off course", like pain reporting a wound. Metal Gear Solid V lets you storm through and call airstrikes freely; the worst outcome is a C rank and slightly reduced income.
- Every tool meant "for playing beautifully" must be usable in at least one place. If it is useless it is not beautiful; it is a trap.
- It needs depth: many interactions between the parts, not many parts.

## 6. Windows of success lined up almost straight

Every challenge has regions of success and regions of failure (in space, time, tactics). Keep the width the same and only move the success regions so they are nearly aligned: ordinary players get through as before, while sharp players see one smooth, very narrow line.

Master Spy: the level needs cloaking to pass guards, but cloaking halves your speed. If you set off at once, three guards have just turned away and you can walk straight through without cloaking.

How to do it:
1. Design the level normally, and make it playable.
2. Replay it as fast as possible and note where you have to wait.
3. Adjust enemy cycles and positions to remove some waiting for players who keep the rhythm.
4. Do not make it too straight, and do not hide it too well: leave a few hints.

## 7. Before you patch cheesy play

XCOM: Enemy Within: one cloaked soldier spots while snipers kill from across the map. It almost always wins, and it is very boring. Vu sees it as a lifeline for new players or those who are bogged down.

| Ask | If so |
|---|---|
| Is it more boring than playing well? | you may leave it alone |
| Does the game reward the other way? | raise the reward before patching |
| Does it ruin other people's experience (PvP, rankings)? | patch |
| Do average players fall into it without knowing another way? | patch or teach |

The last row is where Brown (Titanfall 2) warns: if nothing pulls players away, they play it safe, get bored, then say the game is boring. Vu trusts players to season the game to their own taste. Settle it by observation: do cheesy players **know** the other options?

## 8. Where the authors differ

- **Schreiber** lists DDA as one tool among equals; **Chen** and **Vu** criticise the automatic version.
- **Chen** wants to widen the flow zone; **Vu** wants to drop the question of skill level altogether.
- **Razbuten** benefited from a higher difficulty mode, which forced him to use systems he had previously ignored. This is a counterexample to the idea that difficulty modes are useless: for some people, the menu opens up depth.
- **Cuphead** uses death as the way to learn; **flOw** barely punishes death. Two different promises, both of which work when stated clearly from the start.

## 9. Process for a project

1. Write down what **must** be hard (identity) and what is hard only by accident (small text, long walks back, button mashing).
2. Remove the second kind for everyone.
3. For the first kind, find three ways to make it easier/harder that already sit inside the gameplay; write down the price of each.
4. Add options for accessibility needs, in a neutral tone with no mockery.
5. Draw the difficulty curve over time together with new skills. When a new skill comes in, lower the other pressures.
6. Question the punishment: what is lost, and is anything learned during the loss?

Output: `Source of difficulty | Identity or accident | How players adjust it inside play | Option | Punishment | How we will know it is wrong`.

## 10. Tests

- After a failure ask: "why did you lose, and what will you do differently next time?" If they can answer, the difficulty is fair. A shrug means broken feedback, not broken difficulty.
- Give it to three people: new to the genre, familiar, very skilled. Does the first have something they can do? Does the third have something to chase?
- Do not tune for one familiar tester: that kind of fine-tuning only creates flow that fits them (Chen).
