# Ludo: game design skills for Claude Code

Thirteen skills that help design, balance, build and test games. They work for any engine; the code examples are Unity/C# first.

| Skill | For |
|---|---|
| `ludo-lab` | Not sure where to start; books, videos and games to learn from |
| `ludo-concept` | Turning an idea into a core loop and a one-page concept |
| `ludo-playtest` | Prototypes and playtests, and what to change afterwards |
| `ludo-balance` | Numbers, drop rates, economy, progression (with Node scripts) |
| `ludo-combat` | Attacks, enemies, bosses, health, difficulty |
| `ludo-level-design` | Levels, layout, pacing, wayfinding |
| `ludo-puzzle` | Puzzles (with a solver in Node) |
| `ludo-game-feel` | Controls, juice, HUD, accessibility |
| `ludo-narrative` | Story and storytelling through play |
| `ludo-programming` | Structure and performance of gameplay code |
| `ludo-critique` | Taking a finished game apart |
| `ludo-serious-games` | Educational games and gamification |
| `ludo-play-culture` | Vietnamese culture, folk games and craft as mechanics |

## Install

In Claude Code:

```
/plugin marketplace add https://github.com/dung-sin7/ludo-skills
/plugin install ludo@ludo-skills
```

Or in a terminal:

```
claude plugin marketplace add https://github.com/dung-sin7/ludo-skills
claude plugin install ludo@ludo-skills
```

Skills then appear as `ludo:ludo-balance`, `ludo:ludo-combat` and so on. Claude picks the right one by itself.

The scripts in `ludo-balance` and `ludo-puzzle` need [Node.js](https://nodejs.org) and nothing else. Check them with `node test.mjs`.

## Update

```
claude plugin marketplace update ludo-skills
claude plugin update ludo@ludo-skills
```

## Sources and licences

The skills paraphrase and rearrange ideas from books, articles and talks, many of them found through [Ludo Lab](https://lab.ludo.school/), the open library of Ludo School. Neither the authors nor Ludo School made or endorse these skills. Every skill lists its sources in `references/sources.md`. See [LICENSE.md](LICENSE.md) before reusing anything: **several skills may not be used commercially.**
