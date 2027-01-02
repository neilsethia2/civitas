# Civitas

Five games about how power works, on one platform. All five are open.

| Game | State |
| --- | --- |
| Who Said It? | Playable |
| The Constitution Challenge | Playable |
| Political Detective | Playable |
| The Prime Minister Simulator | Playable: India 1991, United Kingdom 2010, and Ambara, which is invented |
| Crisis Room | Playable alone. Playing against friends needs accounts |

## Run it

You need Node 20 or later.

```
npm install
npm run dev
```

Open http://localhost:3000. There's nothing to configure for local play.

## Put it online

Import the repository at vercel.com/new and add one environment variable, `CIVITAS_SESSION_SECRET`, set to any long random string (`openssl rand -base64 32` makes one). Without it the site loads but won't start a game, and it says so.

Set `CIVITAS_REQUIRE_APPROVAL=true` before a public launch. It hides every question, case, investigation, scenario and crisis that hasn't been approved by a second person, which today is all of them.

## What works and what doesn't yet

Working: the daily five, practice with settings, past days, notebook, map, XP, levels, run, achievements, appearance and sound settings, on phone and desktop.

The Constitution Challenge has 23 cases (nine from India, seven from the UK, seven from the US), each playable as the judge, either side's counsel or a researcher.

Political Detective has twelve investigations, each playable as a reporter or an auditor and at three levels.

The Prime Minister Simulator has three countries, for one, two or five years. Two are real and are checked against the record. The third is invented. It's a teaching model. [docs/simulator-review.md](docs/simulator-review.md) lists every starting figure with its source, the ones that couldn't be traced, and how far the model is from the record.

Crisis Room has six crises with four seats each. The other three seats are played by fixed rules.

Not built yet: accounts, leaderboards and friends. Progress is saved in the player's own browser. The database for those is written and tested in `supabase/migrations`, but nothing is connected to it. Accounts for under-18s also need a parental consent step first.

The pool has 35 questions, 30 of them in the daily rotation, so the daily sets repeat every six days. The target for launch is 200.

The law in the cases was checked against published sources but no lawyer has reviewed it. [docs/legal-review.md](docs/legal-review.md) is the list for whoever does. It gives away the marking.

## Commands

| Command | What it does |
| --- | --- |
| `npm test` | Rules, content, service and database tests |
| `npm run test:e2e` | Plays the game in a real browser (run `npm run build` first) |
| `npm run check:leaks` | Makes sure no answers reach the browser (after a build) |
| `npm run content:review` | Rebuilds the three review sheets. They contain every answer |
| `npm run preview` | Builds the whole site as one HTML file, for trying without a server |

How it fits together: [docs/architecture.md](docs/architecture.md).
