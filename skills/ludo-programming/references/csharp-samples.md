# C#/Unity code samples

All the code here was written by the skill author for C# 9 (Unity 2021.3 / 2022.3), not taken from the book. The pattern ideas follow Nystrom and Victor; the implementation and Unity notes are the author's own knowledge.
The code has been compiled against the Unity 2022.3 libraries; the pure logic (sections 1, 3, 4, 7, 8, 9, 11) has been run outside Unity. The MonoBehaviours have not been run in the Editor. Adapt names and types to the project, and do not paste in the whole set. In Unity, put each MonoBehaviour and ScriptableObject in its own file named after the class.

Contents: 1 Fixed step · 2 Input and FixedUpdate · 3 State machine with a stack · 4 Commands with undo · 5 Data types with inheritance · 6 Events · 7 Merging sound requests · 8 Packed array · 9 Spatial grid · 10 Unity's pool · 11 Jump trajectory preview

## 1. Fixed step, free rendering (only when you own the loop)
Unity already does this with `FixedUpdate`. Use the class below only for a separate simulation: a server, rollback, a game written in plain .NET.
```csharp
using System;

public sealed class FixedStepper
{
    readonly double step;
    readonly int maxStepsPerFrame;
    double debt;

    public FixedStepper(double stepSeconds, int maxStepsPerFrame)
    {
        if (stepSeconds <= 0 || maxStepsPerFrame < 1) throw new ArgumentOutOfRangeException();
        step = stepSeconds;
        this.maxStepsPerFrame = maxStepsPerFrame;
    }

    // Time dropped because the machine could not keep up. Log this number: it tells you the game is slowing down.
    public double DroppedSeconds { get; private set; }

    // 0..1: position between the step just finished and the next one, used when rendering.
    public float Alpha => (float)Math.Clamp(debt / step, 0.0, 1.0);

    // Returns the number of simulation steps to run this frame.
    public int Advance(double realDelta)
    {
        debt += Math.Max(0.0, realDelta);
        int due = (int)(debt / step);
        int run = Math.Min(due, maxStepsPerFrame);
        DroppedSeconds += (due - run) * step;
        debt = Math.Max(0.0, debt - due * step);
        return run;
    }
}
```

## 2. Catch buttons in Update, consume them in FixedUpdate
Why: one frame can contain 0, 1 or many `FixedUpdate` calls, so reading `GetButtonDown` in `FixedUpdate` will sometimes lose or double a press.
```csharp
using UnityEngine;

[RequireComponent(typeof(Rigidbody2D))]
public sealed class PlayerJump : MonoBehaviour
{
    [SerializeField] float jumpSpeed = 12f;
    [SerializeField] float bufferSeconds = 0.1f;  // pressed early, before landing
    [SerializeField] float coyoteSeconds = 0.08f; // pressed late, just after leaving the ledge
    [SerializeField] LayerMask ground;
    [SerializeField] Transform feet;
    [SerializeField] float feetRadius = 0.1f;

    Rigidbody2D body;
    float bufferLeft, coyoteLeft, refillLock;

    void Awake() => body = GetComponent<Rigidbody2D>();

    void Update()
    {
        if (Time.timeScale == 0f) return; // presses made while paused are not saved up
        if (Input.GetButtonDown("Jump")) bufferLeft = bufferSeconds;
    }

    void FixedUpdate()
    {
        float dt = Time.fixedDeltaTime;
        bool grounded = Physics2D.OverlapCircle(feet.position, feetRadius, ground);
        // Right after a jump the feet still touch the ground check: wait, or one press could give two jumps.
        // A timer, not "velocity.y <= 0", so jumping still works while running uphill or riding a lift.
        if (grounded && refillLock <= 0f) coyoteLeft = coyoteSeconds;
        bool jump = bufferLeft > 0f && coyoteLeft > 0f;
        bufferLeft -= dt;
        coyoteLeft -= dt;
        refillLock -= dt;
        if (!jump) return;

        bufferLeft = coyoteLeft = 0f; // one press gives only one jump
        refillLock = 0.1f;
        body.velocity = new Vector2(body.velocity.x, jumpSpeed); // Unity 6: linearVelocity
    }
}
```

## 3. State machine with enter/exit and a stack
Move up to this level only when `enum` + `switch` has become too tight: states have their own data, or you need to return to the previous state. State changes are queued and applied only before or after the current state runs its `Tick`, so the running state is not removed midway.
```csharp
using System.Collections.Generic;

public abstract class State<T>
{
    public virtual void Enter(T owner) { }
    public virtual void Exit(T owner) { }
    public virtual void Pause(T owner) { }
    public virtual void Resume(T owner) { }
    public abstract void Tick(T owner, StateMachine<T> machine, float dt);
}

public sealed class StateMachine<T>
{
    enum Op { Push, Pop }

    readonly T owner;
    readonly Stack<State<T>> stack = new Stack<State<T>>();
    readonly Queue<(Op op, State<T> state)> pending = new Queue<(Op, State<T>)>();
    State<T> interrupt;

    public StateMachine(T owner, State<T> initial)
    {
        this.owner = owner;
        stack.Push(initial);
        initial.Enter(owner);
    }

    public State<T> Current => stack.Peek();

    // Drops the whole stack. Use for a full interruption: hit while firing, death, teleport.
    // Beats every unprocessed Push/Pop and takes effect before the old state can run another Tick.
    public void Reset(State<T> next) { interrupt = next; pending.Clear(); }
    // Cut in temporarily, then return: firing, opening a menu.
    public void Push(State<T> next) { if (interrupt == null) pending.Enqueue((Op.Push, next)); }
    public void Pop() { if (interrupt == null) pending.Enqueue((Op.Pop, null)); }

    public void Tick(float dt)
    {
        ApplyPending();
        Current.Tick(owner, this, dt);
        ApplyPending();
    }

    void ApplyPending()
    {
        if (interrupt != null)
        {
            State<T> next = interrupt;
            interrupt = null;
            while (stack.Count > 0) stack.Pop().Exit(owner);
            stack.Push(next);
            next.Enter(owner);
            return;
        }
        // Process only the requests present right now; any that Enter adds wait for the next pass, to avoid an infinite loop.
        for (int n = pending.Count; n > 0; n--) Apply(pending.Dequeue());
    }

    void Apply((Op op, State<T> state) change)
    {
        switch (change.op)
        {
            case Op.Push:
                stack.Peek().Pause(owner);
                stack.Push(change.state);
                change.state.Enter(owner);
                break;
            case Op.Pop:
                if (stack.Count == 1) return; // the root state always remains
                stack.Pop().Exit(owner);
                stack.Peek().Resume(owner);
                break;
        }
    }
}
```
If a state has its own fields (charge time), each character needs its own instance; sharing one instance breaks as soon as there is a second player (Nystrom, State).

## 4. Commands with undo/redo
```csharp
using System.Collections.Generic;

public interface IUndoable
{
    bool Do();   // returns false if the move is invalid; in that case it must not change any state
    void Undo();
}

public sealed class History
{
    readonly List<IUndoable> items = new List<IUndoable>();
    int done; // number of commands currently in effect

    public bool Run(IUndoable command)
    {
        if (!command.Do()) return false;
        items.RemoveRange(done, items.Count - done); // starting a new branch discards the old redo entries
        items.Add(command);
        done++;
        return true;
    }

    public bool Undo()
    {
        if (done == 0) return false;
        items[--done].Undo();
        return true;
    }

    public bool Redo()
    {
        if (done == items.Count || !items[done].Do()) return false;
        done++;
        return true;
    }
}
```
A command must record everything it changes (the player AND the crate that was pushed), only the changed part and not a snapshot of the whole world. Test: run N random commands, undo N times, and the state must match the original.

## 5. Data types with inheritance (Type Object using ScriptableObject)
Use explicit override flags instead of a "0 means inherit" convention, because 0 may be a real value.
```csharp
using UnityEngine;

[CreateAssetMenu(menuName = "Game/Enemy Type")]
public sealed class EnemyType : ScriptableObject
{
    [SerializeField] EnemyType parent;
    [SerializeField] bool overrideHealth;
    [SerializeField, Min(1)] int health = 10;
    [SerializeField] bool overrideSpeed;
    [SerializeField, Min(0f)] float speed = 2f;

    public int MaxHealth => overrideHealth || parent == null ? health : parent.MaxHealth;
    public float Speed => overrideSpeed || parent == null ? speed : parent.Speed;

    void OnValidate()
    {
        int guard = 0;
        for (EnemyType p = parent; p != null; p = p.parent)
        {
            if (p != this && ++guard < 32) continue;
            Debug.LogError($"{name}: inheritance chain contains a cycle, parent removed.", this);
            parent = null;
            return;
        }
    }
}

public sealed class Enemy : MonoBehaviour
{
    [SerializeField] EnemyType type;
    int health; // per-instance state lives in Enemy, NOT written to the shared asset

    void OnEnable() => health = type.MaxHealth;

    public void Hit(int damage)
    {
        health -= damage;
        if (health <= 0) gameObject.SetActive(false);
    }
}
```

## 6. Events: subscribe and unsubscribe in pairs
```csharp
using System;
using UnityEngine;

public sealed class Health : MonoBehaviour
{
    [SerializeField] int max = 10;
    public int Max => max;
    public int Current { get; private set; }
    public event Action<Health> Changed;

    void Awake() => Current = max;

    public void Damage(int amount)
    {
        int next = Mathf.Clamp(Current - amount, 0, max);
        if (next == Current) return;
        Current = next;
        Changed?.Invoke(this);
    }
}

public sealed class HealthBar : MonoBehaviour
{
    [SerializeField] Health target;
    [SerializeField] RectTransform fill;

    void OnEnable()
    {
        target.Changed += Refresh;
        Refresh(target); // catch up on changes made while the health bar was hidden
    }

    void OnDisable()
    {
        if (target != null) target.Changed -= Refresh;
    }

    void Refresh(Health h) => fill.localScale = new Vector3((float)h.Current / h.Max, 1f, 1f);
}
```

## 7. Merging sound requests within a frame
A plain array is enough when everything is processed at the end of the frame; a ring buffer is needed only when you take out part at a time (Nystrom, Event Queue).
```csharp
using System;

public sealed class SoundBatch
{
    public struct Request { public int Id; public float Volume; }

    readonly Request[] items;
    int count;

    public SoundBatch(int capacity) => items = new Request[capacity];

    public void Add(int id, float volume)
    {
        int quietest = 0;
        for (int i = 0; i < count; i++)
        {
            if (items[i].Id == id) // duplicate sound: keep the louder volume, do not add them up
            {
                items[i].Volume = Math.Max(items[i].Volume, volume);
                return;
            }
            if (items[i].Volume < items[quietest].Volume) quietest = i;
        }

        var request = new Request { Id = id, Volume = volume };
        if (count < items.Length) items[count++] = request;
        else if (volume > items[quietest].Volume) items[quietest] = request;
    }

    // Call once in LateUpdate. Pass a delegate cached in a field so nothing is allocated each frame.
    public void Flush(Action<Request> play)
    {
        int n = count;
        count = 0;
        for (int i = 0; i < n; i++) play(items[i]);
    }
}
```

## 8. Packed array: live elements always at the front
```csharp
using System;

public sealed class PackedArray<T> where T : struct
{
    readonly T[] items;
    public int Count { get; private set; }

    public PackedArray(int capacity) => items = new T[capacity];

    public Span<T> Alive => items.AsSpan(0, Count);

    public bool TryAdd(in T item)
    {
        if (Count == items.Length) return false; // the caller decides: skip, replace an old one, or raise an error
        items[Count++] = item;
        return true;
    }

    // Moves the last element into the gap. Old order and indices are no longer valid.
    public void RemoveAt(int index)
    {
        if ((uint)index >= (uint)Count) throw new ArgumentOutOfRangeException(nameof(index));
        items[index] = items[--Count];
        items[Count] = default; // release references so the GC can collect them
    }
}

public struct Bullet
{
    public float X, Y, VX, VY, Life;

    public static void Step(PackedArray<Bullet> bullets, float dt)
    {
        // Go backwards: the element moved into the gap is one that has already been updated.
        for (int i = bullets.Count - 1; i >= 0; i--)
        {
            ref Bullet b = ref bullets.Alive[i];
            b.X += b.VX * dt;
            b.Y += b.VY * dt;
            b.Life -= dt;
            if (b.Life <= 0f) bullets.RemoveAt(i);
        }
    }
}
```

## 9. Spatial grid, rebuilt every step
Rebuilding everything is simpler than tracking each change of cell. Switch to partial updates only when measurement shows the rebuild is significant. Starting cell size: equal to the most common query radius (author's own experience), then measure.
```csharp
using System;
using System.Collections.Generic;

public sealed class SpatialGrid
{
    struct Entry { public int Id; public float X, Y; }

    readonly float cell;
    readonly Dictionary<(int, int), List<Entry>> cells = new Dictionary<(int, int), List<Entry>>();

    public SpatialGrid(float cellSize)
    {
        if (cellSize <= 0f) throw new ArgumentOutOfRangeException(nameof(cellSize));
        cell = cellSize;
    }

    // Floor rather than an int cast: a cast merges the two cells around the origin.
    int Cell(float v) => (int)Math.Floor(v / cell);

    public void Clear()
    {
        foreach (var list in cells.Values) list.Clear(); // keep the Lists so nothing is allocated each frame
    }

    public void Add(int id, float x, float y)
    {
        var key = (Cell(x), Cell(y));
        if (!cells.TryGetValue(key, out var list)) cells[key] = list = new List<Entry>();
        list.Add(new Entry { Id = id, X = x, Y = y });
    }

    // Scans every cell touching the bounding square, so a radius larger than the cell size still works.
    public void Query(float x, float y, float radius, List<int> results)
    {
        results.Clear();
        float r2 = radius * radius;
        for (int cx = Cell(x - radius); cx <= Cell(x + radius); cx++)
        for (int cy = Cell(y - radius); cy <= Cell(y + radius); cy++)
        {
            if (!cells.TryGetValue((cx, cy), out var list)) continue;
            foreach (Entry e in list)
            {
                float dx = e.X - x, dy = e.Y - y;
                if (dx * dx + dy * dy <= r2) results.Add(e.Id);
            }
        }
    }
}
```
An open world should remove cells that have been empty for a long time, or the dictionary only grows.

## 10. Unity's built-in pool
```csharp
using UnityEngine;
using UnityEngine.Pool;

public sealed class Projectile : MonoBehaviour
{
    [SerializeField] TrailRenderer trail;
    IObjectPool<Projectile> home;
    Vector3 velocity;
    float life;

    public void Launch(IObjectPool<Projectile> pool, Vector3 from, Vector3 speed, float seconds)
    {
        // Reset ALL state: values from the "previous life" are still here.
        home = pool;
        velocity = speed;
        life = seconds;
        transform.position = from;
        if (trail != null) trail.Clear();
    }

    void Update()
    {
        transform.position += velocity * Time.deltaTime;
        life -= Time.deltaTime;
        if (life <= 0f) Despawn();
    }

    public void Despawn()
    {
        if (home == null) return; // touching two objects in the same frame calls this twice
        var pool = home;
        home = null;
        pool.Release(this);
    }
}

public sealed class Gun : MonoBehaviour
{
    [SerializeField] Projectile prefab;
    ObjectPool<Projectile> pool;

    void Awake()
    {
        pool = new ObjectPool<Projectile>(
            createFunc: () => Instantiate(prefab),
            actionOnGet: p => p.gameObject.SetActive(true),
            actionOnRelease: p => p.gameObject.SetActive(false),
            actionOnDestroy: p => { if (p != null) Destroy(p.gameObject); },
            collectionCheck: true, defaultCapacity: 32, maxSize: 128);
    }

    void OnDestroy() => pool.Dispose();

    public void Fire(Vector3 speed) => pool.Get().Launch(pool, transform.position, speed, 3f);
}
```
`maxSize` only limits the number of objects WAITING in the pool, not the number active. For a real cap, check `pool.CountActive` before `Get`.

## 11. Preview the jump trajectory as you drag numbers (in the spirit of Victor 12:07-14:09)
The key: the game and the tool call the SAME pure step function. If you rewrite the formula for the tool, the two will drift apart.
```csharp
using System;
using System.Collections.Generic;
using UnityEngine;

[Serializable]
public struct JumpTuning
{
    public float RunSpeed, JumpSpeed, RiseGravity, FallGravity;
}

[Serializable]
public struct JumpInput { public float Move; public bool JumpPressed; }

public struct JumpBody { public float X, Y, VY; public bool Grounded; }

public static class JumpSim
{
    public static JumpBody Step(JumpBody b, JumpInput input, in JumpTuning t, float dt)
    {
        if (b.Grounded && input.JumpPressed) { b.VY = t.JumpSpeed; b.Grounded = false; }
        if (!b.Grounded)
        {
            b.VY -= (b.VY > 0f ? t.RiseGravity : t.FallGravity) * dt;
            b.Y += b.VY * dt;
            if (b.Y <= 0f) { b.Y = 0f; b.VY = 0f; b.Grounded = true; }
        }
        b.X += input.Move * t.RunSpeed * dt;
        return b;
    }

    // Reruns the exact recorded button sequence with the new set of numbers.
    public static void Replay(IReadOnlyList<JumpInput> inputs, in JumpTuning t, float dt, List<JumpBody> path)
    {
        path.Clear();
        var b = new JumpBody { Grounded = true };
        path.Add(b);
        for (int i = 0; i < inputs.Count; i++) path.Add(b = Step(b, inputs[i], t, dt));
    }
}

public sealed class JumpLab : MonoBehaviour
{
    [SerializeField] JumpTuning tuning = new JumpTuning { RunSpeed = 6, JumpSpeed = 12, RiseGravity = 30, FallGravity = 50 };
    [SerializeField] JumpTuning baseline = new JumpTuning { RunSpeed = 6, JumpSpeed = 12, RiseGravity = 30, FallGravity = 50 };
    [SerializeField] List<JumpInput> recorded = new List<JumpInput>();
    readonly List<JumpBody> path = new List<JumpBody>();

    [ContextMenu("Sample button sequence: run and jump for 1 second")]
    void FillSample()
    {
        recorded.Clear();
        for (int i = 0; i < 50; i++) recorded.Add(new JumpInput { Move = 1f, JumpPressed = i == 5 });
    }

    // Unity redraws when a number in the Inspector changes, so dragging a number moves the trajectory.
    void OnDrawGizmosSelected()
    {
        Draw(baseline, Color.gray);  // old version for comparison
        Draw(tuning, Color.yellow);
    }

    void Draw(in JumpTuning t, Color color)
    {
        JumpSim.Replay(recorded, t, Time.fixedDeltaTime, path);
        Gizmos.color = color;
        for (int i = 1; i < path.Count; i++)
            Gizmos.DrawLine(transform.position + new Vector3(path[i - 1].X, path[i - 1].Y),
                            transform.position + new Vector3(path[i].X, path[i].Y));
    }
}
```
This version assumes flat ground. To see whether the jump really gets through a gap, put collision into the same `Step` function; Unity's Rigidbody physics cannot rewind individual objects like that, so it has to be simulated in a separate PhysicsScene.
