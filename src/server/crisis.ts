/** Everything Crisis Room can be asked to do. A seat is only ever sent its own brief, its own papers and what the others chose to say. */
import { z } from "zod";
import { CRISES, crisisOf } from "../content/crisis";
import type { Branch, Crisis, CrisisDoc, Mark, Objective, Seat } from "../content/crisis/types";
import { asks, assessCrisis, begin, crisisXp, dayIndex, holds, isSummit, levelOf, MAX_FLAGS, meanTrust, metIn, offered, onTable, others, readDraft, replay, seatOf, stageOf, standing, tale, years, type Criterion, type CrisisAction, type CrisisStart, type CrisisState, type Deal, type Feed, type Level, type Promise_, type Tabled, type Talk } from "../engine/crisis";
import { Refusal, type Keeper } from "./service";

const id = z.string().max(24);
const token = z.string().max(200_000);
const action = z.discriminatedUnion("t", [
  z.object({ t: z.literal("say"), to: id, text: z.string().trim().min(2).max(400), show: id.optional() }),
  z.object({ t: z.literal("promise"), to: id, clause: id, option: id }),
  z.object({ t: z.literal("answer"), id, choice: id }),
  z.object({ t: z.literal("ask"), id }),
  z.object({ t: z.literal("flag"), a: id, b: id }),
  z.object({ t: z.literal("public"), id }),
  z.object({ t: z.literal("table"), deal: z.record(id, id), cites: z.array(id).max(6), note: z.string().trim().max(300) }),
  z.object({ t: z.literal("end") }),
  z.object({ t: z.literal("vote") }),
]);
export const crisisRequest = z.union([
  z.object({ op: z.literal("list") }),
  z.object({ op: z.literal("open"), crisis: id, seat: id, temper: z.union([z.literal(-1), z.literal(0), z.literal(1)]), pace: z.number().int().min(3).max(5), alone: z.boolean() }),
  z.object({ op: z.literal("resume"), token }),
  z.object({ op: z.literal("act"), token, action }),
  z.object({ op: z.literal("read"), token, text: z.string().trim().min(3).max(2000) }),
]);
export type CrisisRequest = z.input<typeof crisisRequest>;
export interface CrisisSave extends CrisisStart { v: 1; actions: CrisisAction[] }

export type SeatPublic = Pick<Seat, "id" | "name" | "capital" | "line" | "about" | "envoy">;
export type MapView = { shapes: Crisis["map"]["shapes"]; lines: { d: string; kind: string }[]; marks: Omit<Mark, "if">[] };
export type Dossier = Pick<Crisis, "id" | "title" | "kind" | "place" | "line" | "minutes" | "difficulty" | "situation" | "history" | "inForce" | "bodies" | "known" | "unverified" | "unknown" | "days"> & { seats: SeatPublic[]; map: MapView; approved: boolean };
export type PaperHeld = Omit<CrisisDoc, "held" | "when" | "weighs" | "settled" | "truth"> & { standing: "confirmed" | "contradicted" | "unconfirmed"; round: number; shown: string[] };
export interface ClauseView { id: string; title: string; short: string; ask: string; fresh: boolean; options: { id: string; label: string; spoken: string; home: Level; fresh: boolean }[] }
export interface Letter { id: string; from: string; text: string; choices: { id: string; label: string }[] }
export interface CrisisResult {
  total: number; criteria: Criterion[]; xp: number;
  signed: string[]; deal: Deal | null; note: string;
  cards: { seat: string; aims: (Objective & { got: boolean })[]; open: string[]; secret: string }[];
  secrets: { holder: string; truth: string; out: boolean }[];
  papers: { name: string; from: string; truth: string; had: boolean; standing: string }[];
  meters: { id: string; name: string; unit: string; digits: number; good: 1 | -1; path: number[]; base: number[] }[];
  badYear: string;
  tale: { year: number; text: string; good: boolean | null }[];
  road: { took: Branch; other: { title: string; body: string }; tension: number; trust: number; why: string };
  epilogue: string;
}
export interface CrisisView {
  crisis: string; seat: string; temper: number; pace: number; alone: boolean;
  round: number; day: string; stage: 1 | 2 | 3 | 4 | 5 | 6; summit: boolean; daysLeft: number; moves: number;
  tension: number; mood: Record<string, { now: number; was: number }>;
  brief: Seat["brief"]; aims: (Objective & { got: boolean | null })[];
  turn: { title: string; body: string[] } | null;
  map: MapView;
  clauses: ClauseView[]; papers: PaperHeld[]; flags: { a: string; b: string; why: string | null }[]; flagsLeft: number;
  letters: Letter[]; replies: { round: number; from: string; asked: string; said: string; back: string }[];
  inquiries: { id: string; to: string; what: string }[]; waiting: number;
  publics: { id: string; label: string }[];
  talks: Talk[]; met: string[]; promises: Promise_[]; tabled: Tabled[]; feed: Feed[]; out: string[];
  say: string | null; result: CrisisResult | null;
}
export type CrisisReply = { token: string; view: CrisisView };

const approved = (c: Crisis) => c.review.status === "approved";
const mapView = (c: Crisis, s: CrisisState, me: string): MapView => { const on = (x: { if?: string }) => holds(x.if, { state: s, me }); return { shapes: c.map.shapes, lines: c.map.lines.filter(on).map(({ d, kind }) => ({ d, kind })), marks: c.map.marks.filter(on).map(({ if: _i, ...m }) => m) }; };
const facing = ({ id: i, name, capital, line, about, envoy }: Seat): SeatPublic => ({ id: i, name, capital, line, about, envoy });
function dossier(c: Crisis): Dossier {
  const { id: i, title, kind, place, line, minutes, difficulty, situation, history, inForce, bodies, known, unverified, unknown, days } = c;
  const s = { ...begin(c, { crisis: c.id, seat: c.seats[0]!.id, temper: 0, pace: 4, alone: false }), docs: [] };
  return { id: i, title, kind, place, line, minutes, difficulty, situation, history, inForce, bodies, known, unverified, unknown, days, seats: c.seats.map(facing), map: mapView(c, s, ""), approved: approved(c) };
}

export function crisisView(save: CrisisSave, s = replay(find(save.crisis), save, save.actions)): CrisisView {
  const c = find(save.crisis), me = seatOf(c, save.seat);
  const all = [...c.first, ...c.approaches];
  const deal = s.result ? s.result.deal : s.tabled.at(-1)?.deal ?? null;
  const has = (d: string) => s.docs.some((x) => x.id === d);
  return {
    crisis: c.id, seat: me.id, temper: save.temper, pace: save.pace, alone: save.alone,
    round: s.round, day: c.days[dayIndex(s)]!, stage: stageOf(s), summit: isSummit(s), daysLeft: isSummit(s) ? 0 : (s.branch === "clash" ? 6 : 7) - s.round, moves: s.moves,
    tension: Math.round(s.tension), mood: Object.fromEntries(others(c, me.id).map((x) => [x.id, { now: Math.round(s.trust[x.id]!), was: 50 }])),
    brief: me.brief, aims: metIn(me, deal).map((o) => ({ ...o, got: deal ? o.got : null })),
    turn: s.branch ? c.branch[s.branch] : null,
    map: mapView(c, s, me.id),
    clauses: onTable(c, s).map((k) => ({ id: k.id, title: k.title, short: k.short, ask: k.ask, fresh: !!k.only, options: offered(c, s, k).map((o) => ({ id: o.id, label: o.label, spoken: o.spoken, fresh: !!o.needs, home: levelOf(c, me, k.id, o.id, { state: s, me: me.id, deal }) })) })),
    papers: s.docs.map(({ id: d, round }) => { const { held: _h, when: _w, weighs: _g, settled: _s, truth: _t, ...p } = c.docs.find((x) => x.id === d)!; return { ...p, round, standing: standing(c.docs.find((x) => x.id === d)!, s), shown: s.shown.filter((x) => x.doc === d).map((x) => x.to) }; }),
    flags: s.flags.map((f) => ({ a: f.a, b: f.b, why: f.pair ? c.pairs.find((p) => p.id === f.pair)!.why : null })), flagsLeft: MAX_FLAGS - s.flags.length,
    letters: s.open.map((x) => { const a = all.find((y) => y.id === x)!; return { id: a.id, from: a.from, text: a.text, choices: a.choices.filter((k) => holds(k.if, { state: s, me: me.id })).map(({ id: k, label }) => ({ id: k, label })) }; }),
    replies: s.answered.map((x) => { const a = all.find((y) => y.id === x.id)!, k = a.choices.find((y) => y.id === x.choice)!; return { round: x.round, from: a.from, asked: a.text, said: k.label, back: k.reply }; }),
    inquiries: isSummit(s) ? [] : asks(c, save, s).map(({ id: q, to, what }) => ({ id: q, to, what })), waiting: s.waiting.length,
    publics: c.publics.filter((p) => !s.publics.includes(p.id) && (!p.only || p.only.includes(me.id))).map(({ id: p, label }) => ({ id: p, label })),
    talks: s.talks, met: s.met, promises: s.promises, tabled: s.tabled, feed: s.feed,
    out: c.secrets.filter((x) => s.out.includes(x.id) && (x.holder !== me.id || has(x.proof[0]!))).map((x) => x.holder),
    say: s.say, result: s.result ? resultOf(c, save, s) : null,
  };
}
function resultOf(c: Crisis, save: CrisisSave, s: CrisisState): CrisisResult {
  const marks = assessCrisis(c, save, s), r = s.result!;
  const at = s.path[3]!;
  const took = s.branch!, other = took === "mission" ? "clash" : "mission";
  return {
    ...marks, xp: crisisXp(save, marks.total), signed: r.signed, deal: r.deal, note: r.note,
    cards: c.seats.map((x) => ({ seat: x.id, aims: metIn(x, r.deal), open: x.brief.open, secret: x.brief.secret })),
    secrets: c.secrets.map((x) => ({ holder: x.holder, truth: x.truth, out: s.out.includes(x.id) })),
    papers: c.docs.map((d) => ({ name: d.name, from: d.from, truth: d.truth, had: s.docs.some((x) => x.id === d.id), standing: d.settled?.as ?? "confirmed" })),
    meters: years(c, r.deal).map((y, i) => { const m = c.meters[i]!; return { id: m.id, name: m.name, unit: m.unit, digits: m.digits, good: m.good, path: y.path, base: y.base }; }),
    badYear: c.badYear, tale: tale(c, save, s).map(({ year, text, good }) => ({ year, text, good })),
    road: { took, other: { title: c.branch[other].title, body: c.branch[other].body[0]! }, tension: Math.round(at.tension), trust: Math.round(at.trust),
      why: took === "mission" ? "After four days things were calm enough, and people trusted you enough, for it to go this way. A bit more noise and it wouldn't have." : "After four days there was too much noise and too little trust. What you said in public and the letters you left unanswered both count towards it." },
    epilogue: c.epilogue,
  };
}
function find(x: string): Crisis {
  const c = crisisOf(x);
  if (!c) throw new Refusal("There's no crisis under that name. You may want to enjoy that.");
  return c;
}

export interface CrisisEnv { keeper: Keeper<CrisisSave>; requireApproval: boolean }
export function handleCrisis(raw: unknown, env: CrisisEnv): { crises: Dossier[] } | { deal: Deal } | CrisisReply {
  const parsed = crisisRequest.safeParse(raw);
  if (!parsed.success) {
    const long = parsed.error.issues.some((i) => JSON.stringify(i).includes("too_big"));
    throw new Refusal(long ? "That's too long. Trim it and try again." : "That request didn't make sense to the server.");
  }
  const req = parsed.data;
  const may = (c: Crisis) => approved(c) || (!env.requireApproval && c.review.status === "source-checked");
  if (req.op === "list") return { crises: CRISES.filter(may).map(dossier) };
  if (req.op === "open") {
    const c = find(req.crisis);
    if (!may(c)) throw new Refusal("That crisis hasn't been approved yet.");
    if (!c.seats.some((x) => x.id === req.seat)) throw new Refusal("There's no such seat at this table.");
    const save: CrisisSave = { v: 1, crisis: c.id, seat: req.seat, temper: req.temper, pace: req.pace, alone: req.alone, actions: [] };
    return { token: env.keeper.seal(save), view: crisisView(save) };
  }
  const save = env.keeper.open(req.token);
  if (!save) throw new Refusal("This saved crisis can't be read any more. You'll have to take the seat again.");
  if (req.op === "resume") return { token: req.token, view: crisisView(save) };
  if (req.op === "read") { const c = find(save.crisis); return { deal: readDraft(c, replay(c, save, save.actions), req.text) }; }
  if (save.actions.length >= 200) throw new Refusal("This crisis has gone on long enough. Take the seat again.");
  const next: CrisisSave = { ...save, actions: [...save.actions, req.action as CrisisAction] };
  const state = replay(find(save.crisis), next, next.actions);
  return { token: state.idle ? req.token : env.keeper.seal(next), view: crisisView(state.idle ? save : next, state) };
}
export { meanTrust };
