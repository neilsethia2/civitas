/** Dates, streaks, XP, levels and achievements. No clock in here: callers pass the date in. */
import type { Mark } from "./session";

const DAY = 86_400_000;
export const isDate = (s: string): boolean =>
  /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().slice(0, 10) === s;
export const dayNumber = (date: string): number => Math.round(Date.parse(date) / DAY);
export const addDays = (date: string, n: number): string =>
  new Date(Date.parse(date) + n * DAY).toISOString().slice(0, 10);

/** The player's own calendar date, not the server's. */
export function localDate(now: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())}`;
}

export function msToMidnight(now: Date): number {
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  return next.getTime() - now.getTime();
}

/** Days in a row ending today, or yesterday if today has not been played yet. */
export function streak(dates: readonly string[], today: string): number {
  const played = new Set(dates);
  let day = played.has(today) ? today : addDays(today, -1);
  let n = 0;
  while (played.has(day)) {
    n += 1;
    day = addDays(day, -1);
  }
  return n;
}

export function longestStreak(dates: readonly string[]): number {
  const days = [...new Set(dates)].map(dayNumber).sort((a, b) => a - b);
  let best = 0;
  let run = 0;
  days.forEach((d, i) => {
    run = i > 0 && d === days[i - 1]! + 1 ? run + 1 : 1;
    best = Math.max(best, run);
  });
  return best;
}

export const XP = {
  daily: (score: number) => 20 + Math.floor(score / 10),
  past: (score: number) => 5 + Math.floor(score / 50),
  practice: (solved: number) => solved * 2,
};

/** Level 2 needs 200 XP. Each level after that needs a tenth more than the one before. Stops at 50. */
export function levelFor(xp: number): { level: number; into: number; needs: number } {
  let level = 1;
  let needs = 200;
  let left = xp;
  while (left >= needs && level < 50) {
    left -= needs;
    level += 1;
    needs = Math.round(needs * 1.1);
  }
  return { level, into: left, needs };
}

export interface Played {
  kind: "daily" | "past" | "practice";
  date: string;
  score: number;
  max: number;
  marks: Mark[];
}
export interface Met {
  format: string;
  region: string;
  best: Mark;
}

/** One case, finished. */
export interface Sitting {
  caseId: string;
  jurisdiction: string;
  role: string;
  score: number;
  xp: number;
  date: string;
}

export interface Achievement {
  id: string;
  name: string;
  how: string;
  have: number;
  need: number;
}

/** What's been finished in the later games. */
export interface Finished {
  filed: readonly { caseId: string; score: number }[];
  served: readonly { scenario: string; met: number; fell: boolean }[];
  settled: readonly { crisis: string; seat: string; score: number; signed: boolean }[];
}
export function achievements(played: readonly Played[], met: readonly Met[], sittings: readonly Sitting[] = [], done: Finished = { filed: [], served: [], settled: [] }): Achievement[] {
  const dailies = played.filter((p) => p.kind === "daily");
  const clean = met.filter((m) => m.best === "clean").length;
  const passed = new Set(sittings.filter((s) => s.score >= 80 && s.role !== "researcher").map((s) => s.jurisdiction));
  const judged = new Set(sittings.filter((s) => s.role === "judge").map((s) => s.caseId));
  const argued = sittings.some((s) => (s.role === "petitioner" || s.role === "respondent") && judged.has(s.caseId));
  return [
    { id: "first", name: "First Edition", how: "Finish a daily five", have: dailies.length, need: 1 },
    { id: "full", name: "Full Marks", how: "Score 500 on a daily five", have: dailies.some((p) => p.score === 500) ? 1 : 0, need: 1 },
    { id: "week", name: "Seven Sittings", how: "Play the daily seven days running", have: longestStreak(dailies.map((p) => p.date)), need: 7 },
    { id: "fooled", name: "Not Fooled", how: "See through three false attributions", have: met.filter((m) => m.format === "attribution" && m.best !== "missed").length, need: 3 },
    { id: "home", name: "Home Ground", how: "Get ten Indian questions right without a hint", have: met.filter((m) => m.region === "india" && m.best === "clean").length, need: 10 },
    { id: "bench", name: "First Sitting", how: "Hand down a judgment", have: judged.size, need: 1 },
    { id: "both", name: "Both Sides of the Room", how: "Judge a case, and argue the same one", have: argued ? 1 : 0, need: 1 },
    { id: "scholar", name: "Constitutional Scholar", how: "Score 80 or more in India, the UK and the US", have: passed.size, need: 3 },
    { id: "paper", name: "On the Record", how: "File a report worth 80 or more", have: done.filed.some((f) => f.score >= 80) ? 1 : 0, need: 1 },
    { id: "files", name: "Empty In-Tray", how: "File a report on all twelve investigations", have: new Set(done.filed.map((f) => f.caseId)).size, need: 12 },
    { id: "term", name: "Still Standing", how: "Get to the end of a term without falling", have: done.served.some((s) => !s.fell) ? 1 : 0, need: 1 },
    { id: "word", name: "As Promised", how: "Finish a term having done all three things you said you would", have: done.served.some((s) => s.met === 3) ? 1 : 0, need: 1 },
    { id: "treaty", name: "Ink on Paper", how: "Get an agreement signed in the Crisis Room", have: done.settled.some((s) => s.signed) ? 1 : 0, need: 1 },
    { id: "chairs", name: "Every Chair", how: "Settle one crisis from all four seats", have: Math.max(0, ...[...new Set(done.settled.map((s) => s.crisis))].map((c) => new Set(done.settled.filter((s) => s.crisis === c && s.signed).map((s) => s.seat)).size)), need: 4 },
    { id: "historian", name: "Political Historian", how: "Get a hundred questions right without a hint", have: clean, need: 100 },
  ].map((a) => ({ ...a, have: Math.min(a.have, a.need) }));
}
