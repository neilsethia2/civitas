# How Civitas fits together

```
src/content   what is true: questions, sources, sets, game list
src/engine    the rules: matching, scoring, sessions, progress. No React, no server, no clock
src/server    the only place answers and players meet. Decides what a player may be told
src/app       Next.js pages and one API route per game
src/ui        screens, shared parts, styles, and what the browser remembers
preview       the same screens as a single HTML page
supabase      database migrations, for when accounts arrive
```

## Rules every game follows

1. A game is a starting point plus a list of actions. State is worked out by replaying them (`src/engine/session.ts`), so saves, refreshes and score checks can't disagree.
2. Answers stay on the server until the player has finished with the question. `npm run check:leaks` fails the build otherwise. Question ids are numbers for the same reason.
3. Every record says whether it is real, fictional or composite, and carries its sources and who checked it.
4. Fixed rules decide outcomes. Nothing uses AI yet.
5. Lines players read are written by hand, in the way the person or document would really put it. No stock phrases, no dashes. A test looks for the usual offenders.
6. Nothing on screen is a dead button. If it isn't built, it isn't shown as something to click.

## Checking a typed answer

1. Lower case, strip accents, punctuation and titles, join initials.
2. Exact match with any accepted name.
3. Exact match with an expected wrong answer, which has its own written reply. Some of those are free, such as "Which Gandhi?".
4. Small slips: one letter in a word of five to eight, two in a longer one, none in a short one.
5. A slip is refused if the guess is at least as close to another real name (`src/content/figures.ts`).
6. For occasions and events, the answer has to mention certain things. Half right gets a question back, free, up to three times.
7. "I think I was right" opens a GitHub issue with the question and what was typed.

## Scoring

100, less 20 a hint and 10 a wrong answer, never under 10 for a right one. Four tries.

## Saved games

The server signs each save and the browser keeps it. An edited save is refused. There's no database behind this yet, which is why it runs without one. A determined player can rewind to an older save, which doesn't matter without a leaderboard. When accounts arrive, signed-in saves move to `daily_attempts`, and that stops it.

## Dates

The day changes at the player's own midnight. The server accepts a date up to one day either side of its own.

## The courtroom

Content is in `src/content/constitution`: `law/` holds real provisions and judgments by country, `cases/` holds the invented cases. The first three are long and written out in full. The twenty in `cases/more` use the short forms in `write.ts` and have a model judgment for each result in `tests/fixtures/more`. `themes.ts` says which subject a case is shelved under. Fields marked "kept back" in `types.ts` never leave the server before judgment.

- Every paragraph of a paper has an id (`d3.4` is paper 3, paragraph 4). So does every answer once it has been asked for. Citations and contradictions are pairs of those ids.
- A question typed in the player's own words is matched to the bank by the ideas in it (`src/engine/ideas.ts`). If nothing fits, it costs nothing and the player is told so.
- The desk (everything written so far) lives in the browser and isn't part of the action list until it is handed in. Handing in is the last action. Nothing after it counts.
- A save from one game can't be used in another: the game's name is part of the signature.

### Marking

| | Judge | Counsel |
| --- | --- | --- |
| Legal questions | 15 | 10 |
| Provisions | 15 | 10 |
| Precedents | 20 | 20 |
| Facts and evidence | 15 | 15 |
| The losing or other side's points | 15 | 15 |
| Whether it hangs together | 10 | |
| Under questioning | | 20 |
| What was asked for | | 5 |
| What was at stake | 10 | 5 |

The researcher's memo is 40 for finding what matters, 20 for leaving out what doesn't, 40 for saying why.

Who wins is never scored. `tests/fixtures/judgments.ts` holds careful judgments for every result and the tests require them all to do well. Add one whenever a case is added.

The limit of this: the rules see whether a point was dealt with, not how well. Somebody who stuffed in the right words would score. The result page says so. An AI marker, when there is one, should take over that half, with these rules kept as a floor.

## The investigation

`src/content/detective` has the types, the short forms in `write.ts` and one file a case. A question to a contact is matched by its ideas, costs days, and may bring a paper with it. The board, the timeline and the report live in the browser until the report is filed. What's true, which links hold and which papers were a distraction are sent only after that. Saying more than the papers show costs more marks than saying less.

A file is opened at one of three levels: a quiet week, an ordinary one or a bad one. They change the days, the help and how fast word gets round. Each contact has a loudness, and asking them adds it to the heat. At set points somebody turns up, and nothing else can be done until they've been answered. An answer can cost a day, raise or lower the heat, or lose a contact for good. At ten, everybody loud stops answering. A player can also put a passage in front of a contact. If it's one that would make them give way, they do, and what they say becomes a passage. If it isn't, it costs a day. All of that is in `pressure` on the case and none of it's sent until it happens.

## The simulator

`src/content/pm` has one file a country. A paper's effects are written in a short form that `write.ts` reads: `fx("approval -4 @0/2:12 l! | why")` is approval down four, starting now, taking two months to arrive, lasting twelve, likely.

- Every number is kept as a sum of causes, so the screen can always say what's pushing it. Nothing moves a number without a name attached.
- The economy in `src/engine/pm.ts` is small on purpose: growth, prices, deficit, debt, jobs, reserves and confidence pull on each other with fixed weights.
- `history`, `historyTalks` and `historyEvents` hold what was really done. The tests replay them and compare with `outturn`. The same table is printed for players.
- Effects are our judgement. Starting figures are sourced, or say `assumed`.
- Votes are counted bloc by bloc. A bill is voted on when the month ends.
- Papers say who in cabinet is for and against, and what the officials expect with how sure they are. Delayed and hidden effects aren't in what the browser gets.

The level sets how many big decisions fit in a month (four, three or two), and at the hardest the papers don't say what they'll do. `street.ts` holds the people in the street, who each say the first thing on their list that's true, and `FROM`, which says what can lead to what. The service turns that into the chain on the table and in the report. Ambara has no record, so its `history` and `outturn` are empty and the page of real figures isn't offered.

## The crisis

`src/content/crisis` has one file a crisis. Each delegation has a number for what every setting of every clause is worth to it, a few things it will never sign, and a total that it needs. What it needs moves with trust, tension, what it's been shown, whether you've sat down with it, and whether you broke your word. That arithmetic is `judge` in `src/engine/crisis.ts`. The words around it are written by hand.

- A seat is only ever sent its own brief and its own papers. Another seat's numbers never leave the server, only whether it likes, could live with, dislikes or won't have each line of a draft.
- A message is read for a secret, a threat, a clause and a setting, in that order, by the same matcher as the courtroom. If nothing fits it costs nothing.
- On the fifth day the crisis turns one way or the other, worked out from tension and average trust.
- Showing a delegation the proof of what it's hiding makes it easier to deal with. Some settings can't be proposed until you've found the paper that makes sense of them.
- The years afterwards are base figures plus what each clause does to them, with a bad third year. The story is a list of lines with conditions.
- To tune one, change `floor` and run the tests. They try every possible draft from every seat.

## The cast and the rooms

`src/ui/people/draw.ts` turns a short description (skin, hair, hat, face, clothes, what they're holding) and a mood into one SVG. `looks.ts` has a description for every invented person, keyed by their id in the game, and the wardrobe that players dress themselves from. `Person` shows one, whole, seated or head and shoulders, and can turn them round. Blinking and nodding stop when somebody has asked for less motion.

Each room is a backdrop, a row of seats, a table and a nav of things (`screens/pm/scene.tsx`, `screens/crisis/scene.tsx`). Whatever's picked up opens in one card below. Faces come from the same numbers the game already sends: loyalty in the cabinet, trust in the Crisis Room, and the verdicts when a draft is open.

## The city

`src/ui/city.tsx` draws the front page, the five buildings and the top of each game's own page. The sky goes by the player's own clock. `Frame` picks the room, and `theme.css` gives each room its walls.

## Adding another game

Content types and records in `src/content/<game>`, rules in `src/engine` with tests, a service in `src/server`, a route in `src/app/api`, screens in `src/ui/screens`, add its path to `src/ui/parts.tsx` and `preview/main.tsx`, then set `open: true` in `src/content/games.ts`.

## Not done

Accounts, leaderboards, rate limiting on the API route, and a monitored moderation queue. All of them belong with the Supabase work.
