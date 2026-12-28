# Melee: attack, defence, rhythm

Main source: Mark Brown, *What Makes a Good Combat System?* (2018). Timestamps mark the start of a subtitle segment. Inference is labelled.

## 1. Three phases of an attack

| Phase | What it is | Effect on the rules | Effect on feel |
|---|---|---|---|
| Anticipation | winding up | decides most of the speed; exposed during this time | the bigger the wind-up, the heavier the attack |
| Contact | deals damage | range, shape, hit area | fewer frames feel sharper; a short freeze |
| Recovery | returning to guard | the price of a miss | a long one shows that full force was used |

Reference numbers (2:00-4:00, 14:00):
- Transformers: Devastation: the light attack connects on frame 14, the heavy attack on frame 36, with a 3-frame freeze.
- Dark Souls, Black Knight Greatsword heavy attack: almost 2 seconds of wind-up, plus one or two seconds of recovery, with no cancel.

The video does not state the frame rate. At 60 fps, 14 frames is about 0.23 seconds and 36 frames is about 0.6 seconds (inference). Store attack data in seconds or state the fps.

The **player's** anticipation should be just long enough to feel the force; the **enemy's** should be exaggerated so it can be read. Same concept, opposite purposes.

## 2. Commitment or freedom

Animation cancelling is the biggest decision about flow.

| | No cancel (Dark Souls) | Cancel at any time (Bayonetta) |
|---|---|---|
| The decision happens | before the button press | continuously during the attack |
| Enemies should | show openings, wait | be aggressive, interrupt |
| Typical fault | feels sluggish, unfair | mashing still gets through |

Allowing cancels does not mean easier: when players can always escape, enemies are allowed not to wait. Conversely, invincible finisher animations (Ryse) give players breathing room and also cool the tension.

A middle option (inference): allow cancelling only the recovery, or cancelling only into a dodge at a stamina cost. Write it as a table: *from which phase of which attack, into what, at what cost*.

## 3. Stickiness and positioning

Stickiness is how much the character is pulled towards the enemy automatically. Arkham Asylum pulls from very far, so attack range is almost meaningless; Bloodborne barely pulls at all, so range, shape and position are the whole story. A fast rhythm needs a little pull. Every bit of extra pull takes away a bit of positional decision.

To reward precision: Marth in Smash deals much higher damage at the tip of the sword.

## 4. Many moves, few buttons

Devil May Cry offers a huge number of moves from one main attack button. Sources of variation, ordered from least to most memory load:
1. Context: backstabs, using nearby objects.
2. Hold the button to charge.
3. Stick direction + button: back is a launcher, forward is a lunge.
4. Rhythm: pressing just as the previous attack connects gives a bonus (Assassin's Creed, Ryse). Tests the ability to read animation.
5. Memorised button strings, with pauses. Tests memory; easily overwhelming.

Adding moves has diminishing returns: when the difference is too small, new players do not see it. Stop when playtesters cannot explain why they chose move A over move B.

## 5. Defence: two or more options with different prices

Dark Souls: blocking is easy, removes all damage, costs a lot of stamina and can be broken; rolling avoids everything thanks to invincibility frames, needs timing, leaves you exposed in recovery and changes your position. Two right answers for two situations.

### When parry swallows the whole system

Sign: skilled players lower their weapon and stand waiting. Four dials:

| Dial | Example | Watch out for |
|---|---|---|
| Narrower window | Nioh is much harder than Batman | new players give up on parry entirely |
| Punish a miss | a failed dodge in Breath of the Wild leaves you stuck in recovery | with many enemies this is a death sentence |
| Cost a resource | Bloodborne costs bullets | there must be another way when bullets run out |
| The reward is an opening | Bayonetta's Witch Time, God of War's stun | it must be big enough to be worth trying |

Turn dial four first: it keeps the great moment while still requiring the full moveset (this order is inference). Furi gives back health for a difficult successful parry: it rewards defence without finishing the enemy.

## 6. Stunlock

Hitting an enemy during its anticipation interrupts its attack, and this can repeat forever. Fix it with one or two of these:
- Poise/super armour: no stagger until enough damage has been dealt.
- Stamina that limits attack strings (Nioh).
- Several enemies pressing at once.
- Some attacks cannot be interrupted, and this is telegraphed clearly in advance.
- Enemies break out of stun after a number of hits.

If you use all five, attacks no longer stop anything and stop feeling good. Players must see why the enemy did not flinch this time: light, sound, pose.

## 7. Making players use the whole moveset

From light to strong:
1. Enemies resist a few kinds of attack.
2. Immediate rewards: healing, a strong finishing attack after a combo.
3. Score and rank: variety raises it, getting hit lowers it. New players who mash still get through with a low rank; skilled players have their own goal.
4. Enemies learn repeated habits, as in Shadow of War. Rare; it must be clearly shown that they have "learned".

Avoid: locking an enemy's health until the right move X is used.

## 8. Data sheet for one attack

`Name | Input | Anticipation | Contact | Recovery | Cancels from/into | Range, angle | Pull | Launch/push/stun | Damage (low/medium/high) | Cost | Niche`

Test: give three situations (one slow enemy; three fast enemies; one shielded enemy and one ranged enemy) and ask players which move they would use and why. If all three answers are the same, the moveset has no niches yet.

The camera is part of the rules too: pull back wide for crowds, move in close for duels (16:00). For impact, see ludo-game-feel.
