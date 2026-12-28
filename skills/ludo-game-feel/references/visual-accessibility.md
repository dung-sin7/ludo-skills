# Accessibility for colorblind and low-vision players

Main source: Mark Brown, episode 2 of the *Designing for Disability* series (2018), with consultation from Ian Hamilton (Game Accessibility Guidelines). Motor, cognitive and hearing impairments are not in this source; tell the user so if they ask.

## Numbers to remember

- About 1/12 of men and 1/200 of women have a colour vision deficiency (2:00).
- Deuteranopia (green, the most common) and protanopia (red) look fairly similar. Tritanopia (yellow, part of blue) is very rare. Achromatopsia: sees only black and white, extremely rare. The ending "-anomaly" means weak, "-anopia" means absent.
- Console UI text no smaller than 28 px, subtitles no smaller than 46 px (8:00). The source does not say at what resolution. Inference: treat these as numbers for a 1080p frame, that is roughly 2.6% and 4.3% of screen height, then test on a real device.

## Colour: three tiers of solution, in order

**Tier 1. Design so that no mode is needed.** Add shape, symbols, brightness, animation.
- ReCore: a white arrow on the enemy's health bar matches the D-pad direction to press to switch to the corresponding ammo colour. The symbol both distinguishes and teaches the input.
- ChromaGun: the symbols for primary colours combine into the symbols for mixed colours. Use this idea when colours can be added together.
- Hue: symbols are an option that can be turned on.

**Tier 2. Allow a few important colours to be changed.** Battlefield 1 is praised the most: a palette for each type, a preview right in the menu, and four colours the player can pick.
- Simpler: Far Cry 5 changes red to yellow; Call of Duty changes green/red to blue/yellow.
- Spectrum Retreat: a palette for deutan/protan, a palette for tritan, and a black-and-white palette.
- Splatoon: locks team colours to light orange/dark blue, only on the machine of the person who turned it on.

**Tier 3. Filter the whole screen.** Hard to get right, rarely the best. Overwatch changes the colours of the whole scene, and many people find it does not help. Never ship a filter that *simulates* colorblindness as an assistance feature.

Safe default palette: **blue versus orange**, plus a strong difference in lightness. Everyone can see black and white.

A caution when copying Call of Duty: blue/yellow is the pair tritanopia easily loses, so do not treat it as one size fits all (inference from the description of the types above).

## Check the places that often break

HUD, warnings, telling enemies from allies, crosshair, explosive barrels, item rarity, damage indicators, waypoints, laser beams against different backgrounds.

Item rarity is usually coded with five colours; add a number of stars, a border shape or text.

Tools mentioned: Color Oracle (still images), Sim Daltonism (real time), the filter built into Unreal, filters for Unity. Also check with a black-and-white image (also Schreiber's tip). Filters do not replace real colorblind players.

## Low vision: size and contrast

- Large text, buttons and warnings; with an outline or dark shadow.
- Adjustable text size and overall interface size (Monster Hunter: World, Borderlands: The Pre-Sequel). God of War 2018 shipped with text that was too small and had to patch in a slider.
- A background box behind subtitles (Assassin's Creed Origins).
- If you use a themed font, include an easy-to-read sans serif version (Captain Spirit).
- Calm the background: adjustable background layer opacity (Shoot 1UP), replacing the scene with a simple room (Street Fighter IV). A cheap technique: a semi-transparent black layer between foreground and background.

## Sound as a second channel

- Important events have their own sound: a dying Combine soldier emits the flat tone of a heart monitor (Half-Life 2).
- Injustice adds a pulsing sound that signals interactive objects, played in the left or right ear depending on who is near. Killer Instinct adds sounds for the status bars, with their own volume.
- Separate the volume of each group.
- Games with a lot of text and menus: support screen readers (Skullgirls).

## Accessibility and juice

Inference by the skill, because the two groups of sources do not discuss each other directly:
- A white flash on hit relies on brightness, so it holds up under colorblindness; a red flash does not.
- Particles and shake lower contrast exactly when the player needs to see. Draw threats above the particle layer, and allow particles to be reduced.
- When there is only one chance to react (an attack that can or cannot be parried), do not leave it to a pair of colours; add two completely different sounds or two completely different poses.

## Output when reviewing a game

`Element | What distinguishes it now | Which type it fails for | Tier 1 fix | If not possible: tier 2 | How to check`
