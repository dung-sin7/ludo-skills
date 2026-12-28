# Juice: catalogue of tricks, parameters, order

Contents: 1. Concepts; 2. Parameters found in the sources; 3. Motion; 3b. Movement and jump response; 4. Impact and force; 5. Time; 6. Camera; 7. Sound; 8. Particles and marks; 9. Personality; 10. Meaning and price; 11. Pixel art; 12. Gentle games; 13. Test procedure.

Timestamps mark the start of a subtitle segment and can be off by up to one minute. Nijman's talk has only machine subtitles, with many proper names wrong; the points below use the parts whose meaning is clear enough.

## 1. Concepts

- **Juice**: maximum output for minimum input. One action sets off many reactions (Jonasson and Purho 0:00-1:00). It does not have to be visuals or sound: a text game can be juicy through a surprising reply when the player tries something odd.
- **Game feel** according to Steve Swink (based only on an introduction page, the book has not been read): real-time control + simulated space + a layer of polish. Juice is only the third component, which is why it cannot rescue the first two.
- **Feedback loop** according to Nijman (4:00-6:00): the player acts, the game changes, and that change must come back to the player through image and sound. Most of the tricks below exist only to make that returning arrow clearer.

## 2. Parameters found in the sources

| Parameter | Value | Source |
|---|---|---|
| Easing, fast then slow | each frame covers 10% of the remaining distance | Jonasson and Purho 3:00-4:00 |
| Freeze on hit | around 20 milliseconds; freeze on death too | Nijman 18:00 |
| Freeze on a melee punch | hold the pose for 3 frames (Transformers: Devastation) | Brown, Combat 14:00 |
| Enemies explode at random on death | 33% | Nijman 23:00 |
| Bass boost for the gunshot | +12 dB (anecdote about a Wolfenstein game) | Nijman 22:00 |
| Enemy knockback | a few pixels | Nijman 12:00 |
| Dramatic slow motion at the end of a fight | drop to 10 frames/second | Nijman 29:00 |
| Split of effort | prototype in a few days, polish for about a year | Nijman 35:00 |

The sources give no shake amplitude, shake duration or camera lag. If you give numbers for those, label them as starting points to try.

## 3. Motion

Apply to everything that appears, disappears, or changes position, size or angle.

- Functions: ease-out is the safe default; going past the target and coming back (back/overshoot) feels lively; bounce feels like a toy.
- Tween position, rotation and scale. Add a **small random delay** to each element in a group: the same effect, but the group stops looking like one solid block (5:00).
- Squash and stretch: squash on impact, stretch with velocity; scale up at contact then shrink back; turn white at contact then return to the original colour (6:00).
- Spreading reaction: when the ball hits, every brick wiggles slightly. A cheap way to make the whole world "hear" the hit.

The 10%-per-frame formula depends on frame rate. A frame-rate independent version (added by the skill, not in the talk):

```
# equivalent to 10% per frame at 60 fps
t = 1 - pow(0.9, dt * 60)
x += (target - x) * t
```

Do not tween something the player is controlling directly if it delays the response; tween the visuals and keep the collision instant (inference).

## 3b. Movement and jump response

Everything here is the skill author's own knowledge, not from the sources. The numbers are starting points to try, not standards. Fix in this order and change one row at a time:

| Order | Change | First value | Range to try |
|---|---|---|---|
| 1 | Jump on press, not on release or after a wind-up animation. Unity: read input in `Update`, use it in `FixedUpdate` | no wait | - |
| 2 | Jump buffer: remember a press made just before landing | 0.1 s | 0.05-0.15 s |
| 2 | Coyote time: still allow a jump just after leaving the ledge | 0.08 s | 0.05-0.12 s |
| 3 | Time from the ground to the top of the jump | 0.35 s | 0.28-0.45 s |
| 3 | Gravity when falling, relative to rising | 1.6 times | 1.3-2.2 times |
| 3 | Variable height: release early while rising cuts vertical speed | to 50% | 30-60% |
| 4 | Time to reach top speed, ground / air | 0.08 / 0.12 s | 0.05-0.2 s |
| 5 | Sound, landing dust, light squash and stretch | light | can be turned off |

Do not hunt for gravity and jump speed separately. Choose the height `h` and the time to the top `t`, then: jump speed = 2h / t, rising gravity = 2h / t². With h = 3 tiles and t = 0.35 s that is about 17 tiles/s and 49 tiles/s². Keeping `h` fixed keeps ledges reachable, but the horizontal distance changes, so test the gaps again.

Rows 1 and 2 cure "I pressed jump and nothing happened". Code: `ludo-programming`, csharp-samples section 2; checklist: game-loop, "Jump doesn't register".

## 4. Impact and force

Following Nijman's chain of changes, each line is something you can toggle to compare:

1. Muzzle flash: draw the first frame of the bullet sprite as a bright circle. Very cheap (10:00).
2. Big, fast bullets.
3. A little less accuracy: each shot travels differently, so it gets less boring (11:00).
4. An effect at the point of impact, including on walls: bullets do not just "disappear".
5. Enemies flash white and change pose when hit.
6. Enemy knockback. It looks like decoration but changes the fight: enemies knocked sideways end up flanking (12:00).
7. Player recoil. It is both force and rule: shooting slows your advance, can push you into a pit, can hold you in the air (17:00).
8. The gun bounces back and trails behind the body: gives a sense of mass (19:00).

Items 6 and 7 change the rules of the game. Tell the user before adding them, and rebalance afterwards.

Melee relies on animation rhythm: a long wind-up, an extremely fast strike (dropping frames), a freeze on contact, a heavy recovery. Frame numbers and gameplay consequences are in ludo-combat, `references/melee.md`.

## 5. Time

- Freeze (sleep/hitstop): stop the game for a few milliseconds on a hit, longer on a death. Players do not notice it with their eyes but feel a heavier hit; Nijman himself says this is a guess, not research.
- God of War, Zelda and Street Fighter all freeze on hit (Brown, Game Feel 2:00-3:00).

Implementation suggestion (by the skill):

```
on_hit(kind):
  hitstop = max(hitstop, HITSTOP[kind])     # take the max, do not add up
update(real_dt):
  if hitstop > 0: hitstop -= real_dt; world_dt = 0
  else: world_dt = real_dt
  # input, UI and camera still run on real_dt; buffer button presses during the freeze
```

Why take the max: a rapid-fire gun hitting many enemies would turn into stutter if the freezes added up. In networked multiplayer: freeze only the visuals on that machine.

## 6. Camera

- Soft follow (lerp) instead of a rigid lock (14:00).
- Shift the frame towards the aim direction: the game is about what the player shoots at, not about the character (15:00). Hotline Miami pushes the camera far in the direction of view.
- Luftrausers blends several targets: the aim direction, the centre of the cluster of bullets, the water surface when flying low. The idea worth copying: the camera is part of the danger warning, not just a tracking device.
- Kick the camera opposite to the shot (25:00): it has a direction, so it is less tiring than chaotic shake; the "less tiring" part is inference.
- Screenshake: the strongest, use sparingly. It should have a peak and then decay, a hard cap, and a slider.

```
shake = min(1, shake + ADD[event])
shake = max(0, shake - DECAY * real_dt)
offset = MAX_PX * shake*shake * smooth_noise(time) * user_setting   # user_setting 0..1
```

(Pseudocode by the skill.) Squaring makes small shakes almost vanish while big ones stay strong. Shake the display camera, not the aim coordinates or any HUD that has to be read.

When to keep the camera still: jumps that need precision, reading text, long-range aiming, the player has turned shake off.

## 7. Sound

- Two circles pass through each other; add a sound at the exact moment they meet and viewers see them bounce apart. Same animation, different meaning (a demo taken from Swink's book, Jonasson and Purho 7:00-8:00). Sound defines the event, it does not just decorate it.
- Low and loud for hits with force. The 12 dB anecdote: a gun was criticised as weak, only the sound was changed, and the critics stopped complaining. It is a story being retold, so do not use it as experimental evidence; use it as a cheap test before changing damage.
- Different sounds for wall, brick and paddle. Each surface gives its own answer.
- Randomise slightly to avoid repetition; raise the pitch with the combo like Mario and Peggle (Brown, Game Feel 3:00).

## 8. Particles and marks

- Particles: smoke at the contact point, debris, trails behind fast objects, landing dust. Debris should be darker or paler than the real object so it is not mistaken for something still dangerous (Jonasson and Purho 10:00-11:00).
- Marks that stay: corpses, shell casings, smoke that fades slowly. They show that "something happened here" (Nijman 13:00, 20:00). Hotline Miami makes the player walk back past the bodies to reach the car.
- Marks also guide: corpses and bullet holes show where you have been and reduce getting lost (Fagerholt and Lorentzon, section 10.4).
- Decoration that breaks when a shot misses: even a miss has a result.
- Keep a budget: cap the number of objects that stay and merge them into the background when needed (inference).

## 9. Personality

Give an object eyes: it looks at the ball, smiles on contact, frowns when the ball falls far away. Very little work, a lot of personality (12:00-13:00). Suits light games; think twice when the tone is serious.

## 10. Meaning and price

- Every button needs a reason not to press it. If holding down fire is always right, you might as well let it fire by itself. Recoil, slower walking while shooting, and locked facing while the button is held are all small prices (Nijman 17:00, 20:00).
- It must be possible to lose. The demo full of effects stayed empty until the world hit back (28:00).

## 11. Pixel art

From the first article in Hùng Vũ's Pixel Art series:
- Keeping pixels sharp is the first priority. Mobile screens of many sizes easily stretch and ruin the image; decide early which priority wins.
- Mainstream players may read "pixelated" as "unfinished". The style must look intentional.
- The original NES: 256x240 screen, 8x8 or 8x16 sprites, a palette of 54 colours, at most 25 colours at once. Use this as a frame if you want real nostalgia.

Consequences for juice (inference): round the camera offset to game pixels, scale by whole multiples, avoid rotation and odd-sized scaling. Nijman also mentions that a smooth camera is very hard in a low-resolution game (38:00).

## 12. Gentle games

The source is only the introduction page of Keller and Neerings' thesis (2021); the full text has not been read. The framework they drew from iyashikei anime and manga: three pillars of nature, everyday life and companionship; three secondary pillars of taking it slow, being yourself, and life; pastel colours.

Translated into feedback (inference): long easing, environmental sounds that answer actions, a world that reacts with animals and plants instead of explosions and shake; no punishment for stopping.

Chris Solarski's IEE (two volumes, 2021, again only the introduction page was read) suggests working from the inside out: define the bodily state you want to cause, and only then choose mechanics, motion, shapes and sound. It can be used as an opening question: "should the player's hands and shoulders be tense or relaxed at this second?"

## 13. Test procedure

1. Every change has a flag to toggle it at run time. Nijman built his whole talk in steps to compare side by side; make a similar debug menu.
2. Go too far and then back off; that finds the threshold more easily than creeping up bit by bit.
3. Rest for a day and play again, and give it to someone unfamiliar. Authors unconsciously avoid their own bugs (33:00-34:00).
4. Ask "what just happened?" instead of "does it feel good?". A wrong answer means the feedback is broken even if it looks good.
5. When you change platform or input device, tune again from scratch; the same parameters feel different (36:00).
