# HUD, diegetic UI and affordances

Basis: Erik Fagerholt, Magnus Lorentzon, *Beyond the HUD*, a master's thesis at Chalmers done with EA DICE, 2009. Original scope: FPS on console, mainly single player. Applying it to other genres is extrapolation; the authors themselves believe it is feasible but have not tested it.

Contents: 1. Six types; 2. Choosing a type; 3. Evidence and reliability; 4. Affordance; 5. Guidance; 6. Showing health; 7. Sound and rumble; 8. World consistency; 9. When the sources disagree; 10. Review sheet.

## 1. Six types, from two questions

Ask: is it in the 3D space? Does it belong to the fictional world?

| Type | 3D | Fiction | Example | Strength | Weakness |
|---|---|---|---|---|---|
| Non-diegetic (overlay) | no | no | Halo 3's shield bar | detailed, fast, free to draw | reminds you that this is a game |
| Meta-perception | no | usually no | red edges, heartbeat | connects to the senses | crude, cannot carry figures |
| Meta-representation | no | yes | GTA IV's phone | has a plausible excuse | depends on the setting |
| Geometric (often called spatial) | yes | no | Left 4 Dead teammate outlines, Runner Vision | position, direction | blends into the scenery if inconsistent |
| Diegetic | yes | yes | the health tube on Isaac's back, Far Cry 2's handheld map | one with the world | expensive, slow to read, picky about setting |
| Signifier (a branch of diegetic) | yes | yes | a smoking gun about to break, a blood trail | the player works it out | deliberately vague |

The boundaries are not absolute. The blood splatter on the screen in Killzone 2 borrows fictional material for a perception. Do not get drawn into arguing about classification; use the table to find options you had not thought of.

Consider the **carrier** and the **content** separately. The UI in Dead Space is diegetic, but the hologram screens mention gamepad buttons: the shell belongs to the world, the inside belongs to the rules, and viewers find it silly. The BioShock arrow has the problem that the character is there for the first time and still knows the way.

## 2. Choosing a type

| If | Lean towards |
|---|---|
| Playing against people, scoring, speed decides | overlay, geometric |
| Single player, story, near-realistic world | diegetic, signifier; some vagueness is fine |
| Science fiction or magic setting | diegetic is much cheaper because an excuse is easy to find |
| Historical, or strictly modern | diegetic is hard; use real objects (watch, signs, smoke) |
| A world that admits it is a game | any type works, prioritise clarity |

Judge the level of competition by **mode**, not by game. Mirror's Edge drops the HUD in the story but shows time and speed in time trial mode.

Process advice: in the early stage start looking for ideas in the diegetic region, because the environment, character and animation teams can all build information into objects. But stop when the game is highly competitive: hunting endlessly for diegetic solutions there is usually wasted effort.

Exercise in replacing a carrier (for example the capture point flag in Battlefield): list what the old object communicates: visible from afar, who holds it, how long is left, who is acting on it, and its symbolic meaning. The new option must answer all of them. The authors propose an oil well: burning, still, or gushing oil for the three states.

## 3. Evidence and reliability

A survey of 19 FPS games: nearly 4/5 of UI elements are visual, 14% are sound, 9% are rumble. Within the visual part, nearly 4/5 are 2D overlays and about 1/10 are screen filters. Nearly 90% of rumble only repeats a physical impact. These are 2009 figures; use them to see the gap in sound and rumble, not as current data.

Three rounds of tests, five people each, playing roughly 10-30 minutes of each game:

- **Guidance**: all five ranked "no help" as the best experience, even though they were slow and got lost. Three out of five felt Runner Vision made the game better; nobody felt that about the BioShock arrow.
- **Damage feedback**: the clearer the feedback, the higher the experience was ranked. Three people liked perceptual effects, two who were used to Halo liked Halo's bar.
- **Interaction**: with Runner Vision off, nobody used the springboard jump; nobody noticed that the shelves in Resident Evil 5 can be pushed; only one person noticed right away that the windows can be jumped through.

The samples are small, they used existing games and not purpose-built versions, and the final four principles have not been retested (the authors say so themselves). Cite them as grounded suggestions, not as laws.

## 4. Affordance: amplify and suppress

The more detailed the scene, the more non-existent actions players infer. So there are two jobs, not one:

- **Amplify** what can be done (amplifier): contrasting colour, light, motion, sound, someone else demonstrating it.
- **Suppress** what cannot be done but looks as if it can (suppressor): neutral colour, leaving it in shadow, removing the door handle.

Rules:
1. Actions **required** to progress: never leave them to trial and error. **Optional** actions: can be hidden, because discovering them by reasoning is a reward; stumbling on them by accident is not.
2. The sign must be visible from afar, before the player is in range to press. The fluttering curtain is the only moving object in the room: it signals the open window and at the same time suppresses the other doors.
3. One code for one meaning. If red is used for "interactive", clear red out of the scenery.
4. Objects that look alike must behave alike. Fences that can be jumped in some places and not in others (Call of Duty 4) teach players to stop reasoning.
5. AI teammates should not demonstrate things the player cannot do, such as opening a door you cannot open.
6. Players with few hours like button prompts throughout; heavy players accept them only at the beginning. Offer an option, or turn them off automatically after the player has done it right a few times (the second half is inference).

## 5. Guidance: freedom first, rescue later

The conflict to resolve: players like finding their own way, but getting lost during a tense moment breaks the flow. The approach the authors propose, untested: help on request, increasing step by step.

1. Default: no hints.
2. First press: turn the character's eyes towards the distant objective.
3. Second: highlight the building or area.
4. Third: highlight each object needed along the way.

It can step up automatically, but at the wrong moment it makes players feel controlled. The manual version is safer.

Guidance through signs in the world: a helicopter rising and falling at the landing pad, wind that gets louder near an open door, shoe marks on a wall that has been climbed, signs that change colour at a fork (Far Cry 2). Floor-plan layout belongs to ludo-level-design.

## 6. Showing health and damage

- Separate three messages: **just got hit**, **from which direction**, **how much is left**. Many games in the tests merged the three into one red screen, so players only noticed when almost dead.
- The blood splatter in Killzone 2 does all three without taking away control; it was well received.
- Avoid effects that take away control (blur, dark screen) exactly when the player most needs to see. Some testers were annoyed by this.
- If health does not regenerate, the player needs a number or marks to plan with; if it does, perception is enough (inference; Bad Company uses a number because its health does not regenerate). Choosing a health system is in ludo-combat.

## 7. Sound and rumble that do real work

- Teammate dialogue reports status, items and enemy types (Left 4 Dead). Vending machines and security cameras each have their own sound (BioShock).
- Break spatial audio when needed: keep important dialogue at a stable volume even if the character turns away, imitating the ability to listen selectively.
- Rumble that carries information: Rockstar's Table Tennis rumbles more strongly as the aim point nears the edge of the table. A proposal for first-person parkour: rumble increases as the feet near the edge, instead of forcing the player to look down.
- Always have a second channel for people who have turned off sound or rumble or are deaf or hard of hearing (inference, consistent with the principles in `visual-accessibility.md`).

## 8. Immersion is not illusion

The thesis rejects the idea that the more realistic something is, the more immersive it is. Immersion here means the moments when players use everyday reasoning, perception and emotion to play instead of looking up rules. From that:

- Consistency matters more than realism. If a superhero can lift a car, every car can be lifted, unless the world has a reason.
- If a rule cannot blend into the world, **wrap it in an excuse**: leaving the map puts you in range of enemy artillery (Bad Company) instead of an invisible wall. But do not rename a familiar concept just to seem immersive.
- Reinforcing the senses (teammate outlines, the sound of cars in the street below when standing high up) helps immersion even though it is unrealistic.

## 9. When the ideas argue

- Removing the HUD (Wilson, cited in the thesis) versus keeping a moderate HUD (Breda, also cited): the test results lean towards Breda. What ruins the experience is wrong content, wrong timing and inconsistency.
- "Against trial and error" versus "likes figuring things out": let the player's feeling decide. If they feel they progressed because they worked it out, fine; if they feel it was luck, it is broken.
- Schreiber wants UI so clear that no manual is needed; the thesis praises the vagueness of signifiers. Be clear for what is mandatory and repeated, vague for what is optional and atmospheric.

## 10. HUD review sheet

One line per element: *what information | which decision needs it | how long it takes to read | current type | other possible types | what if it is removed*.

Tests:
- Turn off the whole HUD, play for ten minutes, note every time you have to guess. Bring back only those things.
- Take a screenshot at the busiest moment, show it for one second, ask about health and the biggest threat.
- Ask the player "which objects here can you interact with?" before they get close; compare with the real list in both directions: missed and wrongly assumed.

(These three tests are suggestions by the skill based on how the thesis observed players.)
