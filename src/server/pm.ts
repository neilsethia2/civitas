/** Everything the simulator can be asked to do. The engine, the seed, and what hasn't happened yet stay here. */
import { z } from "zod";
import { SCENARIOS, scenarioOf } from "../content/pm";
import { FROM, STREET, type StreetMood } from "../content/pm/street";
import type { Effect, Gauge, Ind, Look, Measure, Scenario, Side, Sure } from "../content/pm/types";
import type { Source } from "../content/types";
import {
  agrees, blocked, divide, effectsOf, historyRun, judgeAim, look, measureOf, movers, range, replayTerm, termXp, weightOf,
  type Bill, type Note, type Level, type Shocks, type TermAction, type TermStart, type TermState,
} from "../engine/pm";
import { Refusal, type Keeper } from "./service";

const id = z.string().max(24);
const picks = z.record(id, id);
const action = z.discriminatedUnion("t", [
  z.object({ t: z.literal("do"), measure: id, option: id.optional() }),
  z.object({ t: z.literal("give"), measure: id, concession: id }),
  z.object({ t: z.literal("answer"), event: id, choice: id }),
  z.object({ t: z.literal("offer"), talks: id, terms: picks }),
  z.object({ t: z.literal("sack"), post: id, person: id }),
  z.object({ t: z.literal("month") }),
]);
export const termRequest = z.union([
  z.object({ op: z.literal("list") }),
  z.object({ op: z.literal("open"), scenario: id, length: z.number().int().min(12).max(60), aims: z.array(id).length(3), cabinet: picks, shocks: z.enum(["history", "shuffled", "calm"]), level: z.enum(["kind", "fair", "unkind"]).default("fair") }),
  z.object({ op: z.literal("resume"), token: z.string().max(120_000) }),
  z.object({ op: z.literal("act"), token: z.string().max(120_000), action }),
]);
export type TermRequest = z.input<typeof termRequest>;
export interface TermSave extends TermStart { v: 1; actions: TermAction[] }

export interface Chip { text: string; when: string; sure: Sure; good: boolean | null }
export interface PaperPublic {
  id: string; dept: string; title: string; brief: string; way: Measure["way"]; minor: boolean;
  options: { id: string; label: string; why?: string; chips: Chip[] }[]; chips: Chip[];
  more: string; assume: string; instead?: string; give: { id: string; to: string; text: string }[];
  then?: { text: string; source?: Source };
}
export interface Pack {
  id: string; country: string; title: string; office: string; oath: string; from: Scenario["from"]; line: string; situation: string[]; lengths: Scenario["lengths"];
  lower: string; upper: string;
  gauges: (Omit<Gauge, "start"> & { start: number })[];
  posts: { id: string; name: string; people: { id: string; name: string; about: string; note: string }[] }[];
  papers: PaperPublic[];
  blocs: { id: string; name: string; seats: [number, number]; yours: boolean }[];
  countries: Scenario["countries"];
  aims: { id: string; text: string }[];
  sources: Source[];
  /** How close the model comes to the record when it's given the decisions that were really taken. */
  check: { label: string; was: number; got: number; unit: string; digits: number; source: Source }[];
}
export interface Moved { cause: string; by: number }
export interface GaugeView { id: Ind; now: number; was: number; path: number[]; made: Moved[]; moved: Moved[] }
export interface BillView { measure: string; title: string; option?: string; stage: Bill["stage"]; house: string; since: number; held: number; votes: Bill["votes"]; given: string[]; count: { ayes: number; noes: number; need: string; by: { bloc: string; ayes: number; noes: number }[] } | null }
export interface EventView { id: string; title: string; body: string; because: string; month: number; choices: { id: string; label: string; open: boolean }[]; source?: Source }
export interface TalksView { id: string; title: string; with: string; intro: string; rounds: number; said: string; state: "open" | "signed" | "gone"; chosen: Record<string, string>; terms: { id: string; label: string; options: { id: string; label: string; chips: Chip[] }[] }[] }
export interface PaperView { no: string | null; yes: string; against: string; yesLine: string; noLine: string; count: { ayes: number; noes: number } | null }
/** One thing, and the thing that brought it on. */
export interface Step { id: string; kind: "did" | "event" | "talks"; title: string; month: number; chose?: string; from: string[] }
export interface TermReport {
  aims: { text: string; got: 0 | 1 | 2; say: string }[];
  gauges: { id: Ind; from: number; to: number }[];
  bills: { title: string; result: string; votes: { house: string; ayes: number; noes: number; month: number }[] }[];
  mattered: { cause: string; month: number; did: { gauge: string; by: number; good: boolean | null }[] }[];
  unplanned: string[];
  unresolved: string[];
  xp: number; months: number; fell: string | null;
}
export interface TermView {
  scenario: string; month: number; length: number; shocks: Shocks; acts: number;
  gauges: GaugeView[];
  cabinet: Record<string, { person: string; loyal: number; since: number }>; left: TermState["left"];
  papers: Record<string, PaperView>; done: TermState["done"];
  bills: BillView[]; events: EventView[]; past: { id: string; title: string; month: number; chose: string; after: string; because: string }[];
  talks: TalksView[]; coming: string[];
  notes: Note[];
  countries: { id: string; sides: Record<Side, { now: number; was: number }>; why: string[] }[];
  blocs: Record<string, number>;
  aims: { id: string; text: string; got: 0 | 1 | 2 }[];
  level: Level;
  /** What the people in the street would tell you, if you asked. */
  street: { id: string; name: string; does: string; mood: StreetMood; line: string }[];
  chain: Step[];
  say: string | null;
  report: TermReport | null;
}
export type TermReply = { token: string; pack?: Pack; view: TermView };

/* ---- words ---- */
const WORDS: Record<string, string> = {
  trend: "The long-run trend", start: "What you inherited", inherited: "What was already on its way", imports: "Factories short of imports", rates: "Interest rates", lenders: "What lenders think of you",
  slack: "Spare capacity", purse: "Prices rising faster than pay", anchor: "What people have got used to", currency: "The weaker rupee", shortages: "Shortages", cycle: "Growth, or the lack of it", interest: "Interest on the debt",
  borrowing: "Borrowing", growing: "Growth and inflation, which shrink it", stalling: "An economy too slow to make jobs", trade: "Buying more abroad than you sell", "bought in": "The Reserve Bank spending some of it", "imports cut off": "Ships turned away", bank: "The Bank of England",
  rate: "Bank Rate", outlook: "A weak economy", base: "Where you started", honeymoon: "Being new", growth: "Growth", prices: "Prices", jobs: "Jobs", services: "Public services", time: "Time in office", polls: "The polls", books: "The state of your borrowing",
  reserves: "Money in the bank", "won a vote": "Winning a confidence vote",
};
const LOCAL: Record<string, Record<string, string>> = { ambara: { currency: "The weaker crown", "bought in": "The Central Bank spending some of it", imports: "Boats and builders short of supplies", "imports cut off": "Ships turned away" } };
export function causeName(sc: Scenario, cause: string): string {
  if (LOCAL[sc.id]?.[cause]) return LOCAL[sc.id]![cause]!;
  const [k, x] = [cause.slice(0, 2), cause.slice(2)];
  if (k === "m:") return measureOf(sc, x)?.title ?? x;
  if (k === "e:") return sc.happenings.find((h) => h.id === x)?.title ?? x;
  if (k === "t:") return sc.talks.find((t) => t.id === x)?.title ?? x;
  if (k === "p:") return sc.posts.flatMap((p) => p.people).find((p) => p.id === x)?.name ?? x;
  return WORDS[cause] ?? cause;
}
const SIDES: Record<Side, string> = { trade: "trade with", trust: "trust from", security: "security ties with" };
/** One effect, as it would be put to a minister: what, which way, how much and when. */
function chip(sc: Scenario, e: Effect): Chip | null {
  if (e.hidden || e.by === 0) return null;
  const [lo, hi] = range(e);
  const up = e.by > 0;
  const g = sc.gauges.find((x) => x.id === e.on);
  const n = (x: number) => { const a = Math.abs(x); return a >= 10 ? a.toFixed(0) : a >= 1 ? a.toFixed(1).replace(/\.0$/, "") : a.toFixed(a < 0.1 ? 2 : 1); };
  const span = (unit = "") => { const a = n(up ? lo : hi), b = n(up ? hi : lo); return a === b || e.sure === "certain" ? `${n(e.by)}${unit}` : `${a} to ${b}${unit}`; };
  const way = (up: string, down: string) => (e.by > 0 ? up : down);
  let text: string, good: boolean | null = null;
  if (g) { const unit = g.unit.startsWith("%") ? " points" : g.unit === "$ bn" ? " billion dollars" : ""; text = e.on === "rupee" ? `The rupee ${way("falls", "rises")} ${span(" per cent")}` : g.unit === "out of 100" ? `${g.name} ${way("up", "down")} ${span()}` : `${g.name} ${way("up", "down")} ${span(unit)}`; good = g.good === 0 ? null : (g.good > 0) === up; }
  else if (e.on === "push") { text = `Growth ${way("up", "down")} by about ${span(" points")}`; good = up; }
  else if (e.on === "pot") { text = `The country can grow ${way("faster", "more slowly")}, by ${span(" a year")}`; good = up; }
  else if (e.on === "flow") { text = `${span(" billion dollars")} a month ${way("more coming in", "more going out")}`; good = up; }
  else {
    const [k, who, side] = e.on.split(":");
    if (k === "bloc") { const b = sc.blocs.find((x) => x.id === who)!; text = `${b.name}: ${way("warmer", "cooler")}`; good = up; }
    else { const c = sc.countries.find((x) => x.id === who)!; text = `${way("More", "Less")} ${SIDES[side as Side]} ${c.id === "us" ? "the United States" : c.id === "gulf" ? "the Gulf" : c.name}`; good = up; }
  }
  const t = e.from + e.over;
  const when = e.from <= 1 && e.over <= 3 ? "soon" : t <= 9 ? "within the year" : t <= 20 ? "in a year or two" : "over several years";
  return { text, when: e.hold ? `${when}, for a while` : when, sure: e.sure, good };
}
const chips = (sc: Scenario, es: readonly Effect[]) => es.map((e) => chip(sc, e)).filter((x): x is Chip => !!x);

const checks = new Map<string, Pack["check"]>();
function checkOf(sc: Scenario): Pack["check"] {
  let c = checks.get(sc.id);
  if (!c) {
    const s = historyRun(sc, 60);
    c = sc.outturn.map((o) => { const p = s.past[o.ind]; const cut = p.slice(Math.max(0, o.month - 11), o.month + 1); const g = sc.gauges.find((x) => x.id === o.ind)!; return { label: o.label, was: o.was, got: o.year ? cut.reduce((a, b) => a + b, 0) / cut.length : p[o.month]!, unit: g.unit, digits: 1, source: o.source }; });
    checks.set(sc.id, c);
  }
  return c;
}
export function packOf(sc: Scenario): Pack {
  return {
    id: sc.id, country: sc.country, title: sc.title, office: sc.office, oath: sc.oath, from: sc.from, line: sc.line, situation: sc.situation, lengths: sc.lengths, lower: sc.lower, upper: sc.upper,
    gauges: sc.gauges,
    posts: sc.posts.map((p) => ({ id: p.id, name: p.name, people: p.people.map(({ id: i, name, about, note }) => ({ id: i, name, about, note })) })),
    papers: sc.measures.map((m) => ({
      id: m.id, dept: m.dept, title: m.title, brief: m.brief, way: m.way, minor: !!m.minor, chips: m.options ? [] : chips(sc, effectsOf(m)),
      options: m.options?.map((o) => ({ id: o.id, label: o.label, why: o.why, chips: chips(sc, effectsOf(m, o.id)) })) ?? [],
      more: m.say.more, assume: m.say.assume, instead: m.instead, give: m.give?.map(({ id: g, to, text }) => ({ id: g, to, text })) ?? [], then: m.then,
    })),
    blocs: sc.blocs.map((b) => ({ id: b.id, name: b.name, seats: b.seats, yours: !!b.yours })), countries: sc.countries, aims: sc.aims.map(({ id: a, text }) => ({ id: a, text })), sources: sc.sources, check: checkOf(sc),
  };
}

/** Who would make the case for it in this cabinet, and who'd make the case against. */
function voices(sc: Scenario, s: TermState, m: Measure): { yes: string; against: string } {
  const all = Object.entries(s.cabinet).map(([post, c]) => { const who = sc.posts.find((p) => p.id === post)!.people.find((x) => x.id === c.person)!; return { post, id: who.id, x: agrees(who.lean, m) }; });
  const own = all.find((a) => a.post === m.dept) ?? all[0]!;
  const foe = all.find((a) => a.post === m.foe) ?? all[0]!;
  const rest = (not: string, sort: number) => [...all].filter((a) => a.id !== not).sort((a, b) => sort * (b.x - a.x))[0]!;
  const yes = own.x >= 0 ? own : rest(own.id, 1);
  const against = own.x < 0 ? own : foe.id !== yes.id && foe.x <= 0.3 ? foe : rest(yes.id, -1);
  return { yes: yes.id, against: against.id };
}

export function termView(save: TermSave, s = replayTerm(find(save.scenario), save, save.actions)): TermView {
  const sc = find(save.scenario);
  const L: Look = look(sc, s);
  const name = (c: string) => causeName(sc, c);
  const named = (xs: { cause: string; by: number }[]) => { const by = new Map<string, number>(); for (const x of xs) by.set(name(x.cause), (by.get(name(x.cause)) ?? 0) + x.by); return [...by].map(([cause, b]) => ({ cause, by: b })).filter((x) => Math.abs(x.by) > 0.04).sort((a, b) => Math.abs(b.by) - Math.abs(a.by)); };
  const bill = (b: Bill): BillView => {
    const m = measureOf(sc, b.measure)!;
    const live = typeof b.stage === "number" && b.held === 0;
    const v = live ? divide(sc, s, { id: m.id, way: m.way, stance: m.stance ?? {}, rebels: m.rebels, give: m.give }, b.given, b.stage as 0 | 1) : null;
    return { measure: b.measure, title: m.title, option: b.option, stage: b.stage, house: b.stage === 1 ? sc.upper : sc.lower, since: b.since, held: b.held, votes: b.votes, given: b.given, count: v && { ayes: v.ayes, noes: v.noes, by: v.by, need: m.way === "amend" ? "It needs two thirds of those voting, and more than half of the whole House." : "It needs more ayes than noes." } };
  };
  const fired = s.events.map((e) => ({ e, h: sc.happenings.find((x) => x.id === e.id)! }));
  const open = (t: Scenario["talks"][number]) => !s.ended && t.when(L) && (s.talks[t.id]?.state ?? "open") === "open";
  return {
    scenario: sc.id, month: s.month, length: save.length, shocks: save.shocks, acts: s.acts, level: save.level ?? "fair", chain: chainOf(sc, s),
    street: (STREET[sc.id] ?? []).map((c) => { const [, mood, line] = c.says.find(([when]) => when(L))!; return { id: c.id, name: c.name, does: c.does, mood, line }; }),
    gauges: sc.gauges.map((g) => ({ id: g.id, now: s.past[g.id][s.past[g.id].length - 1]!, was: s.past[g.id][Math.max(0, s.past[g.id].length - 2)]!, path: s.past[g.id].map((x) => Math.round(x * 100) / 100), made: named(Object.entries(s.n[g.id]).map(([cause, by]) => ({ cause, by }))).slice(0, 9), moved: named(movers(s, g.id, 12)).slice(0, 6) })),
    cabinet: s.cabinet, left: s.left,
    papers: Object.fromEntries(sc.measures.map((m) => { const v = voices(sc, s, m); const vote = m.way === "order" || m.way === "cabinet" ? null : divide(sc, s, { id: m.id, way: m.way, stance: m.stance ?? {}, rebels: m.rebels, give: m.give }, [], 0); return [m.id, { no: blocked(sc, s, m), yes: v.yes, against: v.against, yesLine: m.say.yes, noLine: m.say.no, count: vote && { ayes: vote.ayes, noes: vote.noes } }]; })),
    done: s.done, bills: s.bills.map(bill),
    events: fired.filter((x) => x.e.choice === null).map(({ e, h }) => ({ id: h.id, title: h.title, body: h.body, because: h.because, month: e.month, source: h.source, choices: h.choices.map((c) => ({ id: c.id, label: c.label, open: !c.needs || c.needs(L) })) })),
    past: fired.filter((x) => x.e.choice !== null).map(({ e, h }) => { const c = h.choices.find((x) => x.id === e.choice)!; return { id: h.id, title: h.title, month: e.month, chose: c.label, after: c.after, because: h.because }; }),
    talks: sc.talks.filter((t) => open(t) || (s.talks[t.id] && s.talks[t.id]!.state !== "open")).map((t) => { const st = s.talks[t.id]; return { id: t.id, title: t.title, with: t.with, intro: t.intro, rounds: st?.rounds ?? t.rounds, said: st?.said ?? "", state: st?.state ?? "open", chosen: st?.terms ?? {}, terms: t.terms.map((k) => ({ id: k.id, label: k.label, options: k.options.map((o) => ({ id: o.id, label: o.label, chips: chips(sc, o.effects) })) })) }; }),
    coming: sc.talks.filter((t) => !s.talks[t.id] && !t.when(L) && s.month < 12 && !(t.id === "coalition")).map((t) => `${t.title}. ${t.needs}`),
    notes: s.notes,
    countries: sc.countries.map((c) => ({ id: c.id, sides: Object.fromEntries((["trade", "trust", "security"] as const).map((k) => [k, { now: L.rel(c.id, k), was: c.start[k] }])) as Record<Side, { now: number; was: number }>, why: [...new Set((["trade", "trust", "security"] as const).flatMap((k) => Object.keys(s.rel[c.id]![k])).filter((x) => x !== "start").map(name))] })),
    blocs: Object.fromEntries(sc.blocs.map((b) => [b.id, L.bloc(b.id)])),
    aims: save.aims.map((a) => { const j = judgeAim(sc, s, sc.aims.find((x) => x.id === a)!); return { id: j.id, text: j.text, got: j.got }; }),
    say: s.idle, report: s.ended ? reportOf(sc, save, s) : null,
  };
}
/** Only what led to something, or came from something. A decision that nothing followed is left out. */
function chainOf(sc: Scenario, s: TermState): Step[] {
  const from = FROM[sc.id] ?? {};
  const all: Step[] = [
    ...s.done.filter((d) => d.inForce !== null).map((d): Step => ({ id: `m:${d.measure}`, kind: "did", title: measureOf(sc, d.measure)!.title, month: d.inForce!, from: [] })),
    ...Object.entries(s.talks).filter(([, t]) => t.state !== "open").map(([k, t]): Step => ({ id: `t:${k}`, kind: "talks", title: sc.talks.find((x) => x.id === k)!.title, month: t.month, chose: t.state === "signed" ? "Signed" : "They walked out", from: [] })),
    ...s.events.map((e): Step => { const h = sc.happenings.find((x) => x.id === e.id)!; return { id: `e:${e.id}`, kind: "event", title: h.title, month: e.month, chose: h.choices.find((c) => c.id === e.choice)?.label, from: from[e.id] ?? [] }; }),
  ];
  const has = (id: string, by: number) => all.find((x) => x.id === id && x.month <= by);
  for (const x of all) x.from = x.from.filter((f) => has(f, x.month));
  const used = new Set(all.flatMap((x) => (x.from.length ? [x.id, ...x.from] : [])));
  return all.filter((x) => used.has(x.id)).sort((a, b) => a.month - b.month);
}
function reportOf(sc: Scenario, save: TermSave, s: TermState): TermReport {
  const L = look(sc, s);
  const aims = save.aims.map((a) => judgeAim(sc, s, sc.aims.find((x) => x.id === a)!));
  const causes = [...new Set(s.done.filter((d) => d.inForce !== null).map((d) => `m:${d.measure}`).concat(s.events.filter((e) => e.choice).map((e) => `e:${e.id}`), Object.keys(s.talks).filter((t) => s.talks[t]!.state !== "open").map((t) => `t:${t}`)))];
  const when = (c: string) => (c[0] === "m" ? s.done.find((d) => `m:${d.measure}` === c)?.month : c[0] === "e" ? s.events.find((e) => `e:${e.id}` === c)?.month : s.talks[c.slice(2)]?.month) ?? 0;
  const did = (c: string) => sc.gauges.map((g) => { const xs = s.pastParts[g.id].map((p) => p[c] ?? 0); const by = xs.reduce((a, b) => (Math.abs(b) > Math.abs(a) ? b : a), 0); return { gauge: g.name, by, rank: Math.abs(by) / (Math.abs(g.start) * 0.1 + 0.4), good: g.good === 0 ? null : g.good > 0 === by > 0 }; }).filter((x) => x.rank > 0.25).sort((a, b) => b.rank - a.rank).slice(0, 3).map(({ gauge, by, good }) => ({ gauge, by, good }));
  const met = aims.reduce((n, a) => n + a.got / 2, 0);
  return {
    aims: aims.map(({ text, got, say }) => ({ text, got, say })),
    gauges: sc.gauges.map((g) => ({ id: g.id, from: s.past[g.id][0]!, to: s.past[g.id][s.month]! })),
    bills: s.bills.map((b) => ({ title: measureOf(sc, b.measure)!.title, result: b.stage === "law" ? "Passed" : b.stage === "lost" ? "Lost" : "Never finished", votes: b.votes.map((v) => ({ house: v.chamber ? sc.upper : sc.lower, ayes: v.ayes, noes: v.noes, month: v.month })) })),
    mattered: causes.map((c) => ({ c, w: weightOf(s, c) })).sort((a, b) => b.w - a.w).slice(0, 5).map(({ c }) => ({ cause: causeName(sc, c), month: when(c), did: did(c) })),
    unplanned: [...new Set(s.live.filter((l) => l.landed && l.effect.hidden && l.effect.why).map((l) => l.effect.why!))],
    unresolved: sc.unresolved.filter((u) => u.when(L)).map((u) => u.say),
    xp: termXp(s.month, met, s.ended!.why === "fell"), months: s.month, fell: s.ended!.why === "fell" ? s.ended!.text : null,
  };
}
function find(x: string): Scenario {
  const sc = scenarioOf(x);
  if (!sc) throw new Refusal("There's no country under that name yet.");
  return sc;
}

export interface TermEnv { keeper: Keeper<TermSave>; seed: () => number; requireApproval: boolean }
const may = (x: Scenario, env: TermEnv) => x.review.status === "approved" || (!env.requireApproval && x.review.status === "source-checked");
export function handleTerm(raw: unknown, env: TermEnv): { packs: Pack[] } | TermReply {
  const parsed = termRequest.safeParse(raw);
  if (!parsed.success) throw new Refusal("That request didn't make sense to the server.");
  const req = parsed.data;
  if (req.op === "list") return { packs: SCENARIOS.filter((x) => may(x, env)).map(packOf) };
  if (req.op === "open") {
    const sc = find(req.scenario);
    if (new Set(req.aims).size !== 3 || req.aims.some((a) => !sc.aims.some((x) => x.id === a))) throw new Refusal("Choose three things to be judged by.");
    if (!sc.lengths.some(([n]) => n === req.length)) throw new Refusal("That isn't one of the lengths.");
    const save: TermSave = { v: 1, scenario: sc.id, length: req.length, aims: req.aims, cabinet: req.cabinet, shocks: req.shocks, level: req.level, seed: env.seed(), actions: [] };
    return { token: env.keeper.seal(save), pack: packOf(sc), view: termView(save) };
  }
  const save = env.keeper.open(req.token);
  if (!save) throw new Refusal("This government can't be read any more. You'll have to form a new one.");
  const sc = find(save.scenario);
  if (req.op === "resume") return { token: req.token, pack: packOf(sc), view: termView(save) };
  if (save.actions.length >= 900) throw new Refusal("This government has gone on long enough.");
  const next: TermSave = { ...save, actions: [...save.actions, req.action as TermAction] };
  const s = replayTerm(sc, next, next.actions);
  // A move that did nothing isn't kept, or a slip would spend nothing and still be there.
  return s.idle ? { token: req.token, view: { ...termView(save), say: s.idle } } : { token: env.keeper.seal(next), view: termView(next, s) };
}
