# Analysing an existing level

Source: LDB, book 3 (Undead Burg, Assassins, Chill Out, Disneyland) and the history of encounter design. The framework of steps below was synthesised by the skill from how those pieces work.

Contents: 1. Procedure · 2. Report template · 3. Four sample pieces and what to learn · 4. Traps in analysis

## 1. Procedure

**Step 0. Data.** What do you have: direct play, video, screenshots, a map, the level file? Write it down. If you only have memory or a description, mark every spatial detail as unverified; do not invent room counts or enemy counts.

**Step 1. Question.** One main question per piece. The Dark Souls piece asks how the game manages the player's knowledge, and that tells it what to ignore.

**Step 2. Context.** What has the player just been through, what do they have in hand, what do they know and fear? Which game mechanics make this layout make sense?

**Step 3. Describe first, judge later.** Divide into areas, number the paths, separate the main path from side branches, note one-way routes, sightlines, enemies, items.

**Step 4. Read beat by beat.** For each beat: what does a first-time player see, what do they believe, what choices do they have, what happens, what do they learn?

**Step 5. Connect into patterns.** Look for teach, test, twist; escalation; repetition with variation; places that break expectations.

**Step 6. Change the player.** Walk through it again as a beginner, a skilled player, someone who has just died and has to run back, someone returning later, someone playing for fun with friends.

**Step 7. The removal test.** For each important element, imagine removing or changing it. What changes in the experience? If nothing does, it may be redundant, or you may be attributing intent.

**Step 8. Weaknesses, comparison, lessons.** At least one real weakness and one other level that handles it the opposite way. Write each lesson with the conditions under which it applies.

## 2. Report template

```
Level / game / version:
Data used, and what could not be examined:
Question:
Context (mechanics, resources, player knowledge):
Area diagram + paths (numbered):
Beat table: # | player sees | belief/expectation | what happens | what is learned | intensity 0-5
The three most important design decisions (evidence -> effect -> if removed)
Weaknesses:
Can be reused when... / cannot be reused when...
Certain / speculation about intent:
```

## 3. Four sample pieces and what to learn

**Upper Undead Burg, Dark Souls (unfinished piece, area 3 is missing).** Question: teaching knowledge.
- An escalating chain of ambushes: one enemy in a suspicious doorway, two well-hidden enemies, then four enemies clinging to a wall, **left visible** so that a sharp-eyed player can spoil it first. The message: ambushes here are fair if you observe.
- A fog gate led to a boss about 15-30 minutes earlier, so the player hesitates and goes exploring of their own accord. They step through: an empty room, a sigh of relief, and then the dragon dives. It uses the player's memory as material.
- Side branches are all one-way and loop back to the main path. When running back after a death, they can be skipped.
- The archer up high is pinned to one spot, and the long flat approach lets the player back off and pull enemies out of its range: difficulty lowered by geometry.
- A merchant hidden in the middle of a dungeon sounds absurd, but being close to the respawn point suits a game where you die a lot.

**Assassins, Thief.** Question: public and private space.
- The three earlier missions teach the pattern "the street is safe, indoors is dangerous"; this mission breaks it, and finally turns the street into the dangerous place. Reusing a space in a different state is cheap and still new.
- The enemies' route seems unpredictable but has only three itineraries; a few loops are enough to disorient.
- The archway: standing still, backing off and advancing all seem wrong, and the sound of footsteps on metal becomes a way of seeing around the corner.
- Two different mansions are two different owners' personalities.
- Weakness: the best part, the escape, only appears on high difficulty **and** when the alarm is raised, while the first part teaches people to play perfectly. Lesson: do not hide the best part behind a mistake the level is teaching people to avoid. Failing because you fell too far behind also comes without warning.

**Chill Out, Halo.** Question: map control and social context.
- Describe by room, then by value: some spots are strong because of **information**, not because you can shoot from them. A strong position is where many choices trade well; a trap is where every choice is risky.
- Strong items sit in weak rooms to give the losing team a way back.
- Narrow passages, low ceilings and hard jumps are annoying friction, but the remake that removed them lost some of the character.
- The same map, played as competitive 2v2 or on the sofa with friends, needs different criteria.

**Disneyland.** Question: why is this place attractive.
- The familiar lessons: landmarks draw people in, side branches always return to the main path.
- The counter-argument: every theme park has those. The appeal of Main Street comes from the feeling of a public place that is cared for and from the nostalgia of a specific audience; Euro Disney copied the form and was still disliked at first. A blockout of Main Street would keep nothing.
- When analysing towns, rest areas and social spaces: ask who takes care of this place, who feels they belong, who does not. Cultural context: skill `ludo-play-culture`.

## 4. Traps in analysis

- **Attributing intent.** Randy Smith, cited in LDB, says the Thief team actually built roughly, placed guards by instinct and tested until it worked; the diagrams are useful for understanding *afterwards*. Write "the effect is", and only write "the designer wanted" when you have a source.
- **Copying the surface.** Take away the principle and its conditions, not the shape of the room.
- **Forgetting the game.** Separating the level from speed, health and death rules makes the analysis wrong.
- **Only praising.** A piece with no weaknesses is an advertisement.
- **Mixing up eras.** Doom places monsters like an arcade game; Thief and Halo divide territory and use state signals; games after 2007 often have a director. An old level has to be read in terms of its tools.

Critiquing a whole game, not just a level: skill `ludo-critique`.
