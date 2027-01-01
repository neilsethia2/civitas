/** Every case has to be winnable by either side, and the middle. Three model judgments each, all marked well. */
import { describe, expect, it } from "vitest";
import { CASES, lawOf } from "@/content/constitution";
import { assess, replayCourt } from "@/engine/court";
import { before, write, type Model } from "./fixtures/more/model";
import { INDIA_MODELS } from "./fixtures/more/india";
import { UK_MODELS } from "./fixtures/more/uk";
import { US_MODELS } from "./fixtures/more/us";

const MODELS: Record<string, Model> = { ...US_MODELS, ...UK_MODELS, ...INDIA_MODELS };
const FIRST = ["kharsal", "saltmere", "marchetti"]; // these are in court.test.ts

describe("model judgments", () => {
  it("covers every case", () => expect(CASES.map((c) => c.id).filter((id) => !FIRST.includes(id) && !MODELS[id])).toEqual([]));
  describe.each(CASES.filter((c) => MODELS[c.id]).map((c) => [c.id, c] as const))("%s", (_, c) => {
    const m = MODELS[c.id]!;
    const mark = (o: "allow" | "part" | "dismiss") => {
      const start = { caseId: c.id, role: "judge" as const, strict: false };
      const state = replayCourt(c, start, [...before(m), { t: "submit", work: write(m, o) }]);
      expect(state.asked.length, "every question was allowed").toBe(m.asks.split(" ").length);
      return { ...assess(c, lawOf(c), start, state), flags: state.flags };
    };
    it("does well whoever wins, by about the same amount", () => {
      const all = (["allow", "part", "dismiss"] as const).map((o) => [o, mark(o)] as const);
      const show = all.map(([o, a]) => `${o} ${a.total}: ${a.criteria.flatMap((k) => k.lines.filter((l) => l.got < 1).map((l) => `\n   [${k.id} ${l.got}] ${l.say.slice(0, 170)}`)).join("")}`).join("\n");
      if (process.env.SHOW) console.info(c.id, show);
      for (const [o, a] of all) { expect(a.total, `${c.id} ${o}\n${show}`).toBeGreaterThanOrEqual(75); expect(a.flags.every((f) => f.why)).toBe(true); }
      const totals = all.map(([, a]) => a.total);
      expect(Math.max(...totals) - Math.min(...totals), show).toBeLessThanOrEqual(15);
    });
  });
});
