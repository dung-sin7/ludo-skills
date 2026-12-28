# Formal elements: locking an idea into a playable game

Read when: the idea has a feeling and a theme but no clear rules; you are stuck for direction; you need to change one variable to get a different concept.

The base test: until the fields below are sufficiently defined, there is only the seed of an idea, not a game (Schreiber, Concepts L3). Every field must be a deliberate choice. If a field was filled in by genre habit, mark it "genre default" so it can be reconsidered later.

## 1. The concept lock table

| Field | Question that must be answered | Sign it is not done |
|---|---|---|
| Players | How many? A fixed number or a range? Can they join/leave midway? What is their relationship? | "We can add multiplayer later" |
| Goal | What is the player trying to do, in one verb? | The goal is "explore the world" with no condition for achieving it |
| Opposition | What stands in the way? Opponents, rules, the clock, the resources themselves? | Enemies are only named, without saying what they take away |
| Setup, progression and resolution rules | How does it start, what state does each action change, how does it end? | There are actions but no account of how the state changes |
| Resources | What does the player hold? Include time, territory, information, number of questions allowed | Only money and health are listed |
| Information | Who sees which part of the state? | Nobody knows what is hidden |
| Sequence | Turn-based, simultaneous, real time? Who goes first? | |
| Interaction | Attack, negotiate, trade, share information? | Many players, but each plays alone |
| Theme | Where does it make the rules easier to remember? | Swap in another theme and nobody notices |

When stuck, answer the Goal field first: the rest usually falls into place (Concepts L1, L3).

## 2. A menu for changing variables

**Goals**: eliminate (chess), hold territory (RISK), collect (Rummy, Spyro), solve (Clue), race or escape (Super Mario Bros.), align positions (Tetris), build (Catan), and "don't be the one who slips up" (Jenga, Twister).

**Player structure**: solo; head to head; the group against the system (Pandemic); one against many (Scotland Yard); free-for-all; each player against the house (Blackjack); teams; a predator ring where you attack the person on your left and defend against the one on your right (Assassination); a five-player star where you only take down the two people not sitting next to you (a Magic variant).

**Information**: everything open (chess, Go); each player holds a private part (Poker); one person knows more (Mr. X); the game hides it from everyone (Clue); a mix (fog of war in an RTS).

**Sequence**: taking turns; writing orders together and then revealing them (Diplomacy); real time (even the card game Spit); paying resources to go first; order by rank.

An exercise for generating directions: keep every field, change exactly one, rewrite the 30-second loop. Do it three times with three different fields. Changing one element is enough to produce a very different game, and the elements pull on one another: changing the player count can make the old goal stop making sense (Concepts L3).

## 3. Theme: two jobs it must do

1. Create emotional attachment.
2. Make the rules easy to remember. Puerto Rico names roles after their work: the builder builds, the captain ships goods. Chess has to be learned by rote (Concepts L3).

Check the skin: Tic-Tac-Toe and Three-to-Fifteen (players take turns picking numbers 1-9, and whoever has exactly three numbers totalling 15 wins) share the same abstract rules. Strip the theme from the concept and ask: which game does the remaining skeleton match? If it matches one, the novelty is only in the skin. You can still make it, but say so openly.

Costikyan (via LeBlanc, Creating Games) adds three levers for a bland concept:
- **Variety of situations**: after each core action, how many genuinely different states are there? Simple actions are enough if there are many situations (chess compared with Tic-Tac-Toe).
- **Diplomacy**: do two players have a reason to benefit from temporary cooperation? Monopoly allows trading property, but its rules do not encourage it.
- **Position identification**: who "is" the player, and where do they look from? Details that do not fit the role dilute the goal: nobody needs to feed the knight's horse in chess.

## 4. Feedback loops to choose at concept level

| | Positive (amplifies) | Negative (pulls back) |
|---|---|---|
| Effect | destabilises, ends quickly | stabilises, prolongs |
| Centre of gravity | early-game decisions | late-game decisions |
| Examples | Civilization, Catan | Mario Kart, Starfarers of Catan |
| Risk in how it feels | losers feel it is hopeless | good players feel punished |

"Positive" does not mean beneficial: playing badly, so receiving less, so playing even worse is also a positive loop. To break one, find its three parts: the sensor (what is measured), the comparator (which threshold), the activator (what changes), and then alter one part (Concepts L5). At concept level you only need to write: "should this game tip towards whoever is ahead, or pull them back?" Number tuning belongs to `ludo-balance`.

## 5. Starting points and constraints

A concept can start from a feeling, a real-world system, an existing game, a technology, leftover materials, a story, a market, or a combination (Concepts L4). Ask which entry point the user is at, because what is missing differs:

| Entry point | Usually missing | Ask to fill the gap |
|---|---|---|
| Feeling | verb | What does the player do to feel that way? |
| Story, setting | decisions | In that scene, what must the player choose between? |
| Mechanic | a reason to care | What does it feel like to play well? |
| Copy and improve | a point of difference | What part of the original can be dropped entirely? |
| Technology | the player | What would be lost without this technology? |
| Market | feeling | Which experience is this group missing? |

(The "usually missing" table is inference by this skill, based on Schreiber's list of entry points.)

When stuck, **add** constraints; do not remove them. Each constraint is a piece of design already done; the question changes from "where do I start" to "what can I do with this material". If a self-imposed constraint is holding you back, drop it in a later iteration (Concepts L4).

## 6. Cut before adding

Write out every feature and strike them out until striking one more would make the game unplayable. What remains is the first prototype. Secondary rules on a weak core do not save the core; they hide the fault. After that, add one thing at a time (Concepts L4).

The higher the design risk, the earlier a prototype is needed. Parts borrowed from successful games need it less, so concentrate the iterations on what is new (Concepts L2, L4).

Paper prototypes for real-time games: one turn equals a short span, for example 3 seconds; everyone places orders face down and then reveals; dice replace reflexes; the map is divided into cells. Paper is weak at: reflexes, hidden information that needs bookkeeping, heavy calculation, dynamic interfaces (Concepts L4).
