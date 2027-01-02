# Civitas

Political games platform. All five games are built: Who Said It?, Constitution Challenge (23 cases), Political Detective (8 files), Prime Minister Simulator (India 1991, UK 2010), Crisis Room (4 crises). Neil is playing all five and will send feedback on them together.

Read `docs/architecture.md` before changing anything. The full design specification is a Claude Doc:
https://claude.ai/artifact/H7Hq1UyKe1kN4NZ8RRuH64

- The new look (2 January 2027) is in the simulator and the Crisis Room first: `src/ui/people` draws the cast, and each game is one room with things on a table and no tabs. Neil is checking the style before it goes to the other three games. Next after that: Knock On, a sixth game about one decision setting off the next.
- Never draw a real person. Who Said It? gets an object for each speaker.
- No lines where the site explains itself. Sources and method belong on the About page.
- Player-facing English must sound like a person. British spelling, no dashes, no stock phrases. Documents and dialogue in later games must read like the real thing of that kind.
- Never invent a quotation, case, date or source. Mark new records `source-checked` at most. Only a second person can approve.
- Excerpts stay under fifteen words.
- Keep `src/engine` free of React, Next and the clock.
- After changing questions, cases, law or simulator figures, run `npm run content:review`.
- A case must be winnable by either side. Add a model judgment for each result to `tests/fixtures/more`. Shelve it under a subject in `themes.ts`.
- After changing the simulator, `tests/pm.test.ts` replays the real decisions and checks the model against the record. Don't widen a `near` to make it pass without saying so.
- A crisis must be winnable from every seat in both branches, and not by accident on the first day. The tests check both.
- Before pushing: `npm test && npm run build && npm run check:leaks && npm run test:e2e`.
