# Loop, time, update order

Source: Nystrom, chapters Game Loop, Update Method, Double Buffer. [R] is the skill author's own knowledge, including every Unity default value.

## Choosing a timestep

| Type | Gains | Loses | Use when |
|---|---|---|---|
| Run flat out, no synchronisation | Simplest | Game speed depends on the machine | Almost never |
| Fixed step, wait out the rest of the frame | Simple, saves battery | On a slow machine the game runs slowly | Hardware known in advance, light game |
| Variable step | Adapts by itself | Not deterministic; physics and networking break easily | Effects, UI, camera |
| Fixed update, free rendering | Stable and smooth | More complex, needs interpolation | Default for gameplay with physics |

Why a variable step is dangerous: a machine taking 50 steps and one taking 5 add floating-point numbers a different number of times, so their errors differ; physics damping is tuned for one particular step.

**Four conditions for "fixed update, free rendering":**
1. The step must be longer than the time one update takes on the weakest machine. Otherwise, the more it catches up, the further behind it falls.
2. There is a cap on steps per frame. When it hits the cap the game slows down, which is better than hanging. Log it when that happens.
3. Pass the remainder (0 to 1) to rendering. Without it, motion judders even though the simulation is correct.
4. Extrapolating from velocity can guess wrong right after a collision; Nystrom considers this error less noticeable than judder. The alternative is to interpolate between two existing states: no wrong guesses, but the picture lags by one step [R].

## Unity [R]
- `Update` runs every frame with `Time.deltaTime`; `FixedUpdate` runs 0, 1 or several times per frame, by default every 0.02 s. `Maximum Allowed Timestep` (about 0.33 s by default) is the cap in condition 2; for action games it can be lowered.
- Instant button presses: read in `Update`, store, consume in `FixedUpdate`. Code sample section 2.
- Jittery Rigidbody: turn on `Interpolate`, and do not assign `transform.position` on an object with a Rigidbody; use `MovePosition` or velocity. Put follow cameras in `LateUpdate`.
- **"Jump doesn't register"**, check in order: the button is read in `FixedUpdate`; it is pressed early, before landing (no input buffer); it is pressed late, just after leaving the ledge (no coyote time); a stuck flag is blocking it. Log when the press is received and why it is rejected.
- `Time.timeScale = 0` stops `FixedUpdate` but `Update` keeps running: a button pressed in the menu will sit waiting and fire when play resumes, so ignore input while paused. Pause menus use `unscaledDeltaTime`.
- Smoothing with `Lerp(a, b, k * dt)` gives different results at different FPS. Use `1 - Mathf.Exp(-k * dt)` as the factor.
- Limiting FPS on mobile: `Application.targetFrameRate`; on desktop a non-zero `vSyncCount` takes priority. Locking to 30 or 60 to save battery is an option Nystrom also mentions.
- **Test:** run the same stretch of play at `targetFrameRate` 20, 60, 144. Jump height, fire rate and damage per second must be the same.

## Update order
Within a frame, an object updated later sees the NEW state of the earlier ones. Usually this is good: each step takes the world from one valid state to another. Fix it only when the order becomes visible to the player.

**Double Buffer for gameplay.** Sign: reversing the order of the list changes the result. Read from the *current* copy, write to the *next* copy, swap when every object is done. Suits cellular automata, spreading fire, crowds whose members affect each other. All four conditions must hold: the state changes incrementally; it can be read partway through; you do not want to expose the unfinished part; you do not want to wait.
- Swapping pointers: fast, but the data in the write buffer is from *two* frames ago, and nobody may hold a reference for long.
- Copying data: slower for large blocks, but the data is only one frame old.
- Cost: double the memory, reactions one frame late.

**Unity [R]:** do not rely on the `Update` order between scripts. When order matters, have one coordinating script call the others in turn; `[DefaultExecutionOrder]` should be used only for a few infrastructure classes.

## Adding and removing while iterating
- **Adding:** a new object may act in the very frame it spawned, before the player has a chance to see it. Fix the count at the start of the loop.
- **Removing:** removing an element before the current position skips an object. Iterate backwards, or mark as dead and clean up after the loop (and skip marked objects).
- **Unity [R]:** `Destroy` takes effect at the end of the frame, so a "dead" object still receives collisions during that frame. Set a dead flag and check it.

## Sleeping objects
If many objects are inactive, keep a separate list of the live ones; in exchange, the two lists must be kept in sync. If few are asleep, a flag is enough. Unity [R]: `enabled = false` takes a script out of the `Update` loop; thousands of empty `Update()` methods still cost time, so delete them, or gather them into one coordinator after measuring.

## When determinism is needed (replay, lockstep, rewind)
Minimum requirements [R, except the first line]:
- Fixed step; the same input sequence gives the same result.
- Seeded random generators, separate ones for gameplay and effects.
- Do not read the real clock, and do not rely on `Dictionary`/`HashSet` iteration order.
- Gameplay does not read state from outside the simulation; Nystrom warns that this causes desync bugs that are very hard to find.
- Floating-point results may differ between CPUs/compilers: on the same machine it is usually fine; across platforms, consider integers/fixed point.
- Unity physics does not guarantee determinism across platforms.

**Test:** hash the state every N steps, rerun the input sequence, compare hashes. The first step that differs points to the culprit.
