# How Civitas fits together

```
src/content   what is true: questions, sources, sets, game list
src/engine    the rules: matching, scoring, sessions, progress. No React, no server, no clock
src/server    the only place answers and players meet. Decides what a player may be told
src/app       Next.js pages and one API route
src/ui        screens, shared parts, styles, and what the browser remembers
preview       the same screens as a single HTML page
supabase      database migrations, for when accounts arrive
```

## Rules every game follows

1. A game is a starting point plus a list of actions. State is worked out by replaying them (`src/engine/session.ts`), so saves, refreshes and score checks can't disagree.
2. Answers stay on the server until the player has finished with the question. `npm run check:leaks` fails the build otherwise. Question ids are numbers for the same reason.
3. Every record says whether it is real, fictional or composite, and carries its sources and who checked it.
4. Fixed rules decide outcomes. Nothing in Who Said It? uses AI.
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

## Adding the next game

Content types and records in `src/content/<game>`, rules in `src/engine` with tests, a service in `src/server`, a route in `src/app/api`, screens in `src/ui/screens`, then set `open: true` in `src/content/games.ts`.

## Not done

Accounts, leaderboards, rate limiting on the API route, and a monitored moderation queue. All of them belong with the Supabase work.
