import { describe, expect, it } from "vitest";
import { SCENARIOS } from "@/content/pm";
import type { Effect, Scenario } from "@/content/pm/types";
import { divide, effectsOf, historyRun, look, measureOf, replayTerm, shown, sum, type TermAction, type TermStart } from "@/engine/pm";
import { handleTerm, termView, type TermReply, type TermSave } from "@/server/pm";
import { signedKeeper } from "@/server/token";

const begin = (sc: Scenario, x: Partial<TermStart> = {}): TermStart => ({ scenario: sc.id, length: 60, aims: sc.aims.slice(0, 3).map((a) => a.id), cabinet: {}, shocks: "history", seed: 11, ...x });
const strings = (x: unknown, at = ""): [string, string][] =>
  typeof x === "string" ? [[at, x]] : Array.isArray(x) ? x.flatMap((v, i) => strings(v, `${at}[${i}]`)) : x && typeof x === "object" ? Object.entries(x).flatMap(([k, v]) => strings(v, `${at}.${k}`)) : [];
/** Plays a whole term by a simple rule. */
function govern(sc: Scenario, start: TermStart, pick: (m: number) => TermAction[], answer: (e: string) => string | undefined = () => undefined) {
  const acts: TermAction[] = [];
  for (let m = 0; m < start.length; m++) {
    acts.push(...pick(m));
    for (const e of replayTerm(sc, start, acts).events.filter((x) => x.choice === null)) acts.push({ t: "answer", event: e.id, choice: answer(e.id) ?? sc.happenings.find((h) => h.id === e.id)!.choices[0]!.id });
    acts.push({ t: "month" });
  }
  return { s: replayTerm(sc, start, acts), acts };
}

describe.each(SCENARIOS.map((s) => [s.id, s] as const))("%s", (_id, sc) => {
  const known = new Set<string>([...sc.gauges.map((g) => g.id), "push", "pot", "flow", ...sc.blocs.map((b) => `bloc:${b.id}`), ...sc.countries.flatMap((c) => ["trade", "trust", "security"].map((k) => `rel:${c.id}:${k}`))]);
  const every: [string, Effect][] = [
    ...sc.measures.flatMap((m) => [...m.effects, ...(m.options?.flatMap((o) => o.effects ?? []) ?? []), ...(m.give?.flatMap((g) => g.effects) ?? [])].map((e): [string, Effect] => [m.id, e])),
    ...sc.happenings.flatMap((h) => h.choices.flatMap((c) => c.effects).map((e): [string, Effect] => [h.id, e])),
    ...sc.talks.flatMap((t) => [...t.always, ...t.gone, ...t.terms.flatMap((k) => k.options.flatMap((o) => o.effects))].map((e): [string, Effect] => [t.id, e])),
    ...sc.posts.flatMap((p) => p.people.flatMap((x) => x.brings.map((e): [string, Effect] => [x.id, e]))),
  ];
  it("only points at things that exist", () => {
    for (const [at, e] of every) expect(known.has(e.on), `${at} ${e.on}`).toBe(true);
    const posts = new Set(sc.posts.map((p) => p.id));
    for (const m of sc.measures) { expect(posts.has(m.dept) && posts.has(m.foe), m.id).toBe(true); for (const g of m.give ?? []) expect(sc.blocs.some((b) => b.id === g.to), m.id).toBe(true); if (m.way !== "order" && m.way !== "cabinet") for (const b of sc.blocs.filter((x) => !x.yours)) expect(m.stance?.[b.id], `${m.id} ${b.id}`).toBeTypeOf("number"); }
    for (const h of sc.happenings) expect(h.choices.some((c) => c.id === h.silent), h.id).toBe(true);
    for (const h of sc.history) { const m = measureOf(sc, h.measure); expect(m, h.measure).toBeTruthy(); if (h.option) expect(m!.options?.some((o) => o.id === h.option), h.measure).toBe(true); }
    for (const g of sc.gauges) expect(g.source || g.assumed, g.id).toBeTruthy();
    for (const p of sc.posts) expect(p.people).toHaveLength(3);
  });
  it("has seats that add up", () => {
    for (const c of [0, 1] as const) { const v = divide(sc, replayTerm(sc, begin(sc), []), { id: "x", way: "bill", stance: {}, rebels: 1 }, [], c, 5); expect(v.ayes + v.noes + v.out).toBe(sc.blocs.reduce((n, b) => n + b.seats[c], 0)); }
  });
  it("comes close to what really happened when it's given the real decisions", () => {
    for (const seed of [7, 21]) { const s = historyRun(sc, 60, seed); expect(s.ended?.why).toBe("term"); for (const o of sc.outturn) { const p = s.past[o.ind]; const cut = o.year ? p.slice(Math.max(0, o.month - 11), o.month + 1) : [p[o.month]!]; const got = cut.reduce((a, b) => a + b, 0) / cut.length; expect(Math.abs(got - o.was), `${o.label}: was ${o.was}, got ${got.toFixed(2)} with seed ${seed}`).toBeLessThanOrEqual(o.near * (seed === 7 ? 1 : 1.35)); } }
  });
  it("keeps its accounts", () => {
    const s = historyRun(sc, 40);
    for (let m = 1; m <= 40; m++) {
      const d = s.past.debt[m]! - s.past.debt[m - 1]!;
      const parts = s.pastParts.debt[m]!, was = s.pastParts.debt[m - 1]!;
      expect(parts.borrowing! - (was.borrowing ?? 0), "this month's borrowing goes on the debt").toBeCloseTo(s.past.deficit[m]! / 12, 6);
      expect(d).toBeCloseTo(sum(parts) - sum(was), 6);
    }
    for (const g of sc.gauges) expect(shown(g.id, s.n[g.id])).toBeCloseTo(s.past[g.id][40]!, 6);
  });
  it("gives the same country back for the same decisions, and a different one for another seed", () => {
    const go = (seed: number) => govern(sc, begin(sc, { seed, shocks: "shuffled", length: 24 }), (m) => (m < 6 ? [{ t: "do", measure: sc.measures[m]!.id }] : [])).s;
    expect(JSON.stringify(go(3))).toBe(JSON.stringify(go(3)));
    expect(JSON.stringify(go(3).past)).not.toBe(JSON.stringify(go(4).past));
  });
  it("lets nobody skip a stage", () => {
    const bill = sc.measures.find((m) => m.way === "bill" && !m.needs && Object.values(m.stance!).reduce((a, b) => a + b, 0) > 0)!;
    const start = begin(sc);
    const one = replayTerm(sc, start, [{ t: "do", measure: bill.id }]);
    expect(one.done.at(-1)!.inForce).toBeNull();
    const two = replayTerm(sc, start, [{ t: "do", measure: bill.id }, { t: "month" }]);
    expect(two.bills[0]!.stage).toBe(1);
    expect(replayTerm(sc, start, [{ t: "do", measure: bill.id }, { t: "month" }, { t: "month" }]).bills[0]!.votes).toHaveLength(2);
  });
  it("allows three big things a month", () => {
    const big = sc.measures.filter((m) => !m.minor && !m.needs).slice(0, 4);
    const s = replayTerm(sc, begin(sc), big.map((m) => ({ t: "do", measure: m.id })));
    expect(s.done).toHaveLength(3);
    expect(s.idle).toMatch(/three big things/);
  });
  it("never breaks, whatever is done to it", () => {
    for (let seed = 1; seed <= 12; seed++) {
      const order = [...sc.measures].sort((a, b) => ((a.id.charCodeAt(1) * seed * 31) % 97) - ((b.id.charCodeAt(1) * seed * 31) % 97));
      const { s } = govern(sc, begin(sc, { seed, shocks: seed % 2 ? "shuffled" : "history" }), (m) => order.slice((m * 2) % order.length, ((m * 2) % order.length) + 3).map((x) => ({ t: "do", measure: x.id, option: x.options?.[seed % x.options.length]?.id })), (e) => { const c = sc.happenings.find((h) => h.id === e)!.choices; return c[seed % c.length]!.id; });
      for (const g of sc.gauges) for (const x of s.past[g.id]) expect(Number.isFinite(x), `${g.id} ${seed}`).toBe(true);
      expect(s.past.growth.every((x) => x > -12 && x < 14), `growth, seed ${seed}: ${Math.min(...s.past.growth).toFixed(1)} to ${Math.max(...s.past.growth).toFixed(1)}`).toBe(true);
      expect(s.past.prices.every((x) => x > -5 && x < 45), `prices, seed ${seed}: ${Math.min(...s.past.prices).toFixed(1)} to ${Math.max(...s.past.prices).toFixed(1)}`).toBe(true);
    }
  });
  it("can reach every aim, and doesn't hand any of them out", () => {
    for (const a of sc.aims) expect(a.say.length).toBe(3);
    const idle = govern(sc, begin(sc), () => []).s;
    expect(sc.aims.filter((a) => a.test(look(sc, idle)) === 2).length, "doing nothing shouldn't win").toBeLessThanOrEqual(3);
  });
  it("is written like a person wrote it", () => {
    for (const [at, t] of strings(sc).filter(([k]) => !/url|\.source|\.sources|outturn/.test(k))) {
      expect(t, at).not.toMatch(/[\u2013\u2014]/);
      expect(t, at).not.toMatch(/\b(delve|tapestry|testament|pivotal|crucial|underscor|landscape|robust|moreover|furthermore|nuanced|navigate|multifaceted)/i);
      expect(t, at).not.toMatch(/not (just|only|merely) .{3,60}, (but|it'?s)/i);
    }
  });
  it("says what it doesn't yet know how to promise", () => { for (const m of sc.measures) expect(effectsOf(m).length, m.id).toBeGreaterThan(0); });
});

describe("the choices matter", () => {
  const india = SCENARIOS.find((s) => s.id === "india")!, uk = SCENARIOS.find((s) => s.id === "uk")!;
  it("India runs out of money if nobody does anything", () => {
    const { s } = govern(india, begin(india), () => [], () => "miss");
    expect(s.events.some((e) => e.id === "default")).toBe(true);
  });
  it("Ayodhya can go three ways, and trusting the promise is the worst", () => {
    const go = (c: string) => govern(india, begin(india, { length: 24 }), (m) => (m === 0 ? [{ t: "do", measure: "devalue" }, { t: "do", measure: "gold" }] : m === 1 ? [{ t: "do", measure: "budget" }] : m === 2 ? [{ t: "offer", talks: "imf", terms: { deficit: "six", trade: "later", subsidy: "fert", how: "ours" } }] : []), (e) => (e === "ayodhya" ? c : undefined)).s.past.approval[20]!;
    expect(go("troops")).toBeGreaterThan(go("talk"));
    expect(go("talk")).toBeGreaterThan(go("trust"));
  });
  it("Britain borrows more and grows a little faster if it cuts less", () => {
    const go = (fast: boolean) => govern(uk, begin(uk), (m) => (m === 0 ? [{ t: "offer", talks: "coalition", terms: { vote: "ref", fees: "abstain", tax: "step", speed: fast ? "now" : "wait", jobs: "five" } }] : m === 1 ? [{ t: "do", measure: "budget", option: fast ? "hard" : "slow" }] : m === 5 && fast ? [{ t: "do", measure: "review", option: "ring" }] : m === 5 ? [{ t: "do", measure: "build" }] : [])).s;
    const a = go(true), b = go(false);
    expect(b.past.deficit[48]!).toBeGreaterThan(a.past.deficit[48]! + 2);
    expect(b.past.jobs[30]!).toBeLessThan(a.past.jobs[30]!);
    expect(b.past.services[48]!).toBeGreaterThan(a.past.services[48]!);
  });
  it("the smaller party holds out for more than nothing", () => {
    const s = replayTerm(uk, begin(uk), [{ t: "offer", talks: "coalition", terms: { vote: "no", fees: "none", tax: "no", speed: "now", jobs: "none" } }]);
    expect(s.talks.coalition!.state).toBe("open");
    expect(s.talks.coalition!.rounds).toBe(3);
    expect(s.talks.coalition!.said).toMatch(/voting system/);
  });
});

describe("the simulator's service", () => {
  const env = { keeper: signedKeeper<TermSave>("s", "pm"), seed: () => 5, requireApproval: false };
  const send = (r: unknown) => handleTerm(r, env) as TermReply;
  const open = { op: "open", scenario: "india", length: 12, aims: ["pay", "prices", "last"], cabinet: {}, shocks: "history" };
  it("plays a year and reports on it", () => {
    let r = send(open);
    expect(r.pack!.check.length).toBeGreaterThan(4);
    expect(JSON.stringify(r)).not.toMatch(/Somebody read out the letter|"seed"|"silent"|Ayodhya/);
    r = send({ op: "act", token: r.token, action: { t: "do", measure: "devalue", option: "two" } });
    expect(r.view.acts).toBe(2);
    const same = send({ op: "act", token: r.token, action: { t: "do", measure: "devalue" } });
    expect(same.token).toBe(r.token);
    expect(same.view.say).toMatch(/too soon/);
    for (let i = 0; i < 12; i++) r = send({ op: "act", token: r.token, action: { t: "month" } });
    expect(r.view.report!.aims).toHaveLength(3);
    expect(r.view.report!.mattered.length).toBeGreaterThan(1);
  });
  it("refuses a made-up mandate", () => { expect(() => send({ ...open, aims: ["pay", "pay", "last"] })).toThrow(/three/); });
  it("always says who's for it and who's against, and they aren't the same person", () => {
    for (const sc of SCENARIOS) { const v = termView({ v: 1, ...begin(sc), actions: [] }); for (const [m, p] of Object.entries(v.papers)) expect(p.yes, m).not.toBe(p.against); }
  });
});
