# Symptoms, patterns, and when not to use them

Main source: Robert Nystrom, *Game Programming Patterns*, the chapter with the same name as the pattern. [R] is the skill author's own knowledge, including most of the Unity notes.

Contents: Command · Flyweight · Observer · Prototype · Singleton and its replacements · State · Bytecode · Subclass Sandbox · Type Object · Component · Event Queue · Service Locator · Easily confused pairs
(Game Loop, Update Method, Double Buffer are in `game-loop.md`; Data Locality, Dirty Flag, Object Pool, Spatial Partition are in `performance.md`.)

## Command: turn a call into something you can hold
**Signs:** you need button remapping, undo, recording and playback, a self-playing mode, or AI and player controlling the same kind of character.
**Two different forms:**
- Reusable command ("jump"), which takes the character as a parameter. It has no state, so one instance is enough.
- One-time command ("move this piece to that cell"). It keeps data for undo.

**Decisions:**
- Undo: save exactly the part that changed, do not snapshot everything. Issuing a new command after an undo discards the redo entries that follow.
- Undo lives or dies by one condition: EVERY data change goes through a command. One shortcut and the history is wrong.
- Replay: record commands frame by frame and rerun the simulation, which is cheaper than snapshotting the full state. It is only correct when the simulation is deterministic (see `game-loop.md`).
- C# has closures, so an `Action` is enough for a command with one operation. With two or more operations (do/undo), or when you need to look at the data inside, write a class.

**Do not use when** you simply call the function on the spot and have no need to hold, delay, send or reverse the call.
**Unity [R]:** for remapping, use the Input System's rebinding. Editor tools use `UnityEditor.Undo.RecordObject`. Undo inside the game (board games, puzzles) must be written yourself: code sample section 4.
**Puzzle games:** with a small state (a grid of a few hundred cells), snapshotting the whole level on each move is usually simpler and harder to get wrong than commands [R]. Compute bytes × number of moves, then choose.

## Flyweight: many copies, one shared part
**Signs:** thousands of identical objects carrying the same heavy data; or a `switch` on terrain type repeated across many functions.
**How to split:** the part that does not depend on the individual (mesh, cost of crossing a cell) is shared; the individual part (position, colour) stays with the individual. Shared objects must be immutable, because a change in one place changes it everywhere.
**Performance:** do not assume `enum` is faster. In Nystrom's measurement, flyweight was not slower and was in fact faster, and he stresses that the result depends on memory layout. Measure.
**Unity [R]:** Tilemap Tiles, `sharedMesh`, `sharedMaterial` and ScriptableObject are all flyweights. `renderer.material` creates its own copy, which easily cancels the benefit. Drawing in bulk: GPU instancing or `Graphics.RenderMeshInstanced`.

## Observer: announce without knowing who listens
**Signs:** code in one domain (physics) has to call an unrelated domain (achievements, sound).
**Deciding test:** to understand the feature, do you often have to read both the sender and the receiver? If yes, call directly. If no, use an event.
**Cost:**
- It runs synchronously: a slow listener blocks the sender.
- You cannot trace who receives by reading statically; when something breaks you must inspect the list at runtime.
- Lapsed listener: the GC cannot collect an object that is still in the list.
- Listeners must not depend on each other's order. If order matters, the two are already implicitly coupled: call directly, in order.

**Speed:** sending costs about the same as a loop of function calls, usually nothing to worry about outside a hot loop. The misconception that "events are slow" usually comes from systems with queues and allocations.
**Unity [R]:** `event Action<T>` for code, `UnityEvent` when designers need to wire things in the Inspector. Subscribe in `OnEnable`, unsubscribe in `OnDisable`, and read the state again as soon as you subscribe. A static `event` survives into the next Play session if Domain Reload is off: clear it yourself with `[RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]`.

## Prototype: cloning
Nystrom says plainly that he has not yet met a case where this pattern, in the form of a class with `clone()`, was the best choice. Where it helps is **data**: a new entry records only what differs from an existing entry. It suits bosses and unique items, which are variants of ordinary things. There is no need to build an abstract "base goblin"; use the simplest creature as the prototype.
**Unity [R]:** Prefab Variants are exactly this idea. For stats, see ScriptableObject inheritance in code sample section 5.

## Singleton and its replacements
This pattern bundles two things: *only one instance* and *anyone can reach it*. Ask which one you really need.

**Harm:** a function can no longer be understood just by reading it; newcomers easily wire physics to sound by mistake; multithreading becomes difficult; lazy initialisation can land in the middle of a fight, and loading audio for a few hundred milliseconds is a visible hitch. When you need two instances (a separate log per area), every caller has to change.

**Go in order:**
1. Does this class need to exist? If `BulletManager` only moves and checks bullets, move that into `Bullet`.
2. Pass it in as a parameter. Simplest, with dependencies in plain sight.
3. Get it from the base class (see Subclass Sandbox).
4. Piggyback on an existing global access point, for example `Game.Audio`: one global variable instead of ten.
5. Service Locator.

If you only need "exactly one instance", `assert` on creation; the whole world does not need access.
**Unity [R]:** "passing it in" means a `[SerializeField]` in the scene/prefab, or a startup script that calls `Init(...)`. `DontDestroyOnLoad` + `Instance` is acceptable for a few truly global services in a small project. Signal that it has gone too far: `Instance`s calling each other in `Awake`, with bugs that depend on order.

## State: from flags to state machines
**A ladder; climb only when the rung below is too tight:**
1. `bool`: one axis, two values.
2. `enum` + `switch`, branching on state first and only then on button. Sign you need it: many flags of which only one may be true at a time. If dash and stun need timing, share one `stateTime`, reset to 0 in **one** single `Change()` function; that function also restores gravity, colliders and counters [R]. No classes needed yet.
3. A class per state: when some states have their own data that a shared timer cannot hold, or there are many `switch` sites. Add enter/exit actions so the sprite-change code is not repeated on every arrow.
4. Two parallel machines: what is being done × what is being held. n × m becomes n + m. The most common case: movement × attack. Write out a "who cancels whom" table (do stun, dash and climb interrupt an attack?) before coding [R]. In the few places where the two machines interact, just use `if`.
5. Hierarchy: standing, walking and running all handle jump and duck in an "on the ground" parent state.
6. Stack: insert an action, then go back. Remember an escape route for being interrupted midway, or it will return to a state that no longer makes sense [R].

**Do not use when** AI behaviour must choose by goal or make plans: state machines bloat very quickly. Nystrom points to behavior trees and planners but does not teach them; see `sources.md`.
**Best fit when** there are a few discrete states reacting to a sequence of events: character control, menus, network protocols.
**Unity [R]:** the Animator has layers (parallel) and sub-state machines (hierarchy). Keep the game rules in code and let the Animator only present; if both decide the state, they will drift apart. Coroutines are handy for linear sequences, but interrupting one midway easily leaves a half-finished state.

## Bytecode: behaviour as data
Nystrom calls this the most complex pattern in the book. **Consider it only when all three hold:** there are many behaviours to define; the game's language does not fit (too low-level, too slow to iterate, or isolation is needed because of mods); there is someone to build the authoring tool.
**The bill people forget:** you need an authoring tool (a graphical one can block invalid actions as they are made), you lose the debugger, and a "tiny" language always grows.
**Order to try [R]:** ScriptableObject with a list of composable effects → Lua or another existing embedded language → build your own VM.
**If you still build your own:** a stack machine, one value type (if you need more, a tagged union), stack overflow checks, a limit on instructions per run. Bytecode supplied by players can be malicious; always validate it.
Do not use it for hot code: it is slower than ordinary code.

## Subclass Sandbox: the base class supplies the toolkit
**Signs:** dozens of abilities, each with its own logic, all playing sounds, spawning particles, pushing the character.
**Form:** the base class has one abstract method (`Activate`) and `protected` operations. Subclasses use only those operations and touch no other system. The inheritance tree is wide and shallow.
**What goes in the base class:** things many subclasses use, or things that change outside state. If only one or two classes use something, let them call it directly. If the base class bloats, return helper objects (`Sound`, `Fx`).
**Do not use when** abilities differ only in parameters: that is Type Object.
**Where the base class gets its services:** call `Init` through a single creation function, so that not every subclass has to pass the parameters along.
**Unity [R]:** `abstract class Ability : ScriptableObject` with an `AbilityContext` passed to `Activate` is a compact variant. Keep runtime state in the context, not in the asset.

## Type Object: a type is data
**Signs:** each enemy type is a class a few lines long; designers must ask a programmer to change health from 48 to 52.
**Form:** one `Enemy` class, one `EnemyType` class; each type is an instance of `EnemyType`.
**Decisions:**
- Single inheritance between types is usually worth doing: whoever tunes the numbers does not want to edit 50 kinds of elf. Avoid multiple inheritance.
- Look up through the parent dynamically (runtime changes show at once) or copy down at load (fast, but you lose live tuning).
- Hide the type behind `Enemy.AttackText` if it sometimes needs a situational override, for example when near death.
- Changing type at runtime (corpse to zombie) saves creating a new object, but constraints must be rechecked, such as current health not exceeding the new maximum.

**What about differing behaviour:** choose from a set of prewritten behaviours; if that set keeps growing, use Subclass Sandbox or scripts.
**Unity [R]:** ScriptableObject. The numbers are decided by ludo-balance; this skill only deals with where they live and how they are tuned.

## Component: split by domain
**Signs:** a character class thousands of lines long; changing visuals requires understanding physics; you want "visual only" and "collision only" and inheritance cannot combine them.
**Three ways to communicate, used together:**

| Way | Suits | Careful |
|---|---|---|
| Shared state in the container | Position, velocity | Implicit dependency on update order |
| Direct reference | Close pairs: animation and rendering, input and AI | Coupled, but explicit |
| Sending messages | Fire-and-forget side jobs: collision sounds | Message loops |

**Do not use when** there is no problem yet: every object becomes a cluster that must be created and wired.
**Unity [R]:** it is already a component architecture, so the common mistake is splitting too finely. Sign of over-splitting: three components that always travel together, always `GetComponent` each other, and no object uses one alone → merge them. `[RequireComponent]` guarantees presence; cache `GetComponent` results in `Awake`. Separate the deciding part (`IInputSource`) from the executing part and you immediately get demo mode, test bots and replay.
**ECS/DOTS [R]:** consider it only when you have measured a CPU bottleneck across thousands of objects of the same kind; Burst + Jobs on arrays is usually a smaller step worth trying first.

## Event Queue: decouple in time
**Test:** you only need not to know who the receiver is → Observer. You need to delay, merge, drop, or handle on another thread → queue.
**Standard example, audio:** a synchronous call hitches when it has to load; two enemies hit in the same frame play two identical sounds that add up too loud; with too many sounds they get cut arbitrarily. A queue lets you keep the loudest of the duplicates and choose priorities.
**Traps:**
- By the time a message is handled, the world has changed. It must carry enough data (enemy type, position), not a reference to a corpse that has been destroyed.
- An A→B→A loop does not overflow the stack, so it stays hidden. Avoid sending messages while handling messages, and log.
- A central queue is still a global variable. Prefer hiding it in the class that owns it (`Audio.Play`).
- If the sender needs an answer, do not use it.

**Structure:** a plain array if everything is processed each frame; a ring buffer if you take out part at a time. There must be a rule for when it is full: drop, replace, or raise an error.
**Unity [R]:** most Unity APIs can only be called on the main thread, so a `ConcurrentQueue<T>` read in `Update` is a common pattern for bringing results back from a worker thread.

## Service Locator: a directory of services
Nystrom advises using it sparingly, and trying to pass parameters first. **Suits** logging, audio: things that are ambient and do not belong in a function signature. **Does not suit** classes that are only valid at a certain moment in the frame, because anyone can call them at any time.
**Worth doing:** register an empty service (null object) as the default, to mute sound while debugging or to run with a system missing. Have it print a warning, or a forgotten registration will fail silently. Wrap it in a logging layer to turn on logs only for the area you are looking at.
**Unity [R]:** `GetComponent` is a form of locator at the object level (Nystrom mentions this too). `FindObjectOfType` is a slow locator that hides dependencies; avoid it in `Update`.

## Easily confused pairs

| Pair | Difference |
|---|---|
| State / Type Object | What it is *right now* / what kind it *is* for life |
| Flyweight / Type Object | Saving memory / organising types and letting others define them |
| Flyweight / Object Pool | Many owners sharing at the same time / many owners using it in turn |
| Observer / Event Queue | Decoupled by receiver / decoupled by time |
| Subclass Sandbox / Template Method | The child writes the procedure with the parent's tools / the parent writes the procedure and the child fills in the blanks |
