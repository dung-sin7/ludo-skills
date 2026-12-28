# Stealth

Source: Mark Brown, *The Year Stealth Games Got Serious* (2019), about Tenchu, Metal Gear Solid and Thief, all released in 1998. The boss example comes from *The Level Design Book*.

## The power relationship

Ken Levine describes a submarine: extremely strong when unseen, very weak when seen. That is the core. If players can still win a fight easily after being detected, stealth is just a slower way to play. If detection means instant defeat, players will reload the save. The space in between is the game.

## The framework shared by the three games

1. The level starts peacefully; enemies do not know you are there.
2. Two senses: sight and hearing. Noise depends on floor material and speed.
3. An in-between state: **suspicion**. Enemies go to look and do not shoot yet.
4. Enemies can be steered: knocking on walls, poisoned food, noise arrows.
5. Being detected is recoverable: hide long enough and things return to normal, with no need to reload or kill everyone.

State machine:

```
NORMAL --glimpse/noise--> SUSPICIOUS --clearly seen--> ALERT
SUSPICIOUS --time runs out, nothing seen--> NORMAL
ALERT --loses track--> SEARCHING --time runs out--> NORMAL
```

Splitting out the searching state is the skill's way of presenting it; the source describes enemies hunting and then giving up.

The suspicion state does two jobs: it forgives small mistakes, and it is a tool for players. If a game only has seen/not seen, this is the first thing to add.

## Information first, tension second

Players must know how safe they are. Ambiguity here is unfair, not suspenseful.

| Question | How it is shown |
|---|---|
| Can I be seen? | a gem that brightens and darkens (Thief) |
| Is anyone near, and in what state? | Ki Meter: colour and a distance number (Tenchu); guards say aloud what they are thinking (Thief) |
| Which way is it looking, and how far? | cones on the radar (Metal Gear Solid) |
| How much longer must I hide? | a countdown (Metal Gear Solid) |

The radar is jammed during an alert: losing information exactly when you are weak is an elegant punishment that needs no extra damage.

Drawing the cones in the world itself (The Swindle) saves players from staring at the corner of the screen. Choose the display channel in ludo-game-feel.

## Three directions of their own

- **Verticality** (Tenchu): grapple to the roof, observe, drop down. Arkham continues this.
- **Reading sightlines** (Metal Gear Solid): close to a puzzle about patrol rhythm.
- **Altering the space** (Thief): water puts out torches, moss softens floors, there are many ways in to the target. The freest and the most work; Brown remarks that few games follow it.

Choose one as the axis. All three at once need good AI, audio and layout; Thief's AI was badly broken until the last few months.

Rewards for not killing: Thief forbids killing on hard, and Mark of the Ninja has a separate reward. If lethal tools are much more fun than non-lethal ones, that reward becomes a punishment (inference).

## Checklist

- [ ] After being glimpsed for a moment, is there a chance to recover?
- [ ] Can players say why they were detected?
- [ ] Are there at least two ways past a guard, one of them without killing?
- [ ] Is there a real path from alert back to normal, and do playtesters use it, or do they reload?
- [ ] Is there something to do while waiting: observing, preparing, steering enemies? Merely waiting for a patrol is dead pacing.
- [ ] In a stealth game, can the boss be sneaked past? Dishonored's Daud allows it.

If testers always reload: reduce enemy strength during an alert, shorten the hunting time, or add escape tools. Do not rush to add save points (inference).
