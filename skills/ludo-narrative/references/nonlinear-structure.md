# Nonlinear structure, NPCs and dialogue

Read this when choosing a story structure, estimating writing volume, or designing NPC relationships. Main source: Schreiber, Concepts L9 and L10; he takes the names of the five structures from Bateman.

## Five structures

**Linear.** Gameplay cannot change the story, but the story can change the gameplay. Strongest in emotional pacing because it can use the whole stock of older techniques. Do not see it as a poor man's branching.

**Branching.** Phantasy Star III: two choices of wife over two generations give four stories. A player on one playthrough sees only a small part, and a sequel must decide which branch is "real".

**Parallel.** Splits, then merges at mandatory events, as in Silent Hill. It can be written, but when players notice, the sense of being in charge is lost. If only the ending differs, cause and effect are very faint. How to compensate (inference): give each choice a response within a few minutes, and only then a distant consequence.

**Threaded.** Many lines open at once, choose the line and the order: World of Warcraft, Morrowind, Oblivion. Less pressure to replay. The danger: an assassination quest appears when the war is already over. Each piece needs a condition to open and a condition to *expire*.

**Dynamic pieces.** Self-contained pieces, each with many entries and exits, as in Façade. Only about 10 to 20 minutes long, because you must replay to see it all. Crawford and Rohrer compare it to the Wright brothers' aeroplane: it has not gone far, but it has flown (Into the Night 17:00).

## Estimate before you promise

- Pure branching: n two-way choice points give 2^n paths. One player sees 1 ending in 2^n.
- Threaded: k pieces in free order have up to k! sequences; that is a *testing* burden, not the number of scenes to write.
- Parallel: the volume is roughly the total number of variants across sections, so it grows by addition. For example 5 sections with 2 variants each: 10 sections written, 32 routes (inference).

Note: the original gives the complexity of branching as O(N^2), but his own example 2, 4, 8, 1024 is the exponential 2^N. Use 2^N.

Tracking table for threaded and parallel:

```
| Piece | Opens when | Expires when | Changes which variable | Reads which variable | If missed |
```

Run three passes on paper: someone who goes straight through, someone who wanders, someone who tries to break it. Where a cell makes no sense, add a condition or add a line of dialogue that acknowledges it.

## Remembering the player: flags or a score

**Flag**: on or off. Easy to make, easy to debug, but black and white, and combining many flags gets tangled.

**Affinity**: a number and thresholds. More shades, but easily opaque: players do not understand why an NPC changes attitude, especially with many variables or dice rolls. Needs many tests.

Recommendation (inference): flags for events, a score for relationships, and **every crossing of a threshold must have a visible sign** (a line, a posture, music). Do not let an NPC switch sides in silence.

## Dialogue

The same five structures, applied at the scale of one conversation; the writing difficulty corresponds. For a small team, parallel dialogue is the balance point: many ways to answer, few destinations, but the NPC must refer back to how you said it.

Check each dialogue choice: is it **meaningless** (changes nothing), **blind** (not enough information to choose), **obvious** (everyone picks the same one), or a **trade-off**? This classification comes from the review part of Concepts L10. A choice that is meaningless to the system can still carry emotional weight, so keep it when it helps players define themselves (Concepts L9).

## Just enough freedom

Complete simulation is not the destination: players enjoy freedom *within a frame*. Three points from Schreiber's account of a talk by Ernest Adams (GDC 2006):

- **Believability budget**: each implausible thing spends an amount; when the total passes the threshold, belief is lost. A high-magic world has a larger budget than a realistic modern one.
- **Contract**: players who behave reasonably get a reasonable story. You do not need to cater for every act of sabotage.
- For a contract to exist, players must know the rules and their role early.

## Fate is a character

In Crawford's storytelling tool, the list of verbs is the core, nations are characters, and "fate" is player number zero, who does more than any other character (Into the Night 27:50). Directly usable for RPGs and strategy games (inference): write "fate" as an agent with a list of actions and conditions, instead of scattering random events. A warning from the man himself: that project had lasted 17 years and staked the family's assets (30:51, 43:19).
