# Civitas

Political games platform. All five games are built: Who Said It?, Constitution Challenge (23 cases), Political Detective (12 files), Prime Minister Simulator (India 1991, UK 2010, the invented Ambara), Crisis Room (6 crises). Neil is playing all five and sending feedback.

Read `docs/architecture.md` before changing anything. The full design specification is a Claude Doc:
https://claude.ai/artifact/H7Hq1UyKe1kN4NZ8RRuH64

- The look is the same everywhere now: ink outlines, flat colour, chunky buttons. The front page is a city (`src/ui/city.tsx`) and each game is a building in it with its own walls. `src/ui/theme.css` loads after `styles.css` and wins. Before adding a class, search both files for the name: short names have clashed many times. Next: Knock On, a sixth game about one decision setting off the next. It's the building site on the front page.
- Detective cases need a `pressure`: how loud each contact is, who comes to the door, and who gives way when shown what. Every reply set needs one that costs no days.
- A simulator event that follows from a decision goes in `FROM` in `src/content/pm/street.ts`, or it won't show on the threads. Invented events in real countries must say that they're invented.
- Never draw a real person. Who Said It? has an object for each speaker (`things.ts` on the server says which, `things.tsx` draws it).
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
