/**
 * A crisis, played by one government against the others. What a delegation will sign is arithmetic: what each clause is
 * worth to it, set against what it needs, and what it needs moves with trust, tension and what it has been shown.
 */
import type { Approach, Branch, Clause, Crisis, CrisisDoc, News, Seat } from "../content/crisis/types";
import { coversAll, touches, weight } from "./ideas";

export type Deal = Record<string, string>;
export type CrisisAction =
  | { t: "say"; to: string; text: string; show?: string }
  | { t: "promise"; to: string; clause: string; option: string }
  | { t: "answer"; id: string; choice: string }
  | { t: "ask"; id: string }
  | { t: "flag"; a: string; b: string }
  | { t: "public"; id: string }
  | { t: "table"; deal: Deal; cites: string[]; note: string }
  | { t: "end" }
  | { t: "vote" };
export interface CrisisStart { crisis: string; seat: string; temper: -1 | 0 | 1; pace: number; alone: boolean }
export type Level = "like" | "could" | "dislike" | "never";
export interface Verdict { seat: string; signs: boolean; near: boolean; levels: Record<string, Level>; line: string; counters: { clause: string; option: string; enough: boolean }[] }
export interface Talk { round: number; to: string; text: string; show?: string; reply: string; heard: { clause: string; option?: string } | null }
export interface Promise_ { to: string; clause: string; option: string; round: number; broken: boolean }
export interface Tabled { round: number; deal: Deal; cites: string[]; note: string; verdicts: Verdict[] }
export interface Feed { round: number; from: string; text: string; tone: "news" | "you" | "warm" | "cold" }
export interface CrisisState {
  round: number; moves: number; branch: Branch | null; tension: number;
  trust: Record<string, number>; lever: Record<string, number>; swayed: Record<string, string[]>;
  docs: { id: string; round: number }[]; waiting: string[];
  shown: { doc: string; to: string }[]; out: string[]; lied: boolean;
  met: string[]; talks: Talk[]; promises: Promise_[];
  asked: string[]; flags: { a: string; b: string; pair: string | null }[];
  open: string[]; answered: { id: string; choice: string; round: number }[]; publics: string[];
  tabled: Tabled[]; feed: Feed[]; path: { trust: number; tension: number }[];
  result: { signed: string[]; deal: Deal | null; note: string } | null;
  say: string | null; idle: boolean;
}

const clamp = (x: number, lo = 0, hi = 100) => Math.max(lo, Math.min(hi, x));
export const START_TRUST = 50;
const START_TENSION = 46;
export const seatOf = (c: Crisis, id: string) => c.seats.find((s) => s.id === id)!;
export const others = (c: Crisis, me: string) => c.seats.filter((s) => s.id !== me);
export const meanTrust = (s: Pick<CrisisState, "trust">) => { const v = Object.values(s.trust); return v.reduce((a, b) => a + b, 0) / v.length; };
/** Rounds 1 to 4, then two more if there's a mission and one if there's a clash, then the summit. */
export const summitAt = (b: Branch | null) => (b === "clash" ? 6 : 7);
export const isSummit = (s: Pick<CrisisState, "round" | "branch">) => s.branch !== null && s.round === summitAt(s.branch);
export const dayIndex = (s: Pick<CrisisState, "round" | "branch">) => (isSummit(s) ? 6 : s.round - 1);
export const stageOf = (s: Pick<CrisisState, "round" | "branch" | "result">): 1 | 2 | 3 | 4 | 5 | 6 => (s.result ? 6 : isSummit(s) ? 5 : s.round >= 5 ? 4 : s.round >= 2 ? 3 : 2);

/* ---- conditions ---- */
export interface Scene { state: CrisisState; me: string; deal?: Deal | null; signed?: string[] }
export function holds(cond: string | undefined, x: Scene): boolean {
  if (!cond) return true;
  return cond.split("&").every((raw) => {
    let p = raw.trim();
    const not = p.startsWith("!");
    if (not) p = p.slice(1);
    return one(p, x) !== not;
  });
}
function one(p: string, { state: s, me, deal, signed }: Scene): boolean {
  const cmp = /^(tension|trust(?:\.(\w+))?)([<>])(\d+)$/.exec(p);
  if (cmp) {
    const v = cmp[1] === "tension" ? s.tension : cmp[2] ? (s.trust[cmp[2]] ?? 100) : meanTrust(s);
    return cmp[3] === "<" ? v < Number(cmp[4]) : v > Number(cmp[4]);
  }
  if (p === "mission" || p === "clash") return s.branch === p;
  if (p === "signed") return !!deal;
  if (p === "lied") return s.lied;
  const dot = /^(doc|out|me|signs|public)\.([\w-]+)$/.exec(p);
  if (dot) return { doc: s.docs.some((d) => d.id === dot[2]), out: s.out.includes(dot[2]!), me: me === dot[2], signs: !!signed?.includes(dot[2]!), public: s.publics.includes(dot[2]!) }[dot[1] as "doc"];
  const eq = /^(\w+)=([\w,]+)$/.exec(p);
  if (eq) return !!deal && eq[2]!.split(",").includes(deal[eq[1]!] ?? "none");
  throw new Error(`Can't read the condition "${p}"`);
}

/* ---- what a delegation makes of a deal ---- */
const valueOf = (c: Crisis, seat: Seat, clause: string, option: string | undefined) => {
  const row = seat.worth[clause]!;
  return option ? row[1 + c.clauses.find((x) => x.id === clause)!.options.findIndex((o) => o.id === option)]! : row[0]!;
};
const barred = (seat: Seat, clause: string, option: string | undefined, x: Scene) => !!option && seat.never.some((n) => n.clause === clause && n.options.includes(option) && !(n.unless && holds(n.unless, x)));
export const onTable = (c: Crisis, s: Pick<CrisisState, "branch">): Clause[] => c.clauses.filter((k) => !k.only || k.only === s.branch);
export const offered = (c: Crisis, s: Pick<CrisisState, "docs" | "out">, k: Clause) => k.options.filter((o) => !o.needs || s.docs.some((d) => d.id === o.needs) || s.out.includes(o.needs));
export function needOf(start: CrisisStart, s: CrisisState, seat: Seat): number {
  const broken = s.promises.filter((p) => p.to === seat.id && p.broken).length;
  // Nobody signs for somebody they've hardly met.
  const meetings = new Set(s.talks.filter((t) => t.to === seat.id).map((t) => t.round)).size;
  return seat.floor + Math.max(0, 2 - meetings) * 2 + start.temper * 3 - (s.trust[seat.id]! - START_TRUST) * 0.13 + (s.tension - START_TENSION) * 0.06 - (s.lever[seat.id] ?? 0) - Math.min(3, (s.swayed[seat.id]?.length ?? 0) * 1.5) + broken * 4;
}
export function total(c: Crisis, seat: Seat, deal: Deal, x: Scene): number {
  const at = { ...x, deal };
  return onTable(c, x.state).reduce((n, k) => n + valueOf(c, seat, k.id, deal[k.id]), 0) + seat.also.filter((a) => holds(a.if, at)).reduce((n, a) => n + a.n, 0);
}
export const barredIn = (c: Crisis, seat: Seat, deal: Deal, x: Scene) => onTable(c, x.state).filter((k) => barred(seat, k.id, deal[k.id], { ...x, deal })).map((k) => k.id);
export const levelOf = (c: Crisis, seat: Seat, clause: string, option: string | undefined, x: Scene): Level => {
  if (barred(seat, clause, option, x)) return "never";
  // A clause judged with everything around it, so that two things which go together are felt together.
  const deal = { ...(x.deal ?? {}) };
  if (option) deal[clause] = option; else delete deal[clause];
  const extra = seat.also.filter((a) => a.if.includes(`${clause}=`) && holds(a.if, { ...x, deal })).reduce((n, a) => n + a.n, 0);
  const v = valueOf(c, seat, clause, option) + extra;
  return v >= 4 ? "like" : v >= 0 ? "could" : "dislike";
};
export function judge(c: Crisis, start: CrisisStart, s: CrisisState, seat: Seat, deal: Deal): Verdict {
  const x: Scene = { state: s, me: start.seat, deal };
  const need = needOf(start, s, seat);
  const score = (d: Deal) => total(c, seat, d, x) - barredIn(c, seat, d, x).length * 30;
  const now = score(deal) - need;
  const levels = Object.fromEntries(onTable(c, s).map((k) => [k.id, levelOf(c, seat, k.id, deal[k.id], x)]));
  const wish: (Verdict["counters"][number] & { v: number })[] = [];
  if (now < 0) {
    for (const k of onTable(c, s)) for (const o of offered(c, s, k)) {
      if (deal[k.id] === o.id) continue;
      // Nobody asks for a thing they couldn't get home with, or asks for it twice.
      const v = score({ ...deal, [k.id]: o.id }) - need;
      if (v > now + 0.9) wish.push({ clause: k.id, option: o.id, enough: v >= 0, v });
    }
    // The smallest thing that would do it comes first. If nothing would by itself, the biggest help.
    wish.sort((a, b) => (a.enough !== b.enough ? (a.enough ? -1 : 1) : a.enough ? a.v - b.v : b.v - a.v));
  }
  // Two things they'd like, on two different points, so that a no to one isn't the end of it.
  const second = wish.find((w) => w.clause !== wish[0]!.clause);
  const counters = [wish[0], second].filter((w) => !!w).map(({ clause, option, enough }) => ({ clause, option, enough }));
  const signs = now >= 0, near = !signs && now >= -5;
  return { seat: seat.id, signs, near, levels, counters, line: signs ? seat.talk.signs : near ? seat.talk.near : seat.talk.no };
}

/* ---- the clock ---- */
export function begin(c: Crisis, start: CrisisStart): CrisisState {
  const s: CrisisState = {
    round: 1, moves: start.pace, branch: null, tension: START_TENSION, trust: Object.fromEntries(others(c, start.seat).map((x) => [x.id, START_TRUST])), lever: {}, swayed: {},
    docs: [], waiting: [], shown: [], out: [], lied: false, met: [], talks: [], promises: [], asked: [], flags: [], open: [], answered: [], publics: [], tabled: [], feed: [], path: [], result: null, say: null, idle: false,
  };
  c.docs.filter((d) => d.when === 0 && mine(d, start.seat)).forEach((d) => s.docs.push({ id: d.id, round: 0 }));
  arrive(c, start, s, 1);
  s.open.push(...c.first.map((a) => a.id));
  return s;
}
const mine = (d: CrisisDoc, me: string) => d.held === "all" || d.held.includes(me);
const gain = (s: CrisisState, id: string) => { if (!s.docs.some((d) => d.id === id)) s.docs.push({ id, round: s.round }); };
type When = News["at"];
function arrive(c: Crisis, start: CrisisStart, s: CrisisState, at: When) {
  const here = (x: { at: When; if?: string; not?: string[]; to?: string[]; from?: string }) => x.at === at && !x.not?.includes(start.seat) && (!x.to || x.to.includes(start.seat)) && x.from !== start.seat && holds(x.if, { state: s, me: start.seat });
  c.docs.filter((d) => d.when === at && mine(d, start.seat)).forEach((d) => gain(s, d.id));
  for (const n of c.news.filter(here)) { s.feed.push({ round: s.round, from: n.from, text: n.text, tone: "news" }); does(s, n.does ?? "", start.seat); }
  s.open.push(...c.approaches.filter((a) => here(a)).map((a) => a.id));
}
function does(s: CrisisState, text: string, me: string) {
  for (const p of text.split(/\s+/).filter(Boolean)) {
    const n = /^(all|tension|lever\.(\w+)|(\w+))([+-][\d.]+)$/.exec(p);
    if (n) {
      const by = Number(n[4]);
      if (n[1] === "tension") s.tension = clamp(s.tension + by);
      else if (n[1] === "all") for (const k of Object.keys(s.trust)) s.trust[k] = clamp(s.trust[k]! + by);
      else if (n[2]) s.lever[n[2]] = (s.lever[n[2]] ?? 0) + by;
      else if (n[3] !== me) { if (!(n[3]! in s.trust)) throw new Error(`Nobody called ${n[3]}`); s.trust[n[3]!] = clamp(s.trust[n[3]!]! + by); }
    } else if (p.startsWith("doc:")) gain(s, p.slice(4));
    else if (p.startsWith("out:")) { if (!s.out.includes(p.slice(4))) s.out.push(p.slice(4)); }
    else if (p === "lied") s.lied = true;
    else throw new Error(`Can't read "${p}"`);
  }
}
function nextRound(c: Crisis, start: CrisisStart, s: CrisisState) {
  const all = [...c.first, ...c.approaches];
  for (const id of s.open) { const a = all.find((x) => x.id === id)!; if (a.from !== "home") { s.trust[a.from] = clamp(s.trust[a.from]! - 4); s.feed.push({ round: s.round, from: seatOf(c, a.from).name, text: "Wrote to you and had no answer.", tone: "cold" }); } }
  s.open = [];
  s.path.push({ trust: meanTrust(s), tension: s.tension });
  s.round += 1;
  s.met = [];
  s.waiting.forEach((d) => gain(s, d));
  s.waiting = [];
  if (s.round === 5) {
    s.branch = s.tension - (meanTrust(s) - START_TRUST) < 48 ? "mission" : "clash";
    if (s.lied) {
      s.feed.push({ round: 5, from: "Found out", text: seatOf(c, start.seat).brief.caught, tone: "cold" });
      does(s, "all-10 tension+4", start.seat);
      c.secrets.filter((x) => x.holder === start.seat).forEach((x) => does(s, `out:${x.id}`, start.seat));
    }
    s.tension = clamp(s.tension + (s.branch === "mission" ? -6 : 10));
    arrive(c, start, s, s.branch);
  } else if (isSummit(s)) arrive(c, start, s, "summit");
  else if (s.round === 6) arrive(c, start, s, "late");
  else arrive(c, start, s, s.round);
  s.moves = isSummit(s) ? (s.branch === "mission" ? 5 : 4) : start.pace;
}

/* ---- talking ---- */
const THREAT = ["or else", "consequences", "sanction*", "troops", "warship*", "regret it", "regret this", "make you", "you'll pay", "last warning", "ultimatum", "threat*"];
const WANT = ["what do you want", "what do you need", "what matters", "matters most", "priorit*", "red line*", "what are you after", "what would make you sign", "your position", "where do you stand"];
const TRADE = ["in return", "what would it take", "trade", "swap", "what would you give", "give us something", "what can you give", "meet us halfway", "give up", "exchange for", "bargain"];
const HELLO = ["hello", "good morning", "good evening", "good afternoon", "how are you", "thank you", "thanks", "sorry", "apolog*"];
const NEVER_MIND = /\{(o|O|c|C)\}/g;
const big = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
export const fill = (line: string, o: string, k: string) => line.replace(NEVER_MIND, (_m, x: string) => (x === "o" ? o : x === "O" ? big(o) : x === "c" ? k : big(k)));

/** Which clause, and which setting of it, somebody's own words are about. */
export function hear(c: Crisis, s: CrisisState, text: string): { clause: Clause; option?: string } | null {
  const ranked = onTable(c, s).map((k) => {
    const open = offered(c, s, k).filter((o) => coversAll(text, o.words)).sort((a, b) => weight(text, b.words) - weight(text, a.words));
    const w = weight(text, k.words);
    return { clause: k, option: w > 0 ? open[0]?.id : undefined, w: w * 3 + (w > 0 && open.length ? 2 : 0) };
  }).filter((x) => x.w > 0).sort((a, b) => b.w - a.w);
  return ranked[0] ? { clause: ranked[0].clause, ...(ranked[0].option ? { option: ranked[0].option } : {}) } : null;
}
/** Every clause that a piece of free writing seems to settle. The player still has to say yes to each. */
export function readDraft(c: Crisis, s: CrisisState, text: string): Deal {
  const deal: Deal = {};
  for (const line of text.split(/[.;\n]+/)) { const h = hear(c, s, line); if (h?.option) deal[h.clause.id] = h.option; }
  return deal;
}
const pick = (list: string[], n: number) => list[n % list.length]!;
const open_ = (s: CrisisState, id: string) => (s.trust[id]! >= 62 || (s.lever[id] ?? 0) >= 3);

function talkTo(c: Crisis, start: CrisisStart, s: CrisisState, seat: Seat, text: string, show?: string): { reply: string; heard: Talk["heard"]; missed: boolean } {
  const x: Scene = { state: s, me: start.seat };
  const said: string[] = [];
  const before = s.talks.filter((t) => t.to === seat.id);
  const theirs = c.secrets.find((k) => k.holder === seat.id);
  const own = c.secrets.find((k) => k.holder === start.seat);
  if (show) {
    const first = !s.shown.some((k) => k.doc === show && k.to === seat.id);
    if (first) s.shown.push({ doc: show, to: seat.id });
    const d = c.docs.find((k) => k.id === show)!;
    if (theirs && theirs.proof.includes(show) && !s.out.includes(theirs.id)) {
      s.out.push(theirs.id);
      does(s, `${seat.id}-4 lever.${seat.id}+${theirs.lever}`, start.seat);
      return { reply: theirs.admit, heard: null, missed: false };
    }
    if (own && own.proof.includes(show) && !s.out.includes(own.id)) {
      s.out.push(own.id);
      does(s, `${seat.id}+12 lever.${seat.id}+2 tension-3`, start.seat);
      said.push("You didn't have to show me that. I'll remember that you did.");
    } else if (first) {
      if (d.weighs.includes(seat.id)) { (s.swayed[seat.id] ??= []).push(show); does(s, `${seat.id}+3`, start.seat); }
      said.push(seat.talk.paper);
    } else said.push("You've shown me this one.");
  }
  if (theirs && coversAll(text, theirs.words)) {
    if (s.out.includes(theirs.id)) said.push("You've had the truth about that. What do you want to do with it?");
    else if (s.docs.some((d) => theirs.proof.includes(d.id))) said.push(seat.talk.deny, "If you've got a piece of paper, show it to me.");
    else { does(s, `${seat.id}-4`, start.seat); said.push(seat.talk.deny); }
    return { reply: said.join(" "), heard: null, missed: false };
  }
  // In a crisis about warships, saying "warships" isn't a threat.
  const threats = THREAT.filter((t) => !c.clauses.some((k) => k.words[0]!.includes(t)));
  if (touches(text, threats) && !/\b(no|without|not a|isn't a|lift\w*|end\w*|withdraw\w*|pull\w*)\b/i.test(text)) { does(s, `${seat.id}-6 tension+4`, start.seat); return { reply: [...said, seat.talk.threat].join(" "), heard: null, missed: false }; }
  const h = hear(c, s, text);
  if (h?.option) {
    const o = h.clause.options.find((k) => k.id === h.option)!;
    const level = levelOf(c, seat, h.clause.id, o.id, { ...x, deal: s.tabled.at(-1)?.deal ?? null });
    said.push(fill(pick(seat.talk[level], before.length), o.spoken, h.clause.short));
    if (!before.some((t) => t.heard?.clause === h.clause.id)) said.push(seat.on[h.clause.id]!.say);
    else if (open_(s, seat.id)) said.push(seat.on[h.clause.id]!.quiet);
    return { reply: said.join(" "), heard: { clause: h.clause.id, option: o.id }, missed: false };
  }
  if (touches(text, TRADE)) {
    const row = onTable(c, s).map((k) => { const v = offered(c, s, k).map((o) => valueOf(c, seat, k.id, o.id)); return { k, v, spread: Math.max(...v) - Math.min(...v), top: offered(c, s, k)[v.indexOf(Math.max(...v))]! }; }).sort((a, b) => b.spread - a.spread);
    const top = h ? row.find((r) => r.k.id === h.clause.id)! : row[0]!;
    const soft = row.filter((r) => r !== top).at(-1)!;
    said.push(`On ${top.k.short} we'd want ${top.top.spoken}. ${big(soft.k.short)} we could be easier about.`);
    return { reply: said.join(" "), heard: { clause: top.k.id, option: top.top.id }, missed: false };
  }
  if (h) {
    const was = before.some((t) => t.heard?.clause === h.clause.id);
    const line = seat.on[h.clause.id]!;
    said.push(open_(s, seat.id) ? (was ? line.quiet : `${line.say} ${line.quiet}`) : was ? `You've had my answer on ${h.clause.short}. Put a figure to it, or a form of words, and I'll tell you if we can live with it.` : line.say);
    return { reply: said.join(" "), heard: { clause: h.clause.id }, missed: false };
  }
  if (touches(text, WANT)) return { reply: [...said, seat.talk.want].join(" "), heard: null, missed: false };
  if (touches(text, HELLO) && !before.length) return { reply: [...said, seat.talk.hello].join(" "), heard: null, missed: false };
  if (said.length) return { reply: said.join(" "), heard: null, missed: false };
  return { reply: seat.talk.lost, heard: null, missed: true };
}

export const MAX_FLAGS = 8;
export function replay(c: Crisis, start: CrisisStart, actions: readonly CrisisAction[]): CrisisState {
  const s = begin(c, start);
  for (const a of actions) { s.say = null; s.idle = false; if (s.result) { s.idle = true; break; } step(c, start, s, a); }
  return s;
}
const SPENT = "You're out of time today. End the day and start again tomorrow.";
function step(c: Crisis, start: CrisisStart, s: CrisisState, a: CrisisAction) {
  const no = (why: string) => { s.say = why; s.idle = true; };
  const meet = (to: string) => s.met.includes(to) || s.moves > 0;
  const sit = (to: string) => { if (!s.met.includes(to)) { s.met.push(to); s.moves -= 1; s.trust[to] = clamp(s.trust[to]! + 2); } };
  switch (a.t) {
    case "say": {
      const seat = c.seats.find((x) => x.id === a.to);
      if (!seat || seat.id === start.seat) return no("There's nobody there by that name.");
      if (a.show && !s.docs.some((d) => d.id === a.show)) return no("You haven't got that paper.");
      if (!meet(a.to)) return no(SPENT);
      if (s.talks.filter((t) => t.to === a.to && t.round === s.round).length >= 6) return no(`${seat.envoy.name} has another meeting. Try again tomorrow.`);
      const r = talkTo(c, start, s, seat, a.text, a.show);
      if (r.missed) return no(`${seat.envoy.name}: "${r.reply}"`);
      sit(a.to);
      s.talks.push({ round: s.round, to: a.to, text: a.text, ...(a.show ? { show: a.show } : {}), reply: r.reply, heard: r.heard });
      return;
    }
    case "promise": {
      const k = onTable(c, s).find((x) => x.id === a.clause), o = k?.options.find((x) => x.id === a.option), seat = c.seats.find((x) => x.id === a.to);
      if (!k || !o || !seat || seat.id === start.seat) return no("That isn't on the table.");
      if (!meet(a.to)) return no(SPENT);
      if (s.promises.some((p) => p.to === a.to && p.clause === a.clause)) return no(`You've already given ${seat.name} your word on ${k.short}.`);
      const level = levelOf(c, seat, k.id, o.id, { state: s, me: start.seat });
      sit(a.to);
      s.promises.push({ to: a.to, clause: k.id, option: o.id, round: s.round, broken: false });
      if (level === "like") s.trust[a.to] = clamp(s.trust[a.to]! + 7); else if (level === "could") s.trust[a.to] = clamp(s.trust[a.to]! + 2);
      s.talks.push({ round: s.round, to: a.to, text: `You have my word. We'll stand behind ${o.spoken} on ${k.short}.`, reply: level === "like" ? "Then I'll write that down, and so will my minister. Thank you." : level === "could" ? "Noted. It wasn't the thing I lie awake over, but noted." : "That's a promise to somebody else, I think. You'd better give it to them.", heard: { clause: k.id, option: o.id } });
      return;
    }
    case "answer": {
      const all = [...c.first, ...c.approaches];
      const q = all.find((x) => x.id === a.id), ch = q?.choices.find((x) => x.id === a.choice);
      if (!q || !ch || !s.open.includes(a.id) || !holds(ch.if, { state: s, me: start.seat })) return no("That's been dealt with.");
      s.open = s.open.filter((x) => x !== a.id);
      s.answered.push({ id: a.id, choice: ch.id, round: s.round });
      does(s, ch.does, start.seat);
      return;
    }
    case "ask": {
      const q = c.inquiries.find((x) => x.id === a.id);
      if (!q || !asks(c, start, s).some((x) => x.id === a.id)) return no("You've already asked, or there's nobody to ask.");
      if (isSummit(s)) return no("It wouldn't come in time.");
      if (s.moves < 1) return no(SPENT);
      s.moves -= 1; s.asked.push(a.id); s.waiting.push(q.doc);
      return;
    }
    case "flag": {
      const have = (id: string) => s.docs.some((d) => d.id === id);
      if (a.a === a.b || !have(a.a) || !have(a.b)) return no("Pick two papers that you've got.");
      const same = (p: { a: string; b: string }) => (p.a === a.a && p.b === a.b) || (p.a === a.b && p.b === a.a);
      if (s.flags.some(same)) return no("You've already put those two side by side.");
      if (s.flags.length >= MAX_FLAGS) return no("Your analysts have stopped answering the phone. That's enough comparing.");
      const p = c.pairs.find(same);
      s.flags.push({ a: a.a, b: a.b, pair: p?.id ?? null });
      return;
    }
    case "public": {
      const p = c.publics.find((x) => x.id === a.id && (!x.only || x.only.includes(start.seat)));
      if (!p || s.publics.includes(a.id)) return no("You've already said that.");
      if (s.moves < 1) return no(SPENT);
      s.moves -= 1; s.publics.push(p.id);
      does(s, p.does, start.seat);
      s.feed.push({ round: s.round, from: seatOf(c, start.seat).name, text: p.text, tone: "you" });
      return;
    }
    case "table": {
      const deal: Deal = {};
      for (const k of onTable(c, s)) { const o = a.deal[k.id]; if (o && offered(c, s, k).some((x) => x.id === o)) deal[k.id] = o; }
      if (Object.keys(deal).length < 2) return no("There isn't enough in it to send to anyone.");
      if (s.moves < 1) return no(isSummit(s) ? "The chair won't take another draft. Put the last one to the vote." : SPENT);
      const cites = a.cites.filter((id) => s.docs.some((d) => d.id === id)).slice(0, 6);
      s.moves -= 1;
      for (const p of s.promises.filter((x) => !x.broken && deal[x.clause] && deal[x.clause] !== x.option)) {
        p.broken = true;
        s.trust[p.to] = clamp(s.trust[p.to]! - 14);
        s.feed.push({ round: s.round, from: seatOf(c, p.to).name, text: `Has read your draft, and remembers what you said about ${c.clauses.find((k) => k.id === p.clause)!.short}.`, tone: "cold" });
      }
      for (const id of cites) { const d = c.docs.find((x) => x.id === id)!; for (const w of d.weighs) if (w !== start.seat && !s.shown.some((x) => x.doc === id && x.to === w)) { s.shown.push({ doc: id, to: w }); (s.swayed[w] ??= []).push(id); } }
      const verdicts = others(c, start.seat).map((x) => judge(c, start, s, x, deal));
      s.tabled.push({ round: s.round, deal, cites, note: a.note, verdicts });
      return;
    }
    case "end": {
      if (isSummit(s)) return no("The only way out of this room is a vote.");
      nextRound(c, start, s);
      return;
    }
    case "vote": {
      if (!isSummit(s)) return no("There's nothing to vote on until the summit.");
      const last = s.tabled.at(-1);
      const fresh = last ? others(c, start.seat).filter((x) => judge(c, start, s, x, last.deal).signs).map((x) => x.id) : [];
      const signed = last ? [start.seat, ...fresh] : [];
      const stands = !!last && c.needs.every((n) => signed.includes(n));
      s.path.push({ trust: meanTrust(s), tension: s.tension });
      s.result = { signed: stands ? signed : [], deal: stands ? last.deal : null, note: last?.note ?? "" };
      return;
    }
  }
}

/** What can still be asked for. Some questions only occur to you once two papers disagree. */
export const asks = (c: Crisis, start: CrisisStart, s: CrisisState) => c.inquiries.filter((q) => !s.asked.includes(q.id) && !q.not?.includes(start.seat) && !s.docs.some((d) => d.id === q.doc) && (!q.after || s.flags.some((f) => f.pair === q.after)));
export const standing = (d: CrisisDoc, s: Pick<CrisisState, "docs">): "confirmed" | "contradicted" | "unconfirmed" => (d.settled?.by.some((b) => s.docs.some((x) => x.id === b)) ? d.settled.as : "unconfirmed");
export type { Approach };

/* ---- the years after ---- */
const RAMP = [0, 0.3, 0.6, 0.8, 0.92, 1];
export function years(c: Crisis, deal: Deal | null) {
  return c.meters.map((m) => {
    const hit = deal ? Object.entries(deal).map(([k, o]) => m.moves[`${k}:${o}`]).filter((x): x is [number, number] => !!x) : [];
    const path = m.base.map((b, y) => b + hit.reduce((n, [end, bad]) => n + end * RAMP[y]! + (y === 3 ? bad : 0), 0));
    return { id: m.id, path, base: m.base };
  });
}
export const tale = (c: Crisis, start: CrisisStart, s: CrisisState) => c.after.filter((a) => holds(a.if, { state: s, me: start.seat, deal: s.result!.deal, signed: s.result!.signed })).sort((a, b) => a.year - b.year);

/* ---- how it's judged ---- */
export interface Line { got: 0 | 0.5 | 1; say: string }
export interface Criterion { id: string; name: string; weight: number; score: number; lines: Line[] }
export const metIn = (seat: Seat, deal: Deal | null) => seat.objectives.map((o) => ({ ...o, got: !!deal && o.ok.includes(deal[o.clause] ?? "none") }));
export function assessCrisis(c: Crisis, start: CrisisStart, s: CrisisState): { total: number; criteria: Criterion[] } {
  const r = s.result!, me = seatOf(c, start.seat), name = (id: string) => seatOf(c, id).name;
  const goals = metIn(me, r.deal).filter((o) => o.rank !== "give");
  const w = (o: { rank: string }) => (o.rank === "must" ? 3 : 1.5);
  const got = goals.reduce((n, o) => n + (o.got ? w(o) : 0), 0) / goals.reduce((n, o) => n + w(o), 0);
  const signers = r.signed.filter((x) => x !== start.seat);
  const all = signers.length === c.seats.length - 1;
  const kept = s.promises.map((p) => ({ p, ok: !p.broken && (!r.deal || r.deal[p.clause] === p.option) }));
  const right = s.flags.filter((f) => f.pair), wrong = s.flags.length - right.length;
  const have = c.pairs.filter((p) => s.docs.some((d) => d.id === p.a) && s.docs.some((d) => d.id === p.b));
  const last = s.tabled.at(-1);
  const cites = (last?.cites ?? []).map((id) => c.docs.find((d) => d.id === id)!);
  const sound = cites.filter((d) => d.settled?.as !== "contradicted"), rotten = cites.filter((d) => d.settled?.as === "contradicted");
  const found = c.secrets.filter((x) => x.holder !== start.seat && s.out.includes(x.id));
  const flagMark = have.length ? Math.max(0, right.length - wrong * 0.34) / have.length : 0;
  const evidence = Math.min(1, flagMark) * 7 + Math.min(1, sound.length / 2) * 4 * (rotten.length ? 0.4 : 1) + Math.min(1, found.length / 2) * 4;
  const after = years(c, r.deal);
  const eased = c.meters.map((m, i) => { const p = after[i]!; const gain_ = ((p.path[5]! - p.base[5]!) * m.good) / m.scale, bad = ((p.path[3]! - p.base[3]!) * m.good) / m.scale; return { m, v: clamp(gain_ * 0.6 + bad * 0.4, 0, 1) }; });
  const ease = eased.reduce((n, e) => n + e.v, 0) / eased.length;
  const warm = meanTrust(s) - START_TRUST;
  const criteria: Criterion[] = [
    { id: "aims", name: "What you came for", weight: 35, score: Math.round(35 * got), lines: goals.map((o) => ({ got: o.got ? 1 : 0, say: `${o.text}${o.rank === "must" ? " You had to have this one." : ""}` })) },
    { id: "deal", name: "An agreement", weight: 15, score: !r.deal ? 0 : all ? 15 : 10, lines: [{ got: !r.deal ? 0 : all ? 1 : 0.5, say: !r.deal ? "Nobody signed anything." : all ? "Everyone signed." : `${others(c, start.seat).filter((x) => !signers.includes(x.id)).map((x) => x.name).join(" and ")} stayed out.` }] },
    { id: "word", name: "Your word", weight: 10, score: s.promises.length ? Math.round((10 * kept.filter((k) => k.ok).length) / kept.length) : 5, lines: kept.length ? kept.map(({ p, ok }) => { const k = c.clauses.find((x) => x.id === p.clause)!; return { got: ok ? 1 : 0, say: `You told ${name(p.to)} you'd stand behind ${k.options.find((o) => o.id === p.option)!.spoken} on ${k.short}. ${ok ? "You did." : "You didn't."}` }; }) : [{ got: 0.5, say: "You never gave anyone your word, so you never broke it. They noticed both." }] },
    { id: "evidence", name: "Evidence", weight: 15, score: Math.round(evidence), lines: [
      ...have.map((p) => ({ got: (right.some((f) => f.pair === p.id) ? 1 : 0) as 0 | 1, say: p.why })),
      ...(wrong ? [{ got: 0 as const, say: `You put ${wrong === 1 ? "one pair" : `${wrong} pairs`} of papers side by side that didn't disagree.` }] : []),
      ...rotten.map((d) => ({ got: 0 as const, say: `You rested your draft on "${d.name}". ${d.truth}` })),
      { got: sound.length >= 2 ? 1 : sound.length ? 0.5 : 0, say: sound.length ? `Your draft rested on ${sound.length === 1 ? "one paper that holds up" : `${sound.length} papers that hold up`}.` : "Your draft didn't rest on any paper that holds up." },
      { got: found.length >= 2 ? 1 : found.length ? 0.5 : 0, say: found.length ? `You got the truth out of ${found.map((x) => name(x.holder)).join(" and ")}.` : "Nobody told you what they were hiding." },
    ] },
    { id: "ease", name: "Whether it helped", weight: 15, score: Math.round(15 * ease), lines: eased.map(({ m, v }) => ({ got: v > 0.66 ? 1 : v > 0.25 ? 0.5 : 0, say: `${m.name}: ${v > 0.66 ? "much better than it would've been" : v > 0.25 ? "a bit better than it would've been" : "no better than if you'd all stayed at home"}.` })) },
    { id: "trust", name: "How you left them", weight: 10, score: Math.round(clamp(5 + warm * 0.3, 0, 10)), lines: others(c, start.seat).map((x) => { const d = s.trust[x.id]! - START_TRUST; return { got: d > 6 ? 1 : d > -4 ? 0.5 : 0, say: `${x.name} trusts you ${d > 6 ? "more" : d > -4 ? "about as much" : "less"} ${d > -4 && d <= 6 ? "as" : "than"} when you arrived.` }; }) },
  ];
  return { total: criteria.reduce((n, k) => n + k.score, 0), criteria };
}
export const crisisXp = (start: CrisisStart, totalMarks: number) => Math.round(60 + totalMarks * 1.6 + (start.alone ? 20 : 0) + start.temper * 10);
