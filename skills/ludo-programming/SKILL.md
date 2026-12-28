---
name: ludo-programming
description: >-
  Choose and apply an architecture for gameplay code, C#/Unity first: from a symptom in the code to a fitting pattern, and when NOT to use one.
  Covers game loop, fixed timestep, data layout, performance, tight resource budgets, instant-feedback tools, and keeping code simple.
  Use when structuring, reviewing or refactoring game code; when asked about state machines, singletons, events, ScriptableObject, components, ECS, object pools, undo/replay;
  or for complaints like "jump doesn't register", "too many bool flags", "every new move breaks something", stutter, FPS drops, GC spikes, input lost in FixedUpdate, "runs differently on each PC", "a new enemy means editing five files", "I recompile to change a number", "build is too big".
  Keywords: data locality, dirty flag, spatial partition, live tuning.
  Not for: balance numbers (ludo-balance), control feel and juice (ludo-game-feel), enemy behaviour design (ludo-combat), game ideas (ludo-concept), a one-off compile error or exception.
---

# Gameplay programming: choose a pattern, measure, then change

The goal is to make the next change cheaper and the idea-testing loop shorter, not to use many patterns. Architecture is only worth something because it makes code easy to change; if nobody will touch the code again, it does not matter whether its design is beautiful or ugly (Nystrom, Architecture).

Marker: **[R]** is the skill author's own knowledge or inference, not found in the sources, especially Unity details. When answering, do not attribute [R] points to Nystrom, Blow or Victor.

Reply in the user's language.

## Step 0. Read the code first, ask later
Look these up in the project yourself: Unity version (`ProjectSettings/ProjectVersion.txt`), number of scripts, the longest classes, `static`/`Instance`, number of `Update()` methods, how input is read, `Time.timeScale`, data assets. Ask only what the code cannot tell you, three questions at most:
1. What stage is the game in: testing ideas, production, or close to release?
2. Which two recent changes hurt the most, and which change is definitely coming?
3. What is the weakest machine it must run on, and at how many FPS?

If there is no answer, state your assumptions and carry on. If the user only describes the problem in words, every diagnosis is a **hypothesis**: say clearly that you have not seen the code, and include how to check. Do not invent `file:line` references or numbers.

## Step 1. Classify the work
If there are several symptoms, separate them, because they usually belong to different branches. Fix the small one that can be checked right away first (lost input), then move on to structure.

| Work | Go to |
|---|---|
| Code is hard to change, breaks often, adding content is laborious | Step 2, then the symptom table |
| Stutter, slowness, GC, battery drain | Step 3 |
| Runs differently across machines, loses input, physics goes wild | `references/game-loop.md` |
| Long wait between making a change and seeing the result | Step 4 |
| Memory, download size, hardware limits | `references/tight-budgets.md` |
| Trying out a gameplay idea | Write it rough on purpose, see "Throwaway code" |

## Step 2. Three gates before adding a pattern
Stop at the first gate that solves the problem.

1. **Is it really needed?** Point to the specific change the pattern makes cheaper: one that has already happened, or is in the plan. If it is only "we might need it later", do not add it yet. Every layer of abstraction is a guess about the future; when the guess is wrong, it becomes one more thing to read and maintain (Nystrom, Architecture).
2. **Is the ordinary way enough?** Try in this order: delete unneeded code → move behaviour to the class that owns the data → pass a parameter → extract a function → `enum` + `switch` → array. Often a single `if` is enough (Nystrom, State).
3. **Does the engine already have it? [R]** Unity ships with a game loop, components, prefabs, pools, undo in the Editor, a physics broadphase, and the Animator. Rewrite one only when you can name something the built-in version cannot do.

### Symptom table
Details, tests and the Unity equivalent for each row are in `references/symptoms-to-patterns.md`. **Read the matching section before proposing a pattern.**

| Seen in the code | Pattern to consider | Do not use when |
|---|---|---|
| Many flags such as `isJumping`, `isDucking`; meaningless combinations still occur | `enum` first, then State | There are only two independent states: one `bool` is enough |
| States multiply because weapons were added (n × m) | Two parallel state machines (n + m) | The two axes constrain each other in almost every cell |
| After firing or a stun, it is unclear which state to return to | State stack (pushdown) | The next state is always fixed |
| One class holds input, physics, visuals and sound | Component | The class is small, edited by one person, with few variants |
| One subclass per enemy type, differing only in numbers | Type Object (ScriptableObject) | They differ in algorithm, not in data |
| Many abilities with very different behaviour, all calling sound/particles/movement | Subclass Sandbox | They differ only in data |
| Physics calls achievements or UI directly | Observer (`event`) | You must read both sides to understand one feature: call directly |
| The call causes a hitch; you need to merge, prioritise or move to another thread | Event Queue | The sender needs the result immediately |
| Undo, replay, AI and player sharing the same controls | Command | You only need to remap buttons: the Input System already has rebinding [R] |
| `XManager.Instance` everywhere | Remove the class, pass it in, or use one root access point; Service Locator is the last choice | |
| The result changes with the order objects are iterated | Double Buffer for that state | Sequential order is the game rule you want |
| Designers/modders need to write behaviour themselves | Bytecode or an existing scripting language | You cannot afford to build authoring and debugging tools |

## Step 3. Performance: measure first
Read `references/performance.md` when you enter this branch.

1. Convert FPS to milliseconds: 60 FPS gives about 16 ms per frame, 30 FPS about 33 ms. Split the budget by system.
2. Profile a build on the **weakest machine**. Write down the numbers before changing anything.
3. Classify the bottleneck: GPU, CPU computation, cache misses, allocation/GC, or waiting for assets to load. Each has its own cure; data layout will not rescue a heavy shader.
4. Ask in order: can this work be dropped entirely → done fewer times (dirty flag, run less often) → done on fewer objects (spatial grid) → stop allocating (pool) → rearrange the data (packed array, hot/cold split). [R for the ordering]
5. Measure the same scene again. If there is no significant change, revert, because optimised code is always more rigid.

Always keep performance in mind, but leave low-level optimisation that locks in assumptions as late as possible (Nystrom, Architecture). Making a fun game fast is hard, but still easier than making a fast game fun.

## Step 4. Check the feedback loop
For each thing the game's makers adjust often, ask Victor's yes/no question (52:03): after a change, do you see its effect right away? If not, fix the tool before adding content. Read `references/simple-tools.md` when building tools for tuning, previewing or rewinding, or when considering another library or intermediate layer.

Cheap starting points: move numbers into an asset that can be edited during Play; draw a gizmo from the game's own simulation function; add a shortcut key straight into the situation you need to test. [R]

## Step 5. Change in small beats
1. Preserve the old behaviour: write tests for the pure logic, or record an input sequence to compare before and after.
2. Extract one domain, run it, and only then extract the next. Do not refactor and add features at the same time.
3. Delete the old path as soon as the new one works. Two ways of doing something side by side are worse than one bad way. [R]
4. Ready-made skeleton code, test-compiled: `references/csharp-samples.md`. Read it when you start writing code for the chosen pattern, and take only the section you need.

### Throwaway code
An idea prototype is allowed to be sloppy, provided it really does get thrown away. Nystrom warns about the manager who sees a working prototype and asks for it to be tidied up a bit into the real thing; his trick is to write it in a different language so that a rewrite is unavoidable. In Unity: put it in a `Proto/` folder or scene with its own assembly that the main code cannot reference [R]. If you know for certain it must be kept, write it properly from the start.

## Output template for advice or review
```
Conclusion: <one sentence: what to do, or "leave it as is">
Evidence: <file:line, and the change/measurement showing where it hurts>
Proposal: <pattern or ordinary approach>; makes cheaper: <specific change>
Cost: <what extra must be read, what is lost>
Ruled out: <the simpler option and why it is not enough>
Built into the engine: <used / not used because ...>
Steps: 1... 2... 3...
Verification: <test, ms before/after, or check>
Remove when: <sign that this pattern is no longer worth it>
```
Shortened example:
> Conclusion: replace the 4 flags in `Player.cs` with one `enum`; the State pattern is not needed yet.
> Evidence: `isDiving`, added last week, caused a mid-air jump bug; 3 of the 16 flag combinations are meaningful.
> Cost: handling must be grouped by state instead of by button.
> Ruled out: a class per state, because no state has its own data yet.
> Remove when: a charge attack needs its own timer and one shared `stateTime` is no longer enough; move up to State then.

## Common mistakes
- **Proposing the whole pattern catalogue.** Pick the one spot that hurts most. Many-layered architecture makes the reader dig a long way before finding the code that does the work.
- **"Avoiding singletons" and then replacing them with a global service locator.** It is still global state, and the dependencies are even harder to see. Try passing parameters first.
- **Using events for all communication.** Within one feature, a direct call is easier to trace. Events suit blocks that are almost unrelated.
- **Forgetting to unsubscribe.** It leaks even with a GC: a closed UI keeps receiving messages and playing sounds.
- **Blaming virtual calls.** They are usually negligible outside a hot loop. Look for allocations and cache misses first, and only after measuring.
- **Writing per-instance state into a shared ScriptableObject.** Every enemy changes at once, and in the Editor the change even sticks after leaving Play. [R]
- **Putting up with a broken system because "we ship in five months anyway".** Blow (54:31-55:31) argues that it always takes longer than expected, possibly because of that very system. This is his experience, not data; estimate the weeks lost to bugs against the weeks needed to rewrite.
- **Using Unity 6 syntax in a 2021/2022 project.** `linearVelocity` and `Awaitable` do not exist in 2022.3. Check the version first. [R]

## When the sources pull in different directions
- **Flexible or fast:** Nystrom keeps code flexible until the design settles, then strips out abstraction. Micro Mages (40 KB) had a hard ceiling, so its budget was set from the start. Inferred rule: hard, non-negotiable ceiling → budget first; soft ceiling → flexibility first.
- **Abstraction:** Nystrom treats it as a risky investment. Blow stresses the capability lost when you no longer know what happens underneath. Using an engine is still reasonable, as long as you know enough to explain the numbers in the profiler.
- **Tools:** Victor wants every change to show immediately; Blow dislikes adding layers of complexity. Choose a small tool that reuses the game's own functions; do not build a new system.

## Accompanying documents
- `references/symptoms-to-patterns.md`: each pattern, its test, its cost, its Unity equivalent.
- `references/game-loop.md`: timestep, update order, adding/removing while iterating, determinism.
- `references/performance.md`: cache, pool, dirty flag, spatial partitioning.
- `references/tight-budgets.md`: setting budgets and compressing content the Micro Mages way; for game jams, web, mobile, PICO-8.
- `references/simple-tools.md`: instant feedback, tools for designers, complexity checks.
- `references/csharp-samples.md`: C# skeleton code.
- `references/sources.md`: sources, plus two books NOT read (AI, simulation) that serve only as pointers.

**Citation codes in parentheses** (abbreviated names, article numbers, minute marks) are for verification and are explained in `references/sources.md`. Do not copy the codes into your answer; when a source should be cited, name the author or the work.
