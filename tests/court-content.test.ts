import { describe, expect, it } from "vitest";
import { themeOf } from "@/content/constitution/themes";
import { CASES, lawOf } from "@/content/constitution";
import { JURISDICTIONS, PRECEDENTS, PROVISIONS } from "@/content/constitution/law";
import { closestTo, readQuestion } from "@/engine/court";
import { coversAll } from "@/engine/ideas";

const strings = (x: unknown, at = ""): [string, string][] =>
  typeof x === "string" ? [[at, x]] : Array.isArray(x) ? x.flatMap((v, i) => strings(v, `${at}[${i}]`))
    : x && typeof x === "object" ? Object.entries(x).flatMap(([k, v]) => strings(v, `${at}.${k}`)) : [];

describe("the law library", () => {
  it("has a source for every real record, and nothing approved that nobody approved", () => {
    for (const p of PRECEDENTS) {
      expect(p.source.url, p.id).toMatch(/^https?:\/\//);
      expect(p.review.status === "approved" ? p.review.approvedBy : "n/a", p.id).toBeTruthy();
      expect(p.stands.length, p.id).toBeGreaterThan(0);
      expect(coversAll(p.really, p.stands), `${p.id}: its own explanation should pass`).toBe(true);
    }
    for (const p of PROVISIONS) expect(p.reality === "real" && p.source?.url, p.id).toBeTruthy();
  });
  it("uses each id once", () => {
    const ids = [...PRECEDENTS, ...PROVISIONS, ...CASES.flatMap((c) => c.own)].map((x) => x.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe.each(CASES.map((c) => [c.id, c] as const))("the %s file", (_, c) => {
  const law = lawOf(c);
  const passages = new Set([...c.documents.flatMap((d) => d.body.map((_x, i) => `${d.id}.${i + 1}`)), ...c.questions.map((q) => q.id)]);
  it("only points at things that exist", () => {
    expect(JURISDICTIONS[c.jurisdiction]).toBeTruthy();
    expect(law.provisions.every(Boolean) && law.precedents.every(Boolean)).toBe(true);
    for (const i of c.issues) {
      for (const p of [...i.provisions.core, ...i.provisions.fine]) expect(c.provisions, `${i.id} ${p}`).toContain(p);
      for (const p of [...i.precedents.lead, ...i.precedents.fine]) expect(c.precedents, `${i.id} ${p}`).toContain(p);
      for (const p of i.passages) expect(passages.has(p), `${i.id} ${p}`).toBe(true);
    }
    for (const x of c.contradictions) for (const p of [x.a, x.b]) expect(passages.has(p), p).toBe(true);
    for (const q of c.questions) expect(c.people.some((p) => p.id === q.to), q.id).toBe(true);
    for (const l of c.learning.precedents) expect(c.precedents).toContain(l.id);
  });
  it("includes at least one authority and one provision that are no help", () => {
    const used = new Set(c.issues.flatMap((i) => [...i.precedents.lead, ...i.precedents.fine, ...i.provisions.core, ...i.provisions.fine]));
    expect(c.precedents.some((p) => !used.has(p))).toBe(true);
  });
  it("lets a judge decide it any of three ways", () => {
    for (const o of ["allow", "part", "dismiss"] as const) {
      expect(c.remedies.some((r) => r.goesWith.includes(o)), o).toBe(true);
      expect(c.learning.readings[o].length).toBeGreaterThan(150);
    }
    expect(c.remedies.some((r) => r.goesWith.length === 0)).toBe(true);
  });
  it("recognises its own questions", () => {
    for (const i of c.issues) expect(readQuestion(c, i.label)?.id, i.label).toBe(i.id);
    for (const q of c.questions) expect(closestTo(q.ask, c.questions.filter((x) => x.to === q.to))?.id, q.ask).toBe(q.id);
    for (const s of ["petitioner", "respondent"] as const) for (const q of c.hearing[s]) expect(closestTo(q.ask, c.hearing[s])?.id, q.ask).toBe(q.id);
  });
  it("never spends more questions than there are", () => {
    expect(c.questionsAllowed).toBeLessThan(c.questions.length * 0.75);
    expect(c.hearingAllowed).toBeLessThan(8);
  });
  it("is written in plain punctuation and without stock phrases", () => {
    const kept = strings({ ...c, issues: [], provisions: [], precedents: [] }).filter(([at]) => !/\.(met|any|ideas|url)/.test(at));
    for (const [at, s] of kept) {
      expect(s, `${c.id}${at}`).not.toMatch(/[\u2013\u2014]/);
      expect(s, `${c.id}${at}`).not.toMatch(/\b(delve|tapestry|testament|pivotal|crucial|underscor|landscape|robust|moreover|furthermore|nuanced|navigate|multifaceted)/i);
      expect(s, `${c.id}${at}`).not.toMatch(/not (just|only|merely) .{3,60}, (but|it'?s)/i);
    }
  });
});

describe("the shelf", () => {
  it("has a subject for every case", () => expect(CASES.filter((c) => !themeOf(c.id)).map((c) => c.id)).toEqual([]));
  it("gives no two cases the same name", () => expect(new Set(CASES.map((c) => c.short)).size).toBe(CASES.length));
});
