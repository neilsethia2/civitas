/**
 * A government, month by month. No AI, no clock and no chance that isn't seeded: the same start and the same decisions
 * always give the same country back.
 *
 * Every number is kept as the sum of its causes. Growth of 1.3 is a trend of 5.6, less 3.1 for want of imports, less 0.9 for
 * the budget, and so on, so "why is it like this?" always has an exact answer.
 */
import type { Aim, Effect, Happening, Ind, Look, Measure, Option, Scenario, Side, Sure, Target } from "../content/pm/types";

export type Shocks = "history" | "shuffled" | "calm";
/** Kind: four big things a month and steadier friends. Fair: three. Unkind: two, and nobody tells you what a paper will do. */
export type Level = "kind" | "fair" | "unkind";
export interface TermStart { scenario: string; length: number; aims: string[]; cabinet: Record<string, string>; shocks: Shocks; seed: number; /** Missing means fair, which is how every government began before there was a choice. */ level?: Level }
export type TermAction =
  | { t: "do"; measure: string; option?: string }
  | { t: "give"; measure: string; concession: string }
  | { t: "answer"; event: string; choice: string }
  | { t: "offer"; talks: string; terms: Record<string, string> }
  | { t: "sack"; post: string; person: string }
  | { t: "month" };

export type Parts = Record<string, number>;
export interface Vote { chamber: 0 | 1; month: number; ayes: number; noes: number; out: number; passed: boolean; by: { bloc: string; ayes: number; noes: number }[] }
export interface Bill { measure: string; option?: string; since: number; stage: 0 | 1 | "law" | "lost"; given: string[]; votes: Vote[]; held: number }
export interface Live { cause: string; effect: Effect; at: number; by: number; landed: boolean }
export interface Open { id: string; month: number; choice: string | null }
export interface Done { measure: string; option?: string; month: number; inForce: number | null }
export interface Note { month: number; text: string; tone: "good" | "bad" | "plain" }
export interface Chair { person: string; loyal: number; since: number }
export interface TalksState { rounds: number; state: "open" | "signed" | "gone"; terms: Record<string, string>; said: string; month: number }
export interface TermState {
  month: number;
  n: Record<Ind, Parts>;
  past: Record<Ind, number[]>;
  pastParts: Record<Ind, Parts[]>;
  gap: number; over: number;
  live: Live[]; bills: Bill[]; events: Open[]; done: Done[]; notes: Note[];
  cabinet: Record<string, Chair>; left: { post: string; person: string; month: number; how: "sacked" | "resigned" }[];
  rel: Record<string, Record<Side, Parts>>; bloc: Record<string, Parts>;
  talks: Record<string, TalksState>;
  acts: number;
  ended: { why: "term" | "fell"; text: string } | null;
  idle: string | null;
}
export const ACTS: Record<Level, number> = { kind: 4, fair: 3, unkind: 2 };
export const actsOf = (s: Pick<TermStart, "level">) => ACTS[s.level ?? "fair"];
const COUNT = ["", "one", "two", "three", "four"];
const full = (s: TermStart) => `You've done ${COUNT[actsOf(s)]} big things this month. It'll have to wait.`;

/* ---- chance ---- */
const hash = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
/** A number from 0 to 1 that depends only on the seed and what it's for. */
export const roll = (seed: number, what: string) => { let t = (seed ^ hash(what)) >>> 0; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const CHANCE: Record<Sure, number> = { certain: 1, likely: 0.82, uncertain: 0.5 };
const SPREAD: Record<Sure, number> = { certain: 0.08, likely: 0.25, uncertain: 0.5 };

export const sum = (p: Parts) => Object.values(p).reduce((a, b) => a + b, 0);
const LEVEL = new Set<string>(["push", "pot", "flow", "prices", "deficit", "yield"]);
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
const PERCENT = new Set<Ind>(["approval", "allies", "party", "services", "lenders"]);
export const shown = (k: Ind, p: Parts) => { const x = sum(p); return PERCENT.has(k) ? clamp(x, 0, 100) : k === "reserves" ? Math.max(0.1, x) : k === "jobs" || k === "poverty" ? Math.max(1, x) : x; };
const INDS: Ind[] = ["growth", "prices", "jobs", "deficit", "debt", "reserves", "rupee", "rate", "yield", "approval", "allies", "party", "services", "poverty", "lenders"];

export const measureOf = (sc: Scenario, id: string) => sc.measures.find((m) => m.id === id);
/** The effects of one setting of a measure. */
export function effectsOf(m: Measure, option?: string): Effect[] {
  const o = m.options?.find((x) => x.id === option) ?? m.options?.[0];
  const scale = o?.scale ?? 1;
  return [...m.effects.map((e) => ({ ...e, by: e.by * scale })), ...(o?.effects ?? [])];
}
export const range = (e: Effect): [number, number] => { const s = SPREAD[e.sure]; const a = e.by * (1 - s), b = e.by * (1 + s); return a < b ? [a, b] : [b, a]; };

function begin(sc: Scenario, start: TermStart): TermState {
  const g = (k: Ind) => sc.gauges.find((x) => x.id === k)?.start ?? 0;
  const e = sc.economy;
  const n = Object.fromEntries(INDS.map((k) => [k, { start: g(k) }])) as unknown as Record<Ind, Parts>;
  n.growth = { trend: e.potential, start: g("growth") - e.potential };
  n.prices = { anchor: e.anchor, start: g("prices") - e.anchor };
  const s: TermState = {
    month: 0, n, past: Object.fromEntries(INDS.map((k) => [k, [g(k)]])) as Record<Ind, number[]>, pastParts: Object.fromEntries(INDS.map((k) => [k, [{ ...n[k] }]])) as Record<Ind, Parts[]>,
    gap: e.gap, over: e.overvalued, live: [], bills: [], events: [], done: [], notes: [],
    cabinet: {}, left: [], rel: {}, bloc: {}, talks: {}, acts: actsOf(start), ended: null, idle: null,
  };
  for (const c of sc.countries) s.rel[c.id] = { trade: { start: c.start.trade }, trust: { start: c.start.trust }, security: { start: c.start.security } };
  for (const b of sc.blocs) s.bloc[b.id] = { start: b.warm };
  for (const p of sc.posts) { const who = p.people.find((x) => x.id === start.cabinet[p.id]) ?? p.people[0]!; seat(sc, start, s, p.id, who.id); }
  return s;
}
function seat(sc: Scenario, start: TermStart, s: TermState, post: string, person: string) {
  const who = sc.posts.find((p) => p.id === post)!.people.find((x) => x.id === person)!;
  s.cabinet[post] = { person, loyal: 60, since: s.month };
  launch(start, s, `p:${person}`, who.brings);
}
/** Puts a set of effects in motion. What's uncertain is settled here, once, by the seed. */
function launch(start: TermStart, s: TermState, cause: string, effects: readonly Effect[], delay = 0) {
  effects.forEach((e, i) => {
    const key = `${cause}:${s.month}:${i}:${e.on}`;
    if (roll(start.seed, `${key}:if`) > CHANCE[e.sure]) return;
    const by = e.by * (1 + SPREAD[e.sure] * (roll(start.seed, `${key}:size`) * 2 - 1));
    s.live.push({ cause, effect: e, at: s.month + delay + e.from, by, landed: false });
  });
}

export function look(sc: Scenario, s: TermState): Look {
  return {
    month: s.month, v: (k) => shown(k, s.n[k]), start: (k) => s.past[k][0]!,
    did: (m, o) => s.done.some((d) => d.measure === m && d.inForce !== null && (!o || d.option === o)),
    since: (m) => { const d = [...s.done].reverse().find((x) => x.measure === m && x.inForce !== null); return d ? s.month - d.inForce! : null; },
    had: (e) => s.events.some((x) => x.id === e), rel: (c, side) => clamp(sum(s.rel[c]![side]), 0, 100), bloc: (b) => clamp(sum(s.bloc[b]!), 0, 100),
    weeks: shown("reserves", s.n.reserves) / (sc.economy.imports / 52),
    signed: (t) => s.talks[t]?.state === "signed", term: (t, k) => (s.talks[t]?.state === "signed" ? s.talks[t]!.terms[k] ?? null : null),
  };
}

/* ---- votes ---- */
/** How a chamber would divide. With a seed it's the vote itself; without one it's the whips' count. */
export function divide(sc: Scenario, s: TermState, what: { id: string; way: Measure["way"] | "confidence"; stance: Record<string, number>; rebels?: number; give?: Measure["give"] }, given: readonly string[], chamber: 0 | 1, seed?: number): Omit<Vote, "month"> {
  const by = sc.blocs.map((b) => {
    const seats = b.seats[chamber];
    const warm = clamp(sum(s.bloc[b.id]!), 0, 100);
    const sway = seed === undefined ? 0 : (roll(seed, `${what.id}:${s.month}:${chamber}:${b.id}`) - 0.5) * 0.05;
    if (b.yours) {
      const party = shown("party", s.n.party);
      const gone = clamp((what.rebels ?? 0) * (1.35 - party / 100) * 0.35 + Math.max(0, 45 - party) * 0.006 + 0.004 + sway * (what.rebels ?? 0), 0, 0.5);
      const noes = Math.round(seats * gone * 0.6);
      return { bloc: b.id, ayes: seats - noes - Math.round(seats * gone * 0.4), noes };
    }
    const sweet = what.give?.some((g) => g.to === b.id && given.includes(g.id)) ? 0.75 : 0;
    const x = clamp((what.stance[b.id] ?? -0.4) + (warm - 50) / 55 + sweet, -1, 1) + sway;
    if (x >= 0.2) return { bloc: b.id, ayes: Math.round(seats * clamp(0.72 + x * 0.28, 0, 1)), noes: Math.round(seats * clamp(0.14 - x * 0.14, 0, 1)) };
    if (x <= -0.2) return { bloc: b.id, ayes: Math.round(seats * clamp(0.1 + x * 0.1, 0, 1)), noes: Math.round(seats * clamp(0.72 - x * 0.28, 0, 1)) };
    return { bloc: b.id, ayes: Math.round(seats * 0.15), noes: Math.round(seats * 0.15) };
  });
  const ayes = by.reduce((n, x) => n + x.ayes, 0), noes = by.reduce((n, x) => n + x.noes, 0);
  const total = sc.blocs.reduce((n, b) => n + b.seats[chamber], 0);
  return { chamber, ayes, noes, out: total - ayes - noes, by, passed: what.way === "amend" ? ayes * 3 >= (ayes + noes) * 2 && ayes * 2 > total : ayes > noes };
}
const billOf = (m: Measure) => ({ id: m.id, way: m.way, stance: m.stance ?? {}, rebels: m.rebels, give: m.give });

/* ---- one month ---- */
function turn(sc: Scenario, start: TermStart, s: TermState) {
  const e = sc.economy;
  const say = (text: string, tone: Note["tone"] = "plain") => s.notes.push({ month: s.month, text, tone });
  for (const o of s.events.filter((x) => x.choice === null && x.month < s.month)) {
    const ev = sc.happenings.find((h) => h.id === o.id)!;
    o.choice = ev.silent;
    const c = ev.choices.find((x) => x.id === ev.silent)!;
    launch(start, s, `e:${ev.id}`, c.effects);
    say(`${ev.title}: you didn't answer, so it was settled without you. ${c.after}`, "bad");
  }
  votes(sc, start, s, say);
  if (s.ended) return;
  s.month += 1;
  s.acts = actsOf(start);

  /* What's in motion this month, by cause. */
  const level: Record<string, Parts> = {};
  const add = (p: Parts, cause: string, x: number) => { if (x) p[cause] = (p[cause] ?? 0) + x; };
  for (const l of s.live) {
    const t = s.month - l.at;
    if (t < 1) continue;
    l.landed = true;
    const { on, over, hold } = l.effect;
    if (LEVEL.has(on)) {
      if (hold !== undefined && t > hold) continue;
      add((level[on] ??= {}), l.cause, l.by * Math.min(1, t / Math.max(1, over)));
      // Money taken out of or put into the economy is felt for a year or so.
      if (on === "deficit" && t <= Math.max(1, over) + 14) add((level.push ??= {}), l.cause, l.by * e.multiplier * Math.min(1, t / Math.max(1, over)));
    } else if (t <= Math.max(1, over)) step(s, on, l.cause, l.by / Math.max(1, over), add);
    else if (hold !== undefined && t > hold && t <= hold + 1) step(s, on, l.cause, -l.by, add);
  }
  // What was already on its way when you got here.
  const { ramp, until, fades } = e.legacy;
  const left = Math.min(1, s.month / ramp, Math.max(0, 1 - (s.month - until) / fades));
  if (e.legacy.growth) add((level.push ??= {}), "inherited", e.legacy.growth * left);
  if (e.legacy.prices) add((level.prices ??= {}), "inherited", e.legacy.prices * left);
  const lv = (k: string) => level[k] ?? {};
  const was = (k: Ind) => shown(k, s.n[k]);
  const ease = (k: Ind, target: Parts, a: number) => {
    const old = s.n[k];
    const next: Parts = {};
    for (const c of new Set([...Object.keys(old), ...Object.keys(target)])) { const x = (old[c] ?? 0) + a * ((target[c] ?? 0) - (old[c] ?? 0)); if (Math.abs(x) > 0.004) next[c] = x; }
    s.n[k] = next;
  };
  const merge = (...ps: Parts[]) => { const out: Parts = {}; for (const p of ps) for (const [c, x] of Object.entries(p)) add(out, c, x); return out; };

  const weeks = was("reserves") / (e.imports / 52);
  const short = e.external ? Math.max(0, 11 - weeks) : 0;
  const pot = e.potential + sum(lv("pot"));
  const world = (was("lenders") - 50) / 50;

  ease("growth", merge({ trend: e.potential }, lv("pot"), lv("push"), {
    imports: -short * 0.44, rates: -0.22 * (was("rate") - was("prices") * 0.5 - e.neutral), lenders: world * (e.external ? 1.1 : 0.8),
    slack: -0.2 * s.gap, purse: e.external ? 0 : -0.3 * (was("prices") - 2.4),
  }), 0.15);
  const g = was("growth");
  s.gap = clamp(s.gap + (g - pot) / 12, -12, 8);

  // Prices: what's bought abroad, how busy the economy is, and what people have got used to.
  const fell = e.external ? (sum(s.n.rupee) / (s.past.rupee[Math.max(0, s.past.rupee.length - 12)] ?? sum(s.n.rupee)) - 1) * 100 : 0;
  const soft = { ...s.n.prices };
  for (const c of Object.keys(lv("prices"))) delete soft[c];
  for (const c of Object.keys(soft)) if (/^[met]:|^inherited$/.test(c)) delete soft[c];
  s.n.prices = soft;
  ease("prices", { anchor: e.anchor, slack: 0.28 * s.gap, currency: Math.max(0, fell) * e.pass, shortages: short * 0.3, rates: e.external ? -0.35 * (was("rate") - 10) : 0 }, e.external ? 0.13 : 0.1);
  s.n.prices = merge(s.n.prices, lv("prices"));
  const p = was("prices");

  const jobs0 = s.n.jobs;
  if (sc.gauges.some((x) => x.id === "jobs")) { const d = -1.25 * (g - 1.42) / 12; add(jobs0, g >= 1.5 ? "growing" : "stalling", d); }
  const start0 = s.past.deficit[0]!;
  const interest = (was("debt") - s.past.debt[0]!) * (e.external ? 0.07 : 0.035);
  s.n.deficit = merge({ start: start0, cycle: -0.34 * (s.gap - e.gap) * (e.external ? 0.5 : 1), interest }, lv("deficit"));
  add(s.n.debt, "borrowing", was("deficit") / 12);
  add(s.n.debt, "growing", (-was("debt") * (g + (e.external ? p : Math.min(p, 2.2)))) / 1200);

  if (e.external) {
    // A currency that stays put while prices rise gets dearer to everybody else, and they buy less.
    s.over += (p - 4) / 12 * (s.n.rupee["float"] !== undefined ? 0.2 : 1) * 0.55;
    const flow = merge({ trade: e.flow - Math.max(0, s.over) * 0.011, lenders: world * 0.2 }, lv("flow"));
    for (const [c, x] of Object.entries(flow)) add(s.n.reserves, c, x);
    if (sum(s.n.reserves) < 0.25) add(s.n.reserves, "imports cut off", 0.25 - sum(s.n.reserves));
    if (sum(s.n.reserves) > e.imports * 0.72) add(s.n.reserves, "bought in", (e.imports * 0.72 - sum(s.n.reserves)) * 0.3);
  }
  if (e.freeBank) {
    const core = e.anchor + 0.28 * s.gap + (g > 2 ? Math.max(0, p - 3) * 0.3 : 0);
    const want = Math.max(0.5, 2.6 + 1.4 * (core - 2) + 0.35 * s.gap);
    add(s.n.rate, "bank", clamp(want - was("rate"), -0.25, 0.25) * (s.month % 3 === 0 ? 1 : 0));
    s.n.yield = merge({ start: 2.5, rate: was("rate") * 0.5, borrowing: 0.1 * (was("deficit") - 3.2), lenders: -world * 1.6, outlook: 0.16 * s.gap + 0.55 }, lv("yield"));
  }

  /* People and politics. */
  const nrm = e.normal;
  const honey = 9 * Math.exp(-s.month / 9);
  const fade = (k: Ind, rest: Parts, a: number) => { const kept: Parts = {}; for (const [c, x] of Object.entries(s.n[k])) if (!(c in rest) && c !== "start") { const y = x * (1 - a); if (Math.abs(y) > 0.05) kept[c] = y; } const base: Parts = {}; for (const c of Object.keys(rest)) base[c] = (s.n[k][c] ?? 0) + 0.14 * (rest[c]! - (s.n[k][c] ?? 0)); return merge(kept, base); };
  const settled = (k: Ind, rest: Parts, a: number) => { if ("start" in s.n[k]) { s.n[k] = { ...s.n[k], ...rest }; delete s.n[k].start; } s.n[k] = fade(k, rest, a); };
  const at = (k: Ind) => s.past[k][0]!;
  settled("approval", {
    base: at("approval") - 9, honeymoon: honey, growth: 1.5 * (g - nrm.growth), prices: -(e.external ? 0.75 : 1.7) * (p - nrm.prices), ...(nrm.jobs ? { jobs: -3.2 * (was("jobs") - nrm.jobs) } : {}),
    services: 0.22 * (was("services") - at("services")), time: -Math.min(7, s.month * 0.14),
  }, 0.055);
  const a = was("approval");
  settled("allies", { base: at("allies"), polls: 0.35 * (a - at("approval")), time: -Math.min(6, s.month * 0.1) }, 0.03);
  settled("party", { base: at("party"), polls: 0.28 * (a - at("approval")), time: -Math.min(5, s.month * 0.08) }, 0.06);
  settled("lenders", { base: at("lenders"), books: -2.1 * (was("deficit") - start0), ...(e.external ? { reserves: clamp(weeks - 2.4, -3, 14) * 1.5 } : {}), prices: -0.5 * Math.max(0, p - nrm.prices - 2) }, 0.03);
  settled("services", { base: at("services"), growth: 0.5 * (g - nrm.growth) }, 0.012);
  if (sc.gauges.some((x) => x.id === "poverty")) { add(s.n.poverty, "growth", -0.21 * (g - 2.4) / 12); add(s.n.poverty, "prices", 0.09 * Math.max(0, p - 9) / 12); }

  for (const [post, c] of Object.entries(s.cabinet)) { c.loyal = clamp(c.loyal + (58 - c.loyal) * 0.03, 0, 100); void post; }
  for (const k of INDS) { s.past[k].push(shown(k, s.n[k])); s.pastParts[k].push({ ...s.n[k] }); }

  const L = look(sc, s);
  happen(sc, start, s, L);
  if (s.month >= start.length) s.ended = { why: "term", text: "Your time is up." };
}
function step(s: TermState, on: Target, cause: string, by: number, add: (p: Parts, c: string, x: number) => void) {
  const [k, id, side] = on.split(":");
  if (k === "rel") add(s.rel[id!]![side as Side], cause, by);
  else if (k === "bloc") add(s.bloc[id!]!, cause, by);
  else if (k === "rupee") { const x = (sum(s.n.rupee) * by) / 100; add(s.n.rupee, cause, x); s.over -= by * 0.85; }
  else add(s.n[k as Ind], cause, by);
}

function votes(sc: Scenario, start: TermStart, s: TermState, say: (t: string, tone?: Note["tone"]) => void) {
  for (const b of s.bills) {
    if (b.stage === "law" || b.stage === "lost") continue;
    const m = measureOf(sc, b.measure)!;
    if (b.held > 0) { b.held -= 1; if (b.held === 0) enact(sc, start, s, b, m, say); continue; }
    const v = { ...divide(sc, s, billOf(m), b.given, b.stage, start.seed), month: s.month };
    b.votes.push(v);
    const house = v.chamber ? sc.upper : sc.lower;
    if (!v.passed) {
      if (v.chamber === 1 && sc.upperDelay) { b.held = 9; say(`${m.title}: beaten in the ${house}, ${v.ayes} to ${v.noes}. It can be made law without them, but not for nine months.`, "bad"); continue; }
      b.stage = "lost";
      launch(start, s, `m:${m.id}`, LOST);
      say(`${m.title}: lost in the ${house}, ${v.ayes} to ${v.noes}.`, "bad");
      if (m.way === "money") { s.ended = { why: "fell", text: `The ${house} voted down your budget by ${v.noes} to ${v.ayes}. A government that can't get its money has to go, and yours has gone.` }; return; }
      continue;
    }
    say(`${m.title}: through the ${house}, ${v.ayes} to ${v.noes}.`, "good");
    // The upper house can talk about money. It can't stop it.
    if (v.chamber === 1 || m.way === "money") enact(sc, start, s, b, m, say);
    else b.stage = 1;
  }
}
const LOST: Effect[] = [{ on: "approval", by: -3, from: 0, over: 1, sure: "certain" }, { on: "party", by: -5, from: 0, over: 1, sure: "certain" }, { on: "allies", by: -4, from: 0, over: 1, sure: "certain" }, { on: "lenders", by: -4, from: 0, over: 1, sure: "certain" }];
function enact(sc: Scenario, start: TermStart, s: TermState, b: Bill, m: Measure, say: (t: string, tone?: Note["tone"]) => void) {
  b.stage = "law";
  const d = [...s.done].reverse().find((x) => x.measure === m.id)!;
  d.inForce = s.month;
  launch(start, s, `m:${m.id}`, effectsOf(m, b.option));
  for (const g of m.give?.filter((x) => b.given.includes(x.id)) ?? []) launch(start, s, `m:${m.id}`, g.effects);
  if (b.votes.length > 1 || m.way !== "money") say(`${m.title} is law.`, "good");
}

function happen(sc: Scenario, start: TermStart, s: TermState, L: Look) {
  const fire = (h: Happening) => s.events.push({ id: h.id, month: s.month, choice: null });
  let room = 2;
  for (const h of sc.happenings) {
    if (!room) break;
    if (s.events.some((x) => x.id === h.id)) continue;
    const due = h.history === undefined ? null : start.shocks === "history" ? h.history : start.shocks === "calm" ? -1 : 2 + Math.floor(roll(start.seed, `when:${h.id}`) * 56);
    if (due !== null && due !== s.month) continue;
    if (!h.when(L)) continue;
    if (due === null && roll(start.seed, `${h.id}:${s.month}`) > h.odds) continue;
    fire(h);
    room -= 1;
  }
  // A minister who has been overruled too often goes.
  for (const [post, c] of Object.entries(s.cabinet)) if (c.loyal < 18 && s.month - c.since > 2) {
    const p = sc.posts.find((x) => x.id === post)!;
    const who = p.people.find((x) => x.id === c.person)!;
    s.left.push({ post, person: who.id, month: s.month, how: "resigned" });
    launch(start, s, `p:${who.id}`, [{ on: "approval", by: -3, from: 0, over: 1, sure: "certain" }, { on: "party", by: -7, from: 0, over: 1, sure: "certain" }]);
    const next = p.people.find((x) => !s.left.some((l) => l.person === x.id)) ?? p.people.find((x) => x.id !== who.id)!;
    seat(sc, start, s, post, next.id);
    s.notes.push({ month: s.month, tone: "bad", text: `${who.name} has resigned. The letter says that it has been a privilege, and then goes on for two pages. ${next.name} takes over.` });
  }
  // When the numbers have gone, somebody calls a vote.
  const shaky = L.v("allies") < 21 || L.v("party") < 19;
  const last = s.notes.some((n) => n.text.startsWith("Confidence vote") && s.month - n.month < 7);
  if (shaky && !last && s.month > 2) {
    const stance = Object.fromEntries(sc.blocs.map((b) => [b.id, b.warm >= 50 ? 0.25 : -0.55]));
    const v = divide(sc, s, { id: "confidence", way: "confidence", stance, rebels: 0.25 }, [], 0, start.seed);
    s.notes.push({ month: s.month, tone: v.passed ? "plain" : "bad", text: `Confidence vote: ${v.ayes} to ${v.noes}. ${v.passed ? "You're still here. It was closer than it looked." : "You've lost."}` });
    if (!v.passed) s.ended = { why: "fell", text: `You lost a vote of confidence in the ${sc.lower}, ${v.ayes} to ${v.noes}.` };
    else for (const k of ["allies", "party"] as const) s.n[k]["won a vote"] = (s.n[k]["won a vote"] ?? 0) + 12;
  }
}

/* ---- the player's moves ---- */
/** Why something can't be done now, or null. */
export function blocked(sc: Scenario, s: TermState, m: Measure): string | null {
  if (s.bills.some((b) => b.measure === m.id && b.stage !== "law" && b.stage !== "lost")) return "It's already before the House.";
  const last = [...s.done].reverse().find((d) => d.measure === m.id);
  const lost = s.bills.some((b) => b.measure === m.id && b.stage === "lost");
  if (last && !lost && m.again === undefined) return "You've done this.";
  if (last && lost && s.month - last.month < 8) return "It was beaten. Nobody will look at it again for a few months.";
  if (last && m.again !== undefined && s.month - last.month < m.again) return `It's too soon to do this again. Give it ${m.again - (s.month - last.month)} more months.`;
  if (m.needs && !m.needs.ok(look(sc, s))) return m.needs.why;
  return null;
}
export const agrees = (lean: Partial<Record<string, number>>, m: Measure) => Object.entries(m.lean).reduce((n, [k, x]) => n + (lean[k] ?? 0) * x!, 0);

export function replayTerm(sc: Scenario, start: TermStart, actions: readonly TermAction[]): TermState {
  const s = begin(sc, start);
  for (const a of actions) apply(sc, start, s, a);
  return s;
}
function apply(sc: Scenario, start: TermStart, s: TermState, a: TermAction) {
  s.idle = null;
  if (s.ended) { s.idle = "It's over."; return; }
  if (a.t === "month") { turn(sc, start, s); return; }
  if (a.t === "do") {
    const m = measureOf(sc, a.measure);
    const no = !m ? "No such paper." : blocked(sc, s, m) ?? (!m.minor && s.acts < 1 ? full(start) : null);
    if (no || !m) { s.idle = no; return; }
    if (!m.minor) s.acts -= 1;
    const option = m.options ? (m.options.find((o) => o.id === a.option) ?? m.options[0]!).id : undefined;
    const now = m.way === "order" || m.way === "cabinet";
    s.done.push({ measure: m.id, option, month: s.month, inForce: now ? s.month : null });
    for (const [post, c] of Object.entries(s.cabinet)) {
      const who = sc.posts.find((p) => p.id === post)!.people.find((x) => x.id === c.person)!;
      const x = agrees(who.lean, m);
      const near = post === m.dept ? 1.6 : 0.7;
      c.loyal = clamp(c.loyal + (x < 0 ? x * 7 * near : Math.min(1, x) * 4 * near), 0, 100);
    }
    if (now) { launch(start, s, `m:${m.id}`, effectsOf(m, option)); s.notes.push({ month: s.month, tone: "plain", text: `${m.title}. ${m.way === "order" ? "Signed." : "Agreed in cabinet."}` }); }
    else { s.bills.push({ measure: m.id, option, since: s.month, stage: 0, given: [], votes: [], held: 0 }); s.notes.push({ month: s.month, tone: "plain", text: `${m.title}. It goes to the ${sc.lower} this month.` }); }
    return;
  }
  if (a.t === "give") {
    const b = s.bills.find((x) => x.measure === a.measure && x.stage !== "law" && x.stage !== "lost");
    const g = measureOf(sc, a.measure)?.give?.find((x) => x.id === a.concession);
    if (!b || !g || b.given.includes(g.id)) { s.idle = "There's nothing to offer there."; return; }
    b.given.push(g.id);
    return;
  }
  if (a.t === "answer") {
    const o = s.events.find((x) => x.id === a.event && x.choice === null);
    const h = sc.happenings.find((x) => x.id === a.event);
    const c = h?.choices.find((x) => x.id === a.choice);
    if (!o || !h || !c || (c.needs && !c.needs(look(sc, s)))) { s.idle = "That's been dealt with."; return; }
    o.choice = c.id;
    launch(start, s, `e:${h.id}`, c.effects);
    s.notes.push({ month: s.month, tone: "plain", text: `${h.title}: ${c.after}` });
    return;
  }
  if (a.t === "sack") {
    const p = sc.posts.find((x) => x.id === a.post);
    const now = s.cabinet[a.post];
    if (!p || !now || now.person === a.person || !p.people.some((x) => x.id === a.person) || s.left.some((l) => l.person === a.person)) { s.idle = "That can't be done."; return; }
    if (s.acts < 1) { s.idle = full(start); return; }
    s.acts -= 1;
    s.left.push({ post: a.post, person: now.person, month: s.month, how: "sacked" });
    launch(start, s, `p:${now.person}`, [{ on: "party", by: -4, from: 0, over: 1, sure: "certain" }]);
    seat(sc, start, s, a.post, a.person);
    const nm = (id: string) => p.people.find((x) => x.id === id)!.name;
    s.notes.push({ month: s.month, tone: "plain", text: `${nm(now.person)} is out as ${p.name}. ${nm(a.person)} is in.` });
    return;
  }
  if (a.t === "offer") {
    const t = sc.talks.find((x) => x.id === a.talks);
    const st = t && (s.talks[t.id] ??= { rounds: t.rounds, state: "open", terms: {}, said: "", month: s.month });
    const L = look(sc, s);
    if (!t || !st || st.state !== "open" || !t.when(L)) { s.idle = "They aren't at the table."; if (t && st && !st.said && st.state === "open") delete s.talks[t.id]; return; }
    const picked = t.terms.map((k) => ({ k, o: k.options.find((x) => x.id === a.terms[k.id]) ?? k.options[0]! }));
    const give = picked.reduce((n, x) => n + x.o.them, 0);
    const need = t.need(L);
    st.terms = Object.fromEntries(picked.map((x) => [x.k.id, x.o.id]));
    st.month = s.month;
    if (give >= need) {
      st.state = "signed"; st.said = t.lines.yes;
      launch(start, s, `t:${t.id}`, [...t.always, ...picked.flatMap((x) => x.o.effects)]);
      s.notes.push({ month: s.month, tone: "good", text: `${t.title}: signed.` });
      return;
    }
    st.rounds -= 1;
    if (st.rounds <= 0) { st.state = "gone"; st.said = t.lines.gone; launch(start, s, `t:${t.id}`, t.gone); s.notes.push({ month: s.month, tone: "bad", text: `${t.title}: they've walked out.` }); return; }
    const worst = [...picked].sort((x, y) => (Math.max(...y.k.options.map((o) => o.them)) - y.o.them) - (Math.max(...x.k.options.map((o) => o.them)) - x.o.them))[0]!;
    st.said = `${need - give <= 2 ? t.lines.near : t.lines.far} ${worst.k.sore}`;
  }
}

/* ---- looking back ---- */
/** What has moved a number over the last so many months, biggest first. */
export function movers(s: TermState, k: Ind, months: number): { cause: string; by: number }[] {
  const h = s.pastParts[k];
  const now = s.n[k], then = h[Math.max(0, h.length - 1 - months)]!;
  return [...new Set([...Object.keys(now), ...Object.keys(then)])].map((cause) => ({ cause, by: (now[cause] ?? 0) - (then[cause] ?? 0) })).filter((x) => Math.abs(x.by) > 0.04).sort((a, b) => Math.abs(b.by) - Math.abs(a.by));
}
export const judgeAim = (sc: Scenario, s: TermState, a: Aim) => { const r = a.test(look(sc, s)); return { id: a.id, text: a.text, got: r, say: a.say[r] }; };
/** How much each decision ended up moving things, in units that can be compared. */
const WORTH: Partial<Record<Ind, number>> = { growth: 1, prices: 0.7, jobs: 1.4, deficit: 1, reserves: 0.5, approval: 0.16, allies: 0.1, party: 0.1, services: 0.16, poverty: 1, lenders: 0.08, rupee: 0.25, yield: 1.2 };
export function weightOf(s: TermState, cause: string): number {
  return INDS.reduce((n, k) => n + (WORTH[k] ?? 0) * Math.max(...s.pastParts[k].map((p) => Math.abs(p[cause] ?? 0))), 0);
}
export const termXp = (months: number, aims: number, fell: boolean) => Math.round(months * 6 + aims * 35 + (fell ? 0 : 40));

/** Plays the scenario with what was really decided, to see how far the model is from what really happened. */
export function historyRun(sc: Scenario, months: number, seed = 7): TermState {
  const start: TermStart = { scenario: sc.id, length: 60, aims: [], cabinet: {}, shocks: "history", seed };
  const s = begin(sc, start);
  const act = (a: TermAction) => apply(sc, start, s, a);
  for (let m = 0; m < months; m++) {
    for (const t of sc.historyTalks.filter((x) => x.month === m)) act({ t: "offer", talks: t.talks, terms: t.terms });
    for (const h of sc.history.filter((x) => x.month === m)) { act({ t: "do", measure: h.measure, option: h.option }); for (const g of measureOf(sc, h.measure)?.give ?? []) act({ t: "give", measure: h.measure, concession: g.id }); }
    for (const e of s.events.filter((x) => x.choice === null)) act({ t: "answer", event: e.id, choice: sc.historyEvents[e.id] ?? sc.happenings.find((x) => x.id === e.id)!.choices[0]!.id });
    act({ t: "month" });
  }
  return s;
}
export type { Option };
