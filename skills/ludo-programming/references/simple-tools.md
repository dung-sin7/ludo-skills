# Instant-feedback tools and keeping systems simple

Sources: Bret Victor, "Inventing on Principle" (2012); Jonathan Blow, "Preventing the Collapse of Civilization" (2019); Nystrom, chapters Architecture and Bytecode. Minute:second marks follow the automatic captions and point to the start of the passage. [R] is the skill author's own knowledge.

## Part 1. Seeing the result immediately

Victor's principle (2:00): creators need to see the effect of a change at once, with no delay and nothing hidden. The reason is not only saving minutes: many ideas surface only when you drag a number to try it. He came across a wind effect while oscillating the number of flowers (5:00), and new game directions while playing with gravity or removing a line of code (14:09-15:10).

### Four levels, following his platformer example (11:07-14:09)

| Level | What you have | What is still missing |
|---|---|---|
| 1 | Change numbers while the game runs | You must replay by hand to know whether the jump fits |
| 2 | Pause, rewind to before the jump | You must remember the previous result |
| 3 | Rerun the same button sequence with the new code | You still watch one attempt at a time |
| 4 | Draw the whole future trajectory; drag a number and the trajectory moves | |

The key idea of level 4: when something unfolds over time, spread time out across space so it can all be seen at a glance.
Two presentation rules he mentions: show the data, and show comparisons (25:37). Always draw the old version faintly behind the new one.

### Choosing which tool is worth building [R]
Score = number of adjustments per week × seconds waited each time. Build only what comes out on top. For example, 40 times × 45 seconds is half an hour a week, not counting the broken train of thought.

| To tune | Small tool in Unity |
|---|---|
| Jumps, bullets, paths | Gizmo drawn from a pure simulation function, with the old version in grey (code sample section 11) |
| Attack range, field of view | `OnDrawGizmosSelected`, `Handles` dragged directly in the Scene |
| Enemy stats | ScriptableObject edited during Play; values are kept after leaving Play |
| Hidden state (AI, state machine) | Floating text over the character's head; a list of the last 20 state transitions |
| Situations that are hard to reach (boss phase 3) | Debug menu that jumps straight there, or save/load state |
| Rare bugs | Record the seed and input sequence, play them back |
| Compile delay | Turn off Domain Reload when entering Play (remember to reset static variables), split into assembly definitions |

Values edited on a component during Play are lost on exit; this is the reason to keep tuning numbers in a ScriptableObject.

### Prerequisites
Rewind and preview require the simulation to be separate from presentation: one function that takes state + input + parameters and returns a new state. You do not need to build the whole game this way, only the part you tune often. See the determinism section in `game-loop.md`.

### Tools for designers (Nystrom, Bytecode, Command)
- The interface should make invalid actions impossible, rather than report an error afterwards.
- There must be undo. People experiment more when mistakes are cheap.
- Do not make non-programmers write textual syntax.
- Avoid trapping users in a mode; Victor recounts that Larry Tesler observed many long-time users who still had not got used to modes (38:51).

**Acceptance test:** give it to someone who does not know the tool and ask them to make a jump that just fits a gap. Count how many times they have to press Play.

## Part 2. Keeping it simple

### Blow's argument, and how far to trust it
- Faster hardware has covered up the quality of software (19:03).
- Climbing up through abstraction saves effort but comes with a loss of capability: you no longer know where a variable lives or what the CPU is doing (32:10-33:11).
- Complexity causes deep knowledge to be replaced by trivia, such as remembering to re-tick a checkbox in Unity (45:21-46:21).
- The total complexity a team can sustain long term is lower than what one good person can hold in their head today, because it also has to be passed on (47:22).
- His example: a program that finds where a library is installed runs to more than 7,000 lines, the version he wrote is about 500, while in his view it should have taken only two lines (41:17-42:17).

This is a polemical talk built on anecdote; use it for questions to check, not as evidence. He himself does not say not to use Unity: on its own it saves time, and the problem comes when everyone only knows how to use it (48:22-49:23).

### Telling two kinds of complexity apart
In the Q&A (61:38) he separates the complexity inherent in the problem from the part added by the system being used. For each layer, ask:
1. If this layer is removed, what specifically do players or the game's makers lose?
2. Does it solve an issue in the problem itself, or in another layer we added?
3. Can a newcomer explain it in ten minutes? [R]
4. If it breaks at midnight, who can fix it? [R]

If you cannot answer question 1, try deleting it on a branch.

### Before adding a library or framework [R]
- What percentage of its features will you use? If the part you need is under about 200 lines with few edge cases, write it yourself.
- Do not write your own: physics, networking, encryption, audio/image decoding, languages and fonts.
- Check the licence, the latest update, supported Unity versions, and the way to remove it.
- Wrap it only when there is a real chance of replacing it.

### Simple does not mean quick to write
Nystrom: choose the right data structure first, the algorithm second; a compact solution is the result of distillation, so it usually takes extra time. Sign that it needs distilling: a chain of `if`s for individual cases, with each bug report adding a branch. Look for a general rule that covers those cases. But if the cases really are discrete, a data table is better than a forced rule [R].

### Deciding to rewrite or to put up with it
Blow argues that enduring a broken system until release day is always wrong (54:31-55:31). Nystrom reminds us that polishing something about to be thrown away is a waste. A way to reconcile them [R]:
```
Cost of enduring = hours lost per week × people × weeks remaining × 2 (schedules usually slip)
Cost of replacing = hours writing + hours migrating data + hours retesting
```
Replace when the cost of enduring is clearly larger, or when the system loses people's work. Replace piece by piece, with a way back. The factor of 2 is a guess: change it to match your own project's history of delays.
