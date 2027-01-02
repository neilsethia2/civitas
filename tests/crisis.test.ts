import { describe, expect, it } from "vitest";
import { CRISES } from "../src/content/crisis";
import type { Crisis } from "../src/content/crisis/types";
import { asks, assessCrisis, barredIn, begin, hear, holds, isSummit, judge, metIn, needOf, offered, onTable, others, replay, tale, total, years, type CrisisAction, type CrisisStart, type CrisisState, type Deal } from "../src/engine/crisis";
import { crisisView, handleCrisis, type CrisisSave } from "../src/server/crisis";

const startAt = (c: Crisis, seat: string, more: Partial<CrisisStart> = {}): CrisisStart => ({ crisis: c.id, seat, temper: 0, pace: 4, alone: false, ...more });
const words = (x: unknown): string[] => (typeof x === "string" ? [x] : Array.isArray(x) ? x.flatMap(words) : x && typeof x === "object" ? Object.values(x).flatMap(words) : []);
const branches = ["mission", "clash"] as const;

describe.each(CRISES.map((c) => [c.id, c] as const))("%s", (_id, c) => {
  const seats = c.seats.map((s) => s.id);
  const docs = new Set(c.docs.map((d) => d.id));
  const blank = (seat: string, branch: "mission" | "clash"): CrisisState => ({ ...begin(c, startAt(c, seat)), branch });
  const deals = (s: CrisisState) => onTable(c, s).reduce<Deal[]>((l, k) => l.flatMap((d) => [d, ...offered(c, s, k).map((o) => ({ ...d, [k.id]: o.id }))]), [{}]);

  it("hangs together", () => {
    const options = (k: string) => c.clauses.find((x) => x.id === k)!.options.map((o) => o.id);
    expect(new Set(c.docs.map((d) => d.id)).size).toBe(c.docs.length);
    for (const s of c.seats) {
      expect(s.objectives.filter((o) => o.rank === "must")).toHaveLength(2);
      for (const k of c.clauses) { expect(s.worth[k.id], `${s.id} ${k.id}`).toHaveLength(k.options.length + 1); expect(s.on[k.id], `${s.id} ${k.id}`).toBeTruthy(); }
      expect(Object.keys(s.worth)).toHaveLength(c.clauses.length);
      for (const o of s.objectives) for (const x of o.ok) expect([...options(o.clause), "none"], `${s.id} ${o.clause}`).toContain(x);
      for (const n of s.never) for (const x of n.options) expect(options(n.clause)).toContain(x);
    }
    for (const d of c.docs) { for (const h of d.held === "all" ? [] : [...d.held]) expect(seats).toContain(h); for (const w of d.weighs) expect(seats).toContain(w); for (const b of d.bears) expect(c.clauses.some((k) => k.id === b), `${d.id} ${b}`).toBe(true); for (const b of d.settled?.by ?? []) expect(docs).toContain(b); }
    for (const q of c.inquiries) { expect(docs).toContain(q.doc); if (q.after) expect(c.pairs.some((p) => p.id === q.after)).toBe(true); }
    for (const p of c.pairs) { expect(docs).toContain(p.a); expect(docs).toContain(p.b); }
    for (const k of c.clauses) for (const o of k.options) if (o.needs) expect(docs).toContain(o.needs);
    for (const m of c.meters) { expect(m.base).toHaveLength(6); for (const key of Object.keys(m.moves)) { const [k, o] = key.split(":"); expect(options(k!), key).toContain(o); } }
    expect(c.docs.length).toBeGreaterThanOrEqual(17);
  });
  it("has conditions and effects that can all be read", () => {
    const s = blank(seats[0]!, "mission");
    const conds = [...c.news, ...c.approaches, ...c.after, ...c.map.lines, ...c.map.marks, ...c.seats.flatMap((x) => x.also), ...c.approaches.flatMap((a) => a.choices)].map((x) => x.if);
    for (const x of c.seats) conds.push(...x.never.map((n) => n.unless));
    for (const cond of conds) expect(() => holds(cond, { state: s, me: seats[0]!, deal: {}, signed: [] })).not.toThrow();
    for (const cond of conds) for (const [, k, list] of (cond ?? "").matchAll(/(\w+)=([\w,]+)/g)) for (const o of list!.split(",")) expect([...c.clauses.find((x) => x.id === k)!.options.map((y) => y.id), "none"], cond).toContain(o);
    for (const cond of conds) for (const [, sec] of (cond ?? "").matchAll(/out\.(\w+)/g)) expect(c.secrets.some((x) => x.id === sec), cond).toBe(true);
    for (const seat of seats) for (const pick of [0, 1, 2]) for (const trust of [20, 80]) {
      const st = begin(c, startAt(c, seat)); void trust;
      const acts: CrisisAction[] = [];
      for (let i = 0; i < 7; i++) { const now = replay(c, startAt(c, seat), acts); for (const id of now.open) { const a = [...c.first, ...c.approaches].find((x) => x.id === id)!; acts.push({ t: "answer", id, choice: (a.choices[pick] ?? a.choices[0]!).id }); } const p = c.publics.find((x) => !now.publics.includes(x.id) && (!x.only || x.only.includes(seat))); if (p) acts.push({ t: "public", id: p.id }); acts.push({ t: "end" }); }
      expect(() => replay(c, startAt(c, seat), acts)).not.toThrow(); void st;
    }
  });
  it("is written the way people write", () => {
    const all = words(c).join("\n");
    expect(all).not.toMatch(/[\u2013\u2014]/);
    expect(all).not.toMatch(/\b(delve|pivotal|tapestry|testament|landscape|crucial|robust|leverage|navigate|underscore)\b/i);
  });
  it("hears each point, and each way of settling it, in plain words", () => {
    for (const b of branches) {
      const s = blank(seats[0]!, b);
      s.docs = c.docs.map((d) => ({ id: d.id, round: 0 }));
      for (const k of onTable(c, s)) {
        expect(hear(c, s, `Where do you stand on ${k.short}?`)?.clause.id, k.short).toBe(k.id);
        for (const o of k.options) { const h = hear(c, s, `On ${k.short}, would you accept ${o.spoken}?`); expect(`${h?.clause.id}:${h?.option}`, `On ${k.short}, would you accept ${o.spoken}?`).toBe(`${k.id}:${o.id}`); }
      }
    }
  });
  it("lets every seat find out what each of the others is hiding", () => {
    for (const seat of seats) for (const x of c.secrets.filter((k) => k.holder !== seat)) {
      const ways = x.proof.filter((p) => { const d = c.docs.find((y) => y.id === p)!; return (d.when !== "ask" && (d.held === "all" || d.held.includes(seat))) || c.inquiries.some((q) => q.doc === p && !q.not?.includes(seat)); });
      expect(ways.length, `${seat} on ${x.holder}`).toBeGreaterThan(0);
    }
  });
  it.each(branches)("can be settled from every seat after a %s, and can't be settled by accident", (b) => {
    for (const me of c.seats) {
      const s = blank(me.id, b);
      for (const o of others(c, me.id)) { for (const round of [1, 2]) s.talks.push({ round, to: o.id, text: "", reply: "", heard: null }); s.trust[o.id] = 64; s.lever[o.id] = 2; }
      s.docs = c.docs.map((d) => ({ id: d.id, round: 0 })); s.out = c.secrets.map((x) => x.id);
      s.tension = b === "mission" ? 40 : 58;
      const all = deals(s), start = startAt(c, me.id);
      const agreed = (st: CrisisState) => all.filter((d) => others(c, me.id).every((x) => total(c, x, d, { state: st, me: me.id }) >= needOf(start, st, x) && !barredIn(c, x, d, { state: st, me: me.id }).length));
      const good = agreed(s).filter((d) => metIn(me, d).every((o) => o.rank !== "must" || o.got));
      expect(good.length, me.id).toBeGreaterThan(10);
      expect(good.some((d) => metIn(me, d).every((o) => o.rank === "give" || o.got)), `${me.id} can have everything`).toBe(true);
      const cold = blank(me.id, b);
      expect(agreed(cold).length / all.length, `${me.id} on the first day`).toBeLessThan(0.02);
    }
  });
  it("doesn't send a seat anything that belongs to another one", () => {
    for (const me of c.seats) {
      const view = JSON.stringify(crisisView({ v: 1, ...startAt(c, me.id), actions: [] }));
      for (const x of others(c, me.id)) { for (const t of [...x.brief.open, x.brief.secret, x.brief.caught, ...Object.values(x.on).map((o) => o.quiet)]) expect(view).not.toContain(JSON.stringify(t).slice(1, -1)); }
      for (const d of c.docs.filter((y) => y.held !== "all" && !y.held.includes(me.id))) expect(view).not.toContain(JSON.stringify(d.body[0]).slice(1, -1));
      for (const d of c.docs) expect(view).not.toContain(JSON.stringify(d.truth).slice(1, -1));
      for (const k of c.secrets.filter((y) => y.holder !== me.id)) expect(view).not.toContain(JSON.stringify(k.admit).slice(1, -1));
      for (const p of c.pairs) expect(view).not.toContain(JSON.stringify(p.why).slice(1, -1));
    }
  });
  it("can be won by playing it, and tells a story either way", () => {
    for (const me of seats) {
      const good = play(c, me, true), bad = play(c, me, false);
      if (process.env.SHOW) console.log(c.id, me, good.branch, JSON.stringify(good.trust), Math.round(good.tension), JSON.stringify(good.tabled.at(-1)?.deal), good.tabled.at(-1)?.verdicts.map((v) => `${v.seat} ${v.signs ? "signs" : v.near ? "near" : "no"} ${v.counters.map((k) => `${k.clause}:${k.option}`).join(" or ")}`).join("; "), good.result!.deal ? assessCrisis(c, startAt(c, me), good).criteria.map((k) => k.score).join(" ") : "NONE", tale(c, startAt(c, me), good).length, "bad", assessCrisis(c, startAt(c, me), bad).total, bad.branch);
      expect(good.result!.deal, `${me} plays well`).toBeTruthy();
      const a = assessCrisis(c, startAt(c, me), good), z = assessCrisis(c, startAt(c, me), bad);
      expect(a.total, `${me} ${a.criteria.map((k) => `${k.id} ${k.score}`).join(", ")}`).toBeGreaterThan(55);
      expect(z.total).toBeLessThan(30);
      expect(a.criteria.reduce((n, k) => n + k.weight, 0)).toBe(100);
      expect(good.branch).toBe("mission"); expect(bad.branch).toBe("clash");
      expect(tale(c, startAt(c, me), good).length).toBeGreaterThanOrEqual(3);
      expect(tale(c, startAt(c, me), bad).length).toBeGreaterThanOrEqual(3);
      const then = years(c, null), now = years(c, good.result!.deal);
      expect(now.filter((m, i) => (m.path[5]! - then[i]!.path[5]!) * c.meters[i]!.good > 0).length).toBeGreaterThanOrEqual(2);
    }
  });
});

/** Somebody who reads their papers, asks, shows people things, and gives way where it doesn't matter to them. Or somebody who does none of it. */
function play(c: Crisis, seat: string, well: boolean): CrisisState {
  const start = startAt(c, seat), me = c.seats.find((s) => s.id === seat)!, acts: CrisisAction[] = [];
  let s = begin(c, start);
  const go = (a: CrisisAction) => { const n = replay(c, start, [...acts, a]); if (!n.idle) { acts.push(a); s = n; } return !n.idle; };
  const letters = () => { for (const id of [...s.open]) { const a = [...c.first, ...c.approaches].find((x) => x.id === id)!; go({ t: "answer", id, choice: (well ? a.choices[0]! : a.choices.at(-1)!).id }); } };
  if (!well) { for (let i = 0; i < 6; i++) { letters(); const p = c.publics.find((x) => x.only?.includes(seat) && !s.publics.includes(x.id)); if (p) go({ t: "public", id: p.id }); go({ t: "end" }); } go({ t: "vote" }); return s; }
  const mine = (d: Deal) => metIn(me, d).every((o) => o.rank !== "must" || o.got);
  let draft: Deal = Object.fromEntries(me.objectives.filter((o) => o.ok[0] !== "none" || o.ok[1]).map((o) => [o.clause, o.ok.find((x) => x !== "none")!]));
  const improve = () => {
    // Takes up whichever suggestion leaves the most people happy, and doesn't go round in circles.
    const seen = new Set<string>();
    const happy = (d: Deal) => others(c, seat).map((x) => judge(c, start, s, x, d)).reduce((n, v) => n + (v.signs ? 2 : v.near ? 1 : 0), 0);
    let best = draft;
    for (let i = 0; i < 20 && happy(draft) < 6; i++) {
      seen.add(JSON.stringify(Object.entries(draft).sort()));
      const ways = others(c, seat).map((x) => judge(c, start, s, x, draft)).filter((v) => !v.signs).flatMap((v) => v.counters).map((v) => ({ ...draft, [v.clause]: v.option }))
        .filter((d) => mine(d) && !barredIn(c, me, d, { state: s, me: seat }).length && !seen.has(JSON.stringify(Object.entries(d).sort()))).sort((x, y) => happy(y) - happy(x));
      if (!ways[0]) break;
      draft = ways[0];
      if (happy(draft) > happy(best)) best = draft;
    }
    draft = best;
  };
  while (!isSummit(s)) {
    letters();
    for (const p of c.pairs) if (s.docs.some((d) => d.id === p.a) && s.docs.some((d) => d.id === p.b) && !s.flags.some((f) => f.pair === p.id)) go({ t: "flag", a: p.a, b: p.b });
    const q = asks(c, start, s)[0];
    if (q) go({ t: "ask", id: q.id });
    for (const x of others(c, seat)) {
      const k = c.secrets.find((y) => y.holder === x.id)!;
      const proof = k.proof.find((p) => s.docs.some((d) => d.id === p));
      const moving = s.docs.map((d) => c.docs.find((y) => y.id === d.id)!).find((d) => d.weighs.includes(x.id) && !s.shown.some((y) => y.doc === d.id && y.to === x.id));
      const show = proof && !s.out.includes(k.id) ? proof : moving?.id;
      go({ t: "say", to: x.id, text: "What do you need most?", ...(show ? { show } : {}) });
    }
    go({ t: "end" });
  }
  letters();
  while (s.moves > 0) { improve(); if (!go({ t: "table", deal: draft, cites: s.docs.map((d) => c.docs.find((x) => x.id === d.id)!).filter((d) => d.settled?.as !== "contradicted").slice(0, 2).map((d) => d.id), note: "" })) break; if (s.tabled.at(-1)!.verdicts.every((v) => v.signs)) break; }
  go({ t: "vote" });
  return s;
}

describe("the service", () => {
  const keeper = { seal: (s: CrisisSave) => JSON.stringify(s), open: (t: string) => { try { return JSON.parse(t) as CrisisSave; } catch { return null; } } };
  const env = { keeper, requireApproval: false };
  const c = CRISES.find((x) => x.id === "sarrow")!;
  it("lists the crises without anyone's secrets", () => {
    const text = JSON.stringify(handleCrisis({ op: "list" }, env));
    for (const x of CRISES) for (const s of x.seats) { expect(text).toContain(s.envoy.name); expect(text).not.toContain(s.brief.secret); }
    expect(handleCrisis({ op: "list" }, { ...env, requireApproval: true })).toEqual({ crises: [] });
  });
  it("keeps a token that hasn't changed when nothing happened", () => {
    const a = handleCrisis({ op: "open", crisis: c.id, seat: "mer", temper: 0, pace: 4, alone: false }, env) as { token: string };
    const b = handleCrisis({ op: "act", token: a.token, action: { t: "say", to: "ard", text: "purple monkey dishwasher" } }, env) as { token: string; view: { say: string; moves: number } };
    expect(b.token).toBe(a.token); expect(b.view.say).toContain("Torvane"); expect(b.view.moves).toBe(4);
    const d = handleCrisis({ op: "act", token: a.token, action: { t: "say", to: "ard", text: "Is the reservoir really at 18 per cent?" } }, env) as { view: { talks: { reply: string }[] } };
    expect(d.view.talks[0]!.reply).toContain("website");
  });
  it("reads a proposal that somebody's written out", () => {
    const a = handleCrisis({ op: "open", crisis: c.id, seat: "kor", temper: 0, pace: 4, alone: false }, env) as { token: string };
    expect(handleCrisis({ op: "read", token: a.token, text: "Ardevan fills the dam over five years. In a drought at least 450 comes down. Daily figures for everyone." }, env)).toEqual({ deal: { fill: "five", low: "low450", data: "daily" } });
  });
  it("gives way when it's shown the proof, and remembers a broken promise", () => {
    const start = startAt(c, "mer");
    const first = replay(c, start, [{ t: "end" }, { t: "say", to: "ard", text: "Look at this.", show: "d4" }]);
    expect(first.out).toContain("pace"); expect(first.lever.ard).toBe(4);
    const word: CrisisAction[] = [{ t: "promise", to: "kor", clause: "draw", option: "back" }, { t: "table", deal: { draw: "cut", fill: "five" }, cites: [], note: "" }];
    const s = replay(c, start, word);
    expect(s.promises[0]!.broken).toBe(true); expect(s.trust.kor).toBeLessThan(50);
  });
  it("catches somebody who put a false figure in writing", () => {
    const go = (choice: string) => replay(c, startAt(c, "ard"), [{ t: "answer", id: "tone", choice: "c1" }, { t: "answer", id: "books", choice }, { t: "end" }, { t: "end" }, { t: "end" }, { t: "end" }]);
    expect(go("c3").feed.some((f) => f.from === "Found out")).toBe(true); expect(go("c1").feed.some((f) => f.from === "Found out")).toBe(false);
  });
});
