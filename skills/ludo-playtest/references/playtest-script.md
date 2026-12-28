# Playtest scripts by stage

Contents: 1. Five kinds of testing. 2. Solo. 3. With designers. 4. With ordinary players. 5. Blind. 6. Remote and multiplayer. 7. Questions. 8. Observation sheet.

## 1. Five kinds of testing; do not mix them

| Kind | What it asks | Who suits it | When |
|---|---|---|---|
| Fun | Which parts are worth keeping, which should go | Designers early, target audience later | Earliest |
| Bugs (QA) | Does it deviate from the design, fun or not | Patient, meticulous people | Once the mechanics are complete; for software, increasing towards the end |
| Balance | Is there a dominant way to play | Veteran gamers | After the mechanics have settled |
| Usability | Can they do task X | Strangers in the audience | When the interface is nearly final |
| Focus group | Does it appeal to this audience | Target audience | Very early to ask about the idea, and near the end |

(From GDC L12.) Common mistakes are running a fun test and spending it noting bugs, or giving usability tasks to someone who needs to be left to explore. If the game lives off one specific population, ask that group throughout.

## 2. Solo

Checklist (L12, reworded):
- [ ] Does it meet the design goal, and are you yourself drawn in?
- [ ] Holes: which situations do the rules not cover?
- [ ] Dead ends: in which state can nobody continue although the game is not over?
- [ ] Unwritten rules: what do you know but have not written down?
- [ ] Blatant exploits: is there a move that is always right?

A classic example: hastily written rules for 4x4 tic-tac-toe often forget who plays X and who goes first (holes), and what happens when the board is full (dead end).

Exploits: fix one immediately if it makes later sessions meaningless because everyone uses it. Leave the rest for the balancing stage.

For levels: run through it yourself every day, only to catch obvious faults such as a map that does not load or a door that is too narrow (Level Design Book).

**Claude can do this part for you:** take the written rules, go turn by turn following the exact wording, and list every place where you had to guess. Report those places; do not patch them yourself.

## 3. With other designers

The aim shifts from "does it run" to "is the core worth doing".

Preparation:
- Rehearse the rules explanation. Done smoothly it takes a few minutes; unrehearsed, half an hour.
- State known problems and what you want to hear. Sample: "The last round drags, I know. I need to know whether the auction part is tense."
- Keep it fair: a 2-hour game with 4 people is 8 person-hours, and you owe about that much back. That is the custom at Protospiel (L13).

When you hear criticism: do not argue. Write it down, state the goal of the criticised part, then look together for another way to reach that goal.

When you are the tester: say whether you know the genre; ask what they want feedback on; think aloud; say why; if you break the game, report it once and leave it; do not walk out midway, because a game short of a player gives distorted results.

## 4. With ordinary players

- You do not play. Hand over the written rules and step back a little.
- The prototype should resemble the real thing just enough: temporary art, borrowed pieces. People outside the trade cannot see through a prototype that is too rough.
- Sample opening words: "This game is still unfinished; we're testing the game, not you. It takes about 20 minutes. Play as you would at home and say whatever you're thinking. I won't answer much, because I want to see what happens when I'm not there. [Content warnings, if any.] Are you OK with that?"
- Warn and get clear consent for: jump scares, insects, strong flashing, sexual content, gore.

Intervention ladder (combining L14 and Level Design Book):
1. Stay quiet and note the time.
2. Ask neutrally: "What are you trying to do?"
3. When asked about a rule: ask back, note it, then answer.
4. Stuck because of a bug, or stuck long enough that you have your answer (decide the limit beforehand; 2 minutes is a reasonable start for a 15-minute session, this skill's suggestion): free them, and mark the data from then on as "helped".

If a tester is hostile or abusive: you have the right to stop the session.

### Preparing a video game session (this skill's checklist)

- [ ] One frozen build for every tester; change it only for a blocking bug, and note who played which
- [ ] Played start to finish by you on the actual machine
- [ ] A way to reset the save and jump to each section
- [ ] Input devices, headphones, charger
- [ ] Screen and voice recording, tried once, with consent
- [ ] One pilot player a day or two earlier
- [ ] One tester at a time unless the game is multiplayer; book about twice the play time per slot
- [ ] Observation sheet: time | place | saw | heard | my guess | helped?

## 5. Blind testing

Only when you are already confident. You lose observation, feedback is slow, and one hole in the rules kills the whole game. In return, it is the only way to see the game live without you: even a casual introduction like "this is an auction game" is information the box does not have (L15).

The package to send:
- [ ] All components, counted 2-3 times, with a list
- [ ] Complete rules, in the latest version
- [ ] Separate sheet: goal of the test (kept apart from the rules)
- [ ] Separate sheet: what to do after playing, questions, contact details, reply deadline
- [ ] Less work for them: plain paper, easy-to-find materials, a prepaid envelope

Send it to three groups in case one or two go silent. For a video game, the equivalent is to send a build by link and ask for video, with no further messages.

## 6. Remote and multiplayer

- Ask for a screen recording with voice, uploaded as unlisted; or video call so you can ask right away. De Jongh suggests having a template email with instructions for using OBS.
- Sample email: "Play for at most 30 minutes, then stop, even if you haven't finished. Say whatever you're thinking out loud. If you're stuck for more than 5 minutes, say where and then quit. No need to write comments." (the numbers are this skill's example)
- Multiplayer maps: borrow a group or clan that already plays together, and ask to come in and watch.
- Remind testers to hide private information before recording; keep video only with their consent.

## 7. Questions after the session

Ask in this order, at most five. Open questions first, prompted ones later, because once you have asked "did you see [cue]", every later answer is contaminated.

1. Recall: "Tell me what just happened."
2. Moment: "When did you have to think longest? What were you weighing up?"
3. Mental model: "What do you think [UI element] does?"
4. Recognition: "Did you notice [cue]? What did you take it to mean?"
5. Feeling with a reference point: "How was [section] compared with the part before it?"

| Avoid | Change to |
|---|---|
| Was it fun? | Which part would you want to replay right now? Which would you skip? |
| Was it hard? | What made you lose the first time? |
| Would you buy it? | Who would you invite to play, and how would you describe it? |
| What should we add? | When did you want to do something the game wouldn't let you? |

(The rewording table is inference by this skill from the advice in L14 to observe behaviour.)

## 8. Observation sheet

```
Time  | Where/turn | SAW (behaviour) | HEARD (exact words) | GUESSED | Helped?
04:10 | Room 2     | Stood still 40 seconds, turned camera to the ceiling | "huh, where's the door" | Exit out of sight | No
```

Signs worth watching for (L14):
- Body: leaning in, leaning back, standing up.
- Eyes: on the board, the opponent, you or the ceiling. Looking at you usually means asking for a rule.
- Style of play: attack or defence, cooperation or betrayal, and whether it matches your intent.
- Pauses to look up rules: exactly where, how many times.
- Change over time: eager at the start, waiting for it to be over by the end?
