# Performance and data layout

Source: Nystrom, chapters Data Locality, Dirty Flag, Object Pool, Spatial Partition. [R] is the skill author's own knowledge.

## From symptom to measurement [R]

| Symptom | Measure with | Suspect first |
|---|---|---|
| Regular hitch every few seconds | Profiler, GC Alloc column | Allocation every frame |
| Hitch on the first shot/explosion/menu open | Timeline around that frame | Instantiate, asset loading, shader compilation, lazy initialisation |
| Slows down as enemies pile up | CPU against count N | N² loops, too many `Update`s |
| Slow despite little logic | GPU time, Frame Debugger | Overdraw, draw calls, post-processing |
| Slows down over minutes of play | Memory Profiler, two snapshots | Lapsed listeners, lists never cleaned up |

Measure a build on the target machine: the Editor adds its own overhead. Record the worst frame too, because averages hide hitches. N² test: double the number of enemies; if time grows about four times, it is quadratic.

## Data layout (Data Locality)
**Mechanism:** fetching one byte from RAM can cost hundreds of cycles; on each fetch, the CPU pulls in a whole cache line of about 64-128 bytes. If the data you need next sits alongside, it is almost free.
**Scale:** in Nystrom's experiment, the same computation with a different layout could differ by 50 times. That was a test on his machine; do not promise this number for a real project.

**Three techniques, in the order to try them:**
1. **Contiguous arrays per component.** Walk straight through the AI array, then the physics array, instead of jumping from entity to component.
2. **Packed array.** Keep live objects at the front by swapping on activate/deactivate; no flag or `if` needed. Cost: indices and order change, and objects cannot activate or deactivate themselves.
3. **Hot/cold split.** Data used every frame stays in the main array; data used once in a lifetime (loot dropped on death) goes elsewhere. The boundary is often blurry and easy to get lost in; do it only when the profiler points there.

**When not to use:** nothing has been measured; the bottleneck is not cache misses; the code rarely runs. A tight layout trades away interfaces and polymorphism.
**Polymorphism:** in a hot loop, avoid it entirely or split each type into its own array. Outside hot loops, use interfaces freely.
**Multithreading:** here it is the reverse: two threads writing to the same cache line hold each other back. Separate each thread's write data.

**C#/Unity [R]:**
- `class[]` is an array of references; only `struct[]` is contiguous data. `List<struct>` is contiguous too, but `list[i].x = 1` does not compile because it is a copy: use an array and `ref`.
- A large `struct` passed by value gets copied: use `in`/`ref`. Casting a struct to an interface causes boxing.
- C#'s `[,]` arrays are contiguous in memory, `[][]` are not. Iterate over the last dimension in the inner loop.
- Next step when it is still not enough: `NativeArray` + Jobs + Burst, and only then ECS.

## Object Pool
**Use when** objects are created and destroyed often, are similar in size, and allocation is slow or causes fragmentation/GC.
**When the pool runs dry, the rule must be chosen in advance per kind of object:**

| Kind | Rule |
|---|---|
| Boss, story items | Size the pool so it never runs dry |
| Particles, shell casings | Skip it; the screen is chaotic and nobody will notice |
| Sound | Replace the quietest sound playing |
| Others, with memory to spare | Let it grow, and decide when it shrinks back |

General principle: is an old object disappearing less noticeable than a new one failing to appear?

**Biggest trap:** values from a previous life. The old data is nearly right, so the bug is very hard to see. Reset everything on taking an object out; in debug builds, write garbage values on return. Clear references to other objects so the GC can collect them. For a large pool, keep a free list so taking one out is constant time instead of a scan.

**Unity [R]:** `UnityEngine.Pool.ObjectPool<T>` has existed since 2021. `collectionCheck` catches double returns in the Editor. Also reset coroutines, `Rigidbody` velocity, trails, event subscriptions and the transform's parent. A Particle System manages its own particles; what needs pooling is the GameObject that contains it. Do not pool objects spawned a few times a minute.

**Common allocations in C# [R]:** building UI strings every frame (update when the value changes), LINQ in `Update`, lambdas that capture variables, `GetComponents` returning a new array, `Physics.OverlapSphere` (use the `NonAlloc` version), `new WaitForSeconds` inside a coroutine loop.

## Dirty Flag
**Use when all hold:** recomputing is expensive; the source data changes more often than the result is needed; updating incrementally is hard.
**Quick elimination test:** can you add/subtract as you go? The total weight of an inventory only needs adding when an item goes in and subtracting when one comes out; no flag needed.
**Example of scale:** a parent-child tree of four objects all moved in one frame; computing right away on each change costs 10 operations, deferring until render costs only 4.
**Traps:**
- Miss one place that should set the flag and you are using stale numbers. Send every change through one function.
- Defer too long and the work piles up into a hitch, or is lost when the power goes. Saving the game is the typical case: save at checkpoints or on a timer.
- Granularity: a flag per cell sends exactly what changed but pays header overhead on each packet; a flag per block sends more than needed. Measure packet size.

**Unity [R]:** Transform, Canvas UI and sleeping Rigidbodies all use this idea. Changing one element makes the Canvas rebuild, so move constantly changing parts (clock, health bar) to their own Canvas.

## Spatial Partition
**Use when** you often ask "who is near here" and there are enough objects to show up in the profiler. With small N, a double loop does the job.

| Structure | Suits | Weak at |
|---|---|---|
| Uniform grid | Objects that move a lot, evenly spread, similar in size | Empty regions waste space; clustering brings back N² |
| Quadtree/octree | Large density differences, still allows adding/moving | More complex |
| BSP, k-d tree, BVH | Static geometry, built once | Moving one object may drag many others along |

Start with a grid. Notes:
- Scan neighbouring cells too: two objects in different cells can still be in range. If the range is larger than a cell, scan several rings.
- When testing pairs, look at only half of the neighbouring cells, or each pair is processed twice.
- Objects that change cell must be updated; or rebuild the whole grid each step (code sample section 9).
- Nystrom writes that adding one object to a quadtree causes at most one split. This is not true when the objects crowd into the same corner, where it has to keep splitting; always set a depth limit [R].

**Unity [R]:** `Physics2D/Physics.Overlap...` with a layer mask already has a spatial structure inside; use it first. Write your own grid when objects have no collider, the count is very large, or you need determinism. Avoid `FindGameObjectsWithTag` followed by distance comparisons every frame; compare `sqrMagnitude` instead of `Distance`.
