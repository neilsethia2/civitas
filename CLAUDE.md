# Civitas

Political games platform, built one game at a time. Neil plays each game before the next one starts.
Order: Who Said It? (done), Constitution Challenge (done, 23 cases, waiting for Neil's verdict), Political Detective, Prime Minister Simulator, Crisis Room.

Read `docs/architecture.md` before changing anything. The full design specification is a Claude Doc:
https://claude.ai/artifact/H7Hq1UyKe1kN4NZ8RRuH64

- Player-facing English must sound like a person. British spelling, no dashes, no stock phrases. Documents and dialogue in later games must read like the real thing of that kind.
- Never invent a quotation, case, date or source. Mark new records `source-checked` at most. Only a second person can approve.
- Excerpts stay under fifteen words.
- Keep `src/engine` free of React, Next and the clock.
- After changing questions, cases or law, run `npm run content:review`.
- A case must be winnable by either side. Add a model judgment for each result to `tests/fixtures/more`. Shelve it under a subject in `themes.ts`.
- Before pushing: `npm test && npm run build && npm run check:leaks && npm run test:e2e`.
