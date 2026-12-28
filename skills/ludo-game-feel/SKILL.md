---
name: ludo-game-feel
description: >-
  Design and fix game feel: controls, juice, screenshake, hitstop, camera, feedback sound,
  in-game HUD/UI (diegetic, spatial, meta), affordances, and accessibility for colorblind and
  low-vision players. Use when the user says a game feels "flat", "stiff" or "not punchy", or that
  shooting, jumping or hitting has no impact; wants more juice or polish; asks where to put health,
  ammo or the map, or "should I remove the HUD?"; players don't know what they can interact with or
  keep pressing the wrong thing; asks about HUD arrows, minimaps or objective markers; needs to pick
  colors, text size or subtitles; or wants the feedback code of an action, platformer, puzzle or cozy
  game reviewed. Not for attack rules, enemies, bosses or health systems (ludo-combat); stats
  (ludo-balance); guiding players through space (ludo-level-design); running playtests (ludo-playtest).
---

# Control feel, feedback and interface

The job of this skill: turn "it doesn't feel good yet" into an ordered list of changes, with starting parameters and a way to check them. Do not answer with advice like "add effects"; say what to add, to which event, how strong, and whether it can be turned off.

Reply in the user's language.

## Which file to read

| Situation | Read |
|---|---|
| Movement or jump feels stiff, floaty, late or unresponsive | `references/juice.md` section 3b (values, formula, order) |
| The game is flat, needs juice, camera, hitstop, sound; needs pseudocode | `references/juice.md` |
| Choosing where information goes, dropping or keeping the HUD, affordances, guidance, damage and health feedback | `references/hud-and-ui-space.md` |
| Players make input mistakes, rules are hard to remember, board game UI, card layout | `references/learnable-ui.md` |
| Colour, symbols, text size, subtitles, contrast, sound for people with poor sight | `references/visual-accessibility.md` |
| You need to trace a source, or want to know which parts rest only on an introduction page | `references/sources.md` |

## Step 1. Ask, at most four questions

Skip any question that the code or the description already answers. If the user only wants to know what to fix first, or you cannot ask, answer on stated assumptions and put the questions last.

1. What is the main verb the player performs every second (shoot, jump, place bricks, fish)? Everything after this serves that verb.
2. Target feeling: heavy, fast, chaotic, precise, or gentle? A gentle game needs small feedback, not no feedback.
3. Screen and input device: distant TV, computer, phone; gamepad, mouse, touch?
4. Does the game lean towards competition or towards a fictional world? This question decides the HUD.

If there is a project: find the input handling function, the collision or damage function, the camera, and where sounds are played before proposing anything. Note which feedback already exists.

## Step 2. Find the cause before prescribing

Use the empty room test: remove score, story, music and levels; only the character and the main verb remain. Do you still want to play around with it? (Brown, Game Feel, about 1:00). Super Mario 64 tuned its movement first and its levels later.

| Symptom | Cause | What to do |
|---|---|---|
| The empty room is already boring, the character is sluggish or slippery | Controls | Fix lost or late input first, then gravity and jump curve, then acceleration and friction (`references/juice.md` section 3b). No effects yet |
| Controls are fine but actions have no force | Feedback | The matrix in Step 3 |
| Enemies are spongy and take forever to die, there is little to do | Core parameters | Lower enemy health, raise fire rate, add enemies (Nijman 9:00-10:00). Hand over to ludo-combat |
| Feels good but meaningless, mashing one button forever | No cost or risk | Give a reason NOT to press, add the possibility of losing (Nijman 17:00, 28:00) |
| Players press the wrong thing, do not know what to do | Interface | Step 5 |
| Visual clutter, dizziness | Overdose | Step 4 |

Do not use juice to hide the first cause: effects only amplify what is already there.

## Step 3. Build the event and channel matrix

List every event the player causes or suffers, then fill in the channels. An empty cell on an important event is work to do; every row being full is a sign of overdose.

| Event | Frequency | Visual on the object | Particles/marks | Sound | Camera | Time | Gamepad rumble |
|---|---|---|---|---|---|---|---|
| Shoot | very high | muzzle flash, gun recoil | shell casings | short, low | kick opposite to the shot | none | light |
| Hit | high | white flash, knocked back a few pixels | sparks at the contact point | different from the gunshot | small shake | extremely short freeze | light |
| Kill enemy | medium | death animation | corpse stays | its own | medium shake | longer freeze | medium |
| Get hurt | low | flash, pose change | depends on the world | highest priority | show direction | depends | strong |

Allocation principle (inference by the skill, built from the examples in the sources): intensity is inversely proportional to frequency. If an event that happens ten times a second shakes at full strength, the boss kill has nowhere left to go.

Order of work, cheap and valuable first:
1. Sound for the main event. Jonasson and Purho consider this the most effective investment (7:00-9:00).
2. Flash, knockback, an effect at the contact point.
3. Easing for everything that currently snaps from one state to another.
4. Camera: soft follow, look towards the action.
5. Hitstop, and only then screenshake.
6. Marks that stay: corpses, shell casings, scorch marks.

After each step, play again. Starting parameters and pseudocode are in `references/juice.md`.

## Step 4. Settle the dose

- Ask "what is this game about?", then double only that. Shooting: gun recoil, camera shake. Precise jumping: keep the camera still so the player can judge the landing (Brown, Game Feel, 4:00).
- The person making the game is the worst judge of the dose. Vlambeer gradually got used to its own screenshake, then had to add an option to turn it off in Nuclear Throne because some people felt sick (Nijman 32:00).
- Always include a screenshake slider that goes down to 0; full-screen flashes and blur should have a switch too (the second half is inference by the skill).
- All important information must survive with shake, flash and sound turned off. Juice is an extra layer, not the only channel.
- Gentle games (cozy, iyashikei): replace force with softness: long easing, quiet sounds, few interruptions. Before each decision ask: how will the player feel?

Where the sources argue: Jonasson and Purho say juice always makes a game better and there are never too many particles; Nijman says even puzzle games should shake. Brown sets a limit: amplify only the focus. The nausea in Vlambeer's own case favours Brown. Default to Brown, experiment like Nijman.

## Step 5. Decide the interface

For each piece of information, go in this order:

1. Is it needed for a decision? If not, remove it.
2. Is it needed all the time or only when relevant? If only when relevant, show it and then hide it.
3. Must it be exact and fast (playing against people, fine-grained numbers)? Use an overlay or an element in 3D space outside the fiction.
4. Does it belong to the character's body (pain, fatigue, speed, height)? Use meta-perception: screen edges, heartbeat, wind noise.
5. Is it a position or a direction? Put it in the space: glowing outlines, objects in a stand-out colour, traces, directional sound.
6. Does the fictional world have a plausible excuse (helmet, hologram, watch)? Consider diegetic, then recheck reading speed.

Do not drop the HUD just "for immersion". In Fagerholt and Lorentzon's tests, players did not see UI lying outside the game world as a problem; they were annoyed by information that was vague, inconsistent, or held their hand too much. Details in `references/hud-and-ui-space.md`.

For actions required to progress: they must stand out. For optional actions: they can be left to discover.

## Step 6. Review visual accessibility

Minimum before reporting done:
- [ ] No information is distinguished by colour alone; it can still be told apart in a black-and-white screenshot.
- [ ] Checked through deuteranopia, protanopia and tritanopia filters.
- [ ] UI text at 28 px or more, subtitles at 46 px or more for console games (Brown 8:12; the source does not state the base resolution).
- [ ] Subtitles have an outline, shadow or background box.
- [ ] Separate volumes for music, effects and dialogue.
- [ ] Looked at from the real playing distance.

## Output template

```
DIAGNOSIS
Main verb: ...   Target feeling: ...   Empty room: pass / not yet, because ...
Main cause: controls | feedback | core parameters | no cost or risk | interface | overdose

CHANGES (ranked by benefit/effort)
# | Event | Change | First value to try | Range to try | File/function | Can be turned off?
1 | enemy hit | white flash + knockback | 1-2 frames; 4 px | 2-10 px | Enemy.TakeDamage | -

NOT DOING, and why: ...

HUD (if any)
Information | Decision it serves | Type (6 types) | When shown | Backup channel

CHECKS
- A/B in the same room, toggle each change, ask someone who has played neither version
- Sound off / shake off / black and white: is it still clear what is happening?
```

State clearly which parameters come from a source and which are starting points you set.

That template is for a full pass. For "what do I fix first?", give one short table of changes in order, one two-minute test that tells the causes apart, and one thing to do today.

## Short examples

"The jump in my platformer feels stiff." Do not suggest screenshake. Run the empty room test and log button presses against takeoffs. If presses are lost or late, fix input reading, then add a jump buffer and a late jump after leaving the ledge (Celeste does the latter, according to the Celeste page on Ludo Lab). If every press works but it still feels wrong, tune the jump curve, variable height, ground and air acceleration. Only then add landing dust and a light squash and stretch; keep the camera calm.

"My 2D shooter doesn't feel punchy." A lower and louder gunshot, bigger and faster bullets, muzzle flash, hit flash and knockback, hitstop of around 20 ms, camera looking towards the aim direction. Then ask: does the player have any reason to stop shooting?

## Common mistakes

- Bullets as small as real bullets. In a game, bullets should be oversized so they can be read (Nijman 10:00).
- The camera puts the character in the centre while the character shoots forwards.
- Programmers sink into writing a perfect particle system and then never use it (Jonasson and Purho, about 10:00). Use what exists.
- Painting interactive objects red while the scenery also has red things: players conclude that the interaction does not exist (the Mirror's Edge test).
- A button prompt that only appears when standing right next to the object, while players never get close (the windows in Resident Evil 5).
- A full-screen colour filter instead of a customisable palette. Worse: a colorblindness simulation filter wrongly labelled as an aid (Doom).
- Explaining confusing rules in a manual instead of fixing the interface.
- Reporting "juice added" without letting anyone outside the team play. Hand over to ludo-playtest.

**Citation codes in brackets** (abbreviated name, article number, timestamp) are there for verification and are explained in `references/sources.md`. Do not copy the codes into your answer; when you need to credit a source, name the author or the work.
