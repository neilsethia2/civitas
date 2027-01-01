import { describe, expect, it } from "vitest";
import { KNOWN_NAMES } from "@/content/figures";
import { QUESTIONS } from "@/content/who-said-it/questions";
import { DAILY_SETS, eraOf } from "@/content/who-said-it/sets";
import { judge } from "@/engine/session";
import { mentions, nameDistance } from "@/engine/match";

const by = new Map(QUESTIONS.map((q) => [q.id, q]));

describe("every question", () => {
  it.each(QUESTIONS.map((q) => [q.id, q] as const))("%s holds together", (_id, q) => {
    expect(q.quote.split(/\s+/).length, "excerpt length").toBeLessThan(15);
    expect(q.sources.length).toBeGreaterThan(0);
    for (const s of q.sources) expect(() => new URL(s.url)).not.toThrow();
    expect(Boolean(q.accept) !== Boolean(q.terms), "exactly one way to be right").toBe(true);
    expect(q.review.checkedBy).toBeTruthy();
    expect(q.review.approvedBy).not.toBe(q.review.checkedBy);
    if (q.format === "attribution") expect(q.claimed).toBeTruthy();
    for (const a of q.accept ?? []) expect(judge(q, a, KNOWN_NAMES).tone, a).toBe("right");
    for (const r of q.replies) for (const w of r.when) {
      const v = judge(q, w, KNOWN_NAMES);
      expect(v.tone, w).toBe(r.free ? "nudge" : "wrong");
      expect(v.say, w).toBe(r.say);
    }
  });
  it("accepts its own printed answer, unless it is 'unknown'", () => {
    for (const q of QUESTIONS) if (q.terms || !q.answer.startsWith("Unknown")) expect(judge(q, q.answer, KNOWN_NAMES).tone, q.answer).toBe("right");
  });
  it("gives nothing away in the prompt", () => {
    for (const q of QUESTIONS) for (const a of q.format === "attribution" ? [] : q.accept ?? []) expect(mentions(`${q.prompt} ${q.quote}`, a), `${q.id} ${a}`).toBe(false);
  });
  it("is written without dashes or stock phrases", () => {
    const text = JSON.stringify(QUESTIONS.map(({ sources: _s, ...q }) => q));
    expect(text).not.toMatch(/[\u2013\u2014]/);
    expect(text).not.toMatch(/\b(pivotal|testament|tapestry|underscore[sd]?|delve|landscape|crucial|showcas\w+|iconic|renowned|resonat\w+)\b/i);
  });
  it("has a unique id that gives nothing away", () => {
    expect(new Set(QUESTIONS.map((q) => q.id)).size).toBe(QUESTIONS.length);
    for (const q of QUESTIONS) expect(q.id).toMatch(/^wsi-\d{3}$/);
  });
});

describe("every daily set", () => {
  it.each(DAILY_SETS.map((s, i) => [i + 1, s] as const))("day %i follows the rules", (_n, ids) => {
    const set = ids.map((id) => by.get(id)!);
    expect(set).toHaveLength(5);
    const d = set.map((q) => q.difficulty);
    expect(d).toEqual([...d].sort((a, b) => a - b));
    expect(d[4]!).toBeGreaterThan(d[0]!);
    expect(set.filter((q) => q.region === "india").length).toBeGreaterThanOrEqual(2);
    expect(set.filter((q) => q.region === "world").length).toBeGreaterThanOrEqual(2);
    expect(new Set(set.map((q) => eraOf(q.year)).filter((e) => e !== "undated")).size).toBeGreaterThanOrEqual(3);
    expect(new Set(set.map((q) => q.category)).size).toBeGreaterThanOrEqual(3);
  });
  it("never repeats a question or a named answer in the rotation", () => {
    const all = DAILY_SETS.flat();
    expect(new Set(all).size).toBe(all.length);
    const answers = all.map((id) => by.get(id)!).filter((q) => q.format === "speaker").map((q) => q.answer);
    expect(new Set(answers).size).toBe(answers.length);
    expect(nameDistance("a", "b")).toBeNull();
  });
});
