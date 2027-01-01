import { describe, expect, it } from "vitest";
import { QUESTIONS } from "@/content/who-said-it/questions";
import { handle, type Env, type Today, type View } from "@/server/service";
import { signedKeeper } from "@/server/token";

const env: Env = { keeper: signedKeeper("test"), serverDate: "2027-01-01", random: Math.random, requireApproval: false };
type Game = { token: string; view: View };
const start = (date = "2027-01-01", today = date) => handle({ op: "start", kind: "daily", date, today }, { ...env, serverDate: today }) as Game;
const act = (g: Game, action: object) => handle({ op: "act", token: g.token, action }, env) as Game;
const practice = (options: object, seen: string[] = []) => handle({ op: "start", kind: "practice", today: "2027-01-01", options, seen }, env) as Game;

describe("the service", () => {
  it("says nothing about the answer while a question is open", () => {
    let g = start();
    const first = QUESTIONS.find((q) => q.id === "wsi-015")!;
    const leak = (v: View) => { const t = JSON.stringify(v); return [first.answer, first.hints[1], first.context].some((x) => t.includes(x)); };
    expect(leak(g.view)).toBe(false);
    g = act(g, { t: "guess", text: "partition" });
    expect(leak(g.view)).toBe(false);
    expect(g.view.feedback?.say).toBe("Partition was five months earlier.");
    g = act(g, { t: "hint" });
    expect(g.view.question.hints).toEqual([first.hints[0]]);
    expect(leak(g.view)).toBe(false);
    g = act(g, { t: "guess", text: "gandhi was shot" });
    expect(g.view.question.reveal).toMatchObject({ answer: first.answer, score: 70, mark: "helped" });
  });
  it("plays a whole day for full marks", () => {
    let g = start();
    for (const a of ["gandhi killed", "fulton", "ambedkar", "evelyn beatrice hall", "olympe de gouges"]) {
      g = act(act(g, { t: "guess", text: a }), { t: "next" });
    }
    expect(g.view).toMatchObject({ done: true, score: 500, max: 500 });
    expect(g.view.reveals).toHaveLength(5);
  });
  it("refuses an edited token", () => {
    const g = start();
    const [body, mac] = g.token.split(".");
    const save = JSON.parse(Buffer.from(body!, "base64url").toString());
    save.rules.attempts = 99;
    const forged = `${Buffer.from(JSON.stringify(save)).toString("base64url")}.${mac}`;
    expect(() => handle({ op: "act", token: forged, action: { t: "hint" } }, env)).toThrow(/can't be read/);
  });
  it("won't deal tomorrow's set, or trust a device two days out", () => {
    expect(() => start("2027-01-02", "2027-01-01")).toThrow(/hasn't happened/);
    expect(() => handle({ op: "today", today: "2027-01-09" }, env)).toThrow(/date looks wrong/);
    expect(() => start("2026-12-31", "2027-01-01")).toThrow(/no daily before/);
  });
  it("marks the rotation as a rerun after the sixth day", () => {
    expect(start("2027-01-06").view.rerun).toBe(false);
    expect(start("2027-01-07").view.rerun).toBe(true);
  });
  it("keeps today's five out of practice", () => {
    for (let i = 0; i < 20; i++) {
      const g = practice({ length: 20 });
      const ids = JSON.parse(Buffer.from(g.token.split(".")[0]!, "base64url").toString()).ids;
      expect(ids).not.toContain("wsi-015");
    }
  });
  it("respects every practice choice", () => {
    const g = practice({ region: "india", formats: ["institution"], length: 20, attempts: 1, hints: false });
    const ids: string[] = JSON.parse(Buffer.from(g.token.split(".")[0]!, "base64url").toString()).ids;
    expect(ids.length).toBeGreaterThan(0);
    for (const id of ids) expect(QUESTIONS.find((q) => q.id === id)).toMatchObject({ region: "india", format: "institution" });
    expect(act(g, { t: "hint" }).view.question.hints).toEqual([]);
    expect(act(g, { t: "guess", text: "nope" }).view.question.status).toBe("missed");
    expect(() => practice({ categories: ["treaties"], region: "india" })).toThrow(/Loosen/);
  });
  it("deals unseen questions first", () => {
    const all = QUESTIONS.map((q) => q.id);
    const g = practice({ length: 5 }, all.filter((id) => id !== "wsi-033"));
    expect(JSON.parse(Buffer.from(g.token.split(".")[0]!, "base64url").toString()).ids[0]).toBe("wsi-033");
  });
  it("serves nothing unapproved when approval is required", () => {
    expect(() => handle({ op: "today", today: "2027-01-01" }, { ...env, requireApproval: true })).toThrow(/no approved set/);
  });
  it("sends a catalogue with no ids in it", () => {
    const t = handle({ op: "today", today: "2027-01-01" }, env) as Today;
    expect(t.catalogue).toHaveLength(t.poolSize - 5);
    expect(JSON.stringify(t)).not.toMatch(/wsi-/);
  });
  it("turns nonsense away", () => {
    for (const bad of [null, {}, { op: "act", token: "x", action: { t: "win" } }, { op: "today", today: "2027-02-31" }]) expect(() => handle(bad, env)).toThrow();
  });
});
