import { describe, expect, it } from "vitest";
import { INVESTIGATIONS } from "@/content/detective";
import type { Chair, Conclusion, Investigation } from "@/content/detective/types";
import { closestTo } from "@/engine/court";
import { assessProbe, holding, replayProbe, type ProbeAction, type Report } from "@/engine/detective";
import { handleProbe, type ProbeReply, type ProbeSave } from "@/server/detective";
import { signedKeeper } from "@/server/token";

const BLANK: Report = { tags: {}, sorted: {}, links: [], line: [], findings: [], others: "", gaps: "" };
const passagesOf = (c: Investigation) => new Set([...c.papers.flatMap((p) => p.body.map((_b, i) => `${p.id}.${i + 1}`)), ...c.leads.map((l) => l.id)]);
const strings = (x: unknown, at = ""): [string, string][] =>
  typeof x === "string" ? [[at, x]] : Array.isArray(x) ? x.flatMap((v, i) => strings(v, `${at}[${i}]`)) : x && typeof x === "object" ? Object.entries(x).flatMap(([k, v]) => strings(v, `${at}.${k}`)) : [];

/** Somebody who asks for the papers first, then for whatever bears on the allegations. */
function asking(c: Investigation, chair: Chair): ProbeAction[] {
  const cost = (id: string) => c.contacts.find((x) => x.id === c.leads.find((l) => l.id === id)!.to)!.days;
  const open = c.leads.filter((l) => !l.only || l.only === chair);
  const core = new Set(c.allegations.flatMap((a) => a.core));
  const ranked = [...open].sort((a, b) => Number(!!b.paper) - Number(!!a.paper) || Number(core.has(b.id)) - Number(core.has(a.id)));
  let left = c.days;
  return ranked.filter((l) => { const n = cost(l.id); if (n > left) return false; left -= n; return true; }).map((l) => ({ t: "lead", id: l.id }));
}
const bestOf = (c: Investigation) => c.allegations.map((a) => (Object.entries(a.worth) as [Conclusion, number][]).sort((x, y) => y[1] - x[1])[0]![0]);
function careful(c: Investigation, chair: Chair): Report {
  const has = holding(c, replayProbe(c, { caseId: c.id, chair, strict: false }, asking(c, chair))).passages;
  const first = (ids: string[]) => ids.find((x) => has.has(x));
  const links = [...c.clashes.map((p) => ({ ...p, as: "clashes" as const })), ...c.backs.map((p) => ({ ...p, as: "backs" as const }))]
    .flatMap((p) => { const a = first(p.a), b = first(p.b); return a && b ? [{ a, b, as: p.as }] : []; });
  return {
    tags: Object.fromEntries(c.papers.map((p) => [p.id, { firsthand: p.firsthand, official: p.official }])),
    sorted: Object.fromEntries(c.claims.map((x) => [x.at, x.is])), links,
    line: c.moments.flatMap((m) => { const at = first(m.cites); return at ? [{ at, on: m.on }] : []; }),
    findings: c.allegations.map((a, i) => ({ allegation: a.id, is: bestOf(c)[i]!, why: a.because, cites: a.core })),
    others: c.others.map((p) => p.say).join(" "), gaps: c.gaps.map((p) => p.say).join(" "),
  };
}
const mark = (c: Investigation, chair: Chair, report: Report, acts = asking(c, chair)) => assessProbe(c, replayProbe(c, { caseId: c.id, chair, strict: false }, [...acts, { t: "file", report }]));

describe.each(INVESTIGATIONS.map((c) => [c.id, c] as const))("the %s file", (_id, c) => {
  const real = passagesOf(c);
  it("only points at passages that exist", () => {
    const used = [...c.allegations.flatMap((a) => a.core), ...c.moments.flatMap((m) => m.cites), ...c.claims.map((x) => x.at), ...[...c.clashes, ...c.backs, ...c.traps].flatMap((p) => [...p.a, ...p.b])];
    for (const u of used) expect(real.has(u), u).toBe(true);
    for (const id of c.later) expect(c.leads.some((l) => l.paper === id), id).toBe(true);
    for (const l of c.leads) { if (l.paper) expect(c.later, l.id).toContain(l.paper); expect(!!l.only, l.id).toBe(!!l.otherwise); expect(c.contacts.some((x) => x.id === l.to), l.id).toBe(true); }
    for (const h of c.herrings) expect(c.papers.some((p) => p.id === h.paper)).toBe(true);
    for (const m of c.moments) expect(m.on >= c.span[0] && m.on <= c.span[1], m.what).toBe(true);
    expect(new Set([...c.papers.map((p) => p.id), ...c.leads.map((l) => l.id)]).size).toBe(c.papers.length + c.leads.length);
  });
  it("has something for each chair that the other can't get, and not enough days for everything", () => {
    for (const k of ["reporter", "auditor"] as const) expect(c.leads.some((l) => l.only === k), k).toBe(true);
    expect(c.leads.reduce((n, l) => n + c.contacts.find((x) => x.id === l.to)!.days, 0)).toBeGreaterThan(c.days);
  });
  it("understands its own questions", () => {
    for (const l of c.leads) expect(closestTo(l.what, c.leads.filter((x) => x.to === l.to))?.id, l.what).toBe(l.id);
    for (const ps of [c.others, c.gaps]) expect(ps.length).toBeGreaterThanOrEqual(2);
  });
  it.each(["reporter", "auditor"] as const)("can be done well by the %s", (chair) => {
    const m = mark(c, chair, careful(c, chair));
    expect(m.total, JSON.stringify(m.criteria.map((x) => [x.id, x.score]))).toBeGreaterThanOrEqual(90);
  });
  it("punishes believing everything, and marking everything", () => {
    const good = careful(c, "reporter");
    const all = [...real];
    const gullible = mark(c, "reporter", { ...good, sorted: Object.fromEntries(all.map((x) => [x, "established" as const])), findings: good.findings.map((f) => ({ ...f, is: "supported" })) });
    expect(gullible.criteria.find((x) => x.id === "facts")!.score).toBeLessThan(10);
    const spray = mark(c, "reporter", { ...good, links: all.flatMap((a, i) => all.slice(i + 1).map((b) => ({ a, b, as: "clashes" as const }))) });
    expect(spray.criteria.find((x) => x.id === "clashes")!.score).toBe(0);
    expect(mark(c, "reporter", BLANK).total).toBeLessThan(5);
  });
  it("never rewards claiming more than can be shown", () => {
    for (const a of c.allegations) {
      if (a.worth.insufficient === 1) expect(a.worth.supported, a.text).toBe(0);
      expect(Math.max(...Object.values(a.worth))).toBe(1);
    }
  });
  it("is written like a person wrote it", () => {
    for (const [at, s] of strings(c).filter(([k]) => !/\.(any|ideas|url|cites)/.test(k))) {
      expect(s, `${c.id}${at}`).not.toMatch(/[\u2013\u2014]/);
      expect(s, `${c.id}${at}`).not.toMatch(/\b(delve|tapestry|testament|pivotal|crucial|underscor|landscape|robust|moreover|furthermore|nuanced|navigate|multifaceted)/i);
      expect(s, `${c.id}${at}`).not.toMatch(/not (just|only|merely) .{3,60}, (but|it'?s)/i);
    }
  });
});

it("doesn't always have the same answer", () => {
  const ends = INVESTIGATIONS.flatMap(bestOf);
  for (const k of ["supported", "partly", "insufficient", "contradicted"] as const) expect(ends.filter((e) => e === k).length, k).toBeGreaterThanOrEqual(3);
});

describe("the detective service", () => {
  const env = { keeper: signedKeeper<ProbeSave>("s", "detective"), requireApproval: false };
  const send = (r: unknown) => handleProbe(r, env) as ProbeReply;
  it("keeps the truth back until the report is filed", () => {
    const o = send({ op: "open", caseId: "bridge", chair: "reporter" });
    const text = JSON.stringify(o.view);
    for (const s of ["Johan Maas", "firsthand", "Insufficient evidence", "seven letters"]) expect(text).not.toContain(s);
    const a = send({ op: "act", token: o.token, action: { t: "ask", to: "registry", text: "who owns corran marine?" } });
    expect(JSON.stringify(a.view)).toContain("Johan Maas");
    expect(a.view.daysLeft).toBe(7);
    const miss = send({ op: "act", token: a.token, action: { t: "ask", to: "lund", text: "do you like fish" } });
    expect(miss.view.daysLeft).toBe(7);
    expect(miss.token).toBe(a.token);
    const shut = send({ op: "act", token: a.token, action: { t: "ask", to: "lund", text: "can I see your audit note?" } });
    expect(shut.view.answers.at(-1)!.shut).toBe(true);
    expect(() => send({ op: "act", token: shut.token, action: { t: "file", report: BLANK } })).toThrow(/conclusion/);
  });
  it("stops when the days run out", () => {
    let r = send({ op: "open", caseId: "bridge", chair: "auditor", strict: true });
    expect(r.view.days).toBe(7);
    expect(r.view.prompts).toEqual([]);
    for (const text of ["who owns the company", "emails from the bidders", "any contact with corran marine before the 9th", "anything"]) r = send({ op: "act", token: r.token, action: { t: "ask", to: text.startsWith("who") ? "registry" : "council", text } });
    expect(r.view.daysLeft).toBe(1);
    expect(send({ op: "act", token: r.token, action: { t: "ask", to: "corran", text: "are you related to the company" } }).view.daysLeft).toBe(0);
  });
});
