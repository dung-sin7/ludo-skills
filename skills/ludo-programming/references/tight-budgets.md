# Making games on a tight budget

Source: Morphcat Games, "How we fit an NES game into 40 Kilobytes" (2018), timestamps follow the video. [R] is the skill author's extrapolation.
Read this when there is a hard ceiling: web/mobile download size, memory on weak machines, PICO-8/NES, size-limited game jams; or when you want a lot of content from few resources.

## Case study: Micro Mages
A 40 KB ceiling, divided from the start: 8 KB for graphics, 32 KB for everything else (2:06).

| Problem | Approach | Result |
|---|---|---|
| 256 8×8 tiles for sprites, at most 8 sprites on a horizontal line (2:06-3:07) | Shrink the characters | Less likely to hit the per-line limit, tiles left over for animation and bosses |
| Boss has too many frames (4:07-5:12) | Split into three independently animated parts, drop duplicate tiles, flip horizontally/vertically | Upper part goes from 16 tiles to 4 |
| One screen costs 960 bytes (6:16) | Tiles built from tiles, then combined once more | 60 bytes |
| Still large (7:19) | Store the left half, mirror the right half | 30 bytes |
| Symmetry looks dull and is not fun to play (8:20) | Use spare bits in the tile index to shift the mirror axis row by row | Still 30 bytes, no longer symmetrical |
| Wanting a hard mode (9:42-10:44) | Change the palette, give enemies new moves, patch a few key tiles | About 7 bytes per screen on average |

The skill author's own check of the numbers: 960 / 60 = 16, so each second-level tile covers 4×4 base tiles. Each half-screen row has four indices, each index has one spare bit, which makes four bits for the mirror axis.

## The process this suggests
1. **Find the real ceiling.** Which one is hit first: file size, RAM, draw calls, or render time? Micro Mages had two different ceilings, file size and sprites per line, and one decision (small characters) helped both.
2. **Divide the budget before making content**, by category, with a reserve.
3. **Measure what takes the most** and only then compress. They optimised the maps because the maps in total were still large, not because the technique was clever.
4. **Look for repetition** in this order: identical → identical when flipped/rotated → identical when recoloured → identical at the level of large chunks.
5. **Playtest after every compression.** Full symmetry met the byte target but hurt the game. Keep a compressed version only if the game is still fun; if it suffers, find the cheapest way to break up the repetition.
6. **Store the difference.** Hard mode is a patch over the old level, not a new level. Same idea as data inheritance in the Prototype pattern.
7. **Spend what you save on things the player sees.**

A note on scope: compressing through many layers of composition costs extra reading effort and tooling. For a PC game of a few hundred MB that nobody complains about, do not do it.

## Applying it to Unity [R]
- **See what is heavy:** Editor.log after a build has a size table per asset; or use the Build Report Inspector package. Textures and audio usually come first, code rarely does.
- **Flip/tint instead of drawing new art:** `SpriteRenderer.flipX`, the Tile matrix, tint, palette-swap shaders.
- **Compose in layers:** Rule Tile, Tilemap brushes in 4×4 chunks, nested prefabs, Prefab Variants for the differences.
- **Hard mode:** a `LevelPatch` asset holding the list of replacement tiles and enemy stats, applied to the base level at load.
- **Textures:** set Max Size to the real display size; pack atlases; choose the compression format per platform. RAM = width × height × bits per pixel / 8, plus about 1/3 if there are mipmaps. An uncompressed 32-bit 2048×2048 image is 16 MB.
- **Audio:** Vorbis/Streaming for music, mono for 3D effects.
- **Web:** measure the time from clicking the link to being able to play on a real network, not only the MB count.

## Budget table template
```
Ceiling: <number, measured on which machine/platform>
| Category | Allotted | In use | Left | Rule when exceeded |
| Textures |          |        |      | lower Max Size / reuse tiles |
| Audio    |          |        |      | ... |
| Maps     |          |        |      | ... |
| Reserve  |          |        |      | needs sign-off from the decision maker |
```
