import { describe, expect, it } from "vitest";
import { CASES, caseOf, lawOf } from "@/content/constitution";
import { assess, caseXp, closestTo, readQuestion, replayCourt, type CourtAction, type CourtStart, type Work } from "@/engine/court";
import { coversAll, quoteFor, touches } from "@/engine/ideas";
import { handleCourt, type CourtReply, type CourtSave, type Listing } from "@/server/court";
import { signedKeeper } from "@/server/token";
import { INDIA_ALLOW, INDIA_DISMISS, INDIA_PART, LAZY, UK_DISMISS, UK_PART, US_ALLOW, US_DISMISS, US_PART } from "./fixtures/judgments";

const env = { keeper: signedKeeper<CourtSave>("test", "constitution"), requireApproval: false };
const open = (caseId: string, role: CourtStart["role"] = "judge", strict = false) => handleCourt({ op: "open", caseId, role, strict }, env) as CourtReply;
const act = (g: CourtReply, action: object) => handleCourt({ op: "act", token: g.token, action }, env) as CourtReply;
const mark = (caseId: string, work: Work, before: CourtAction[] = [], role: CourtStart["role"] = "judge") => {
  const c = caseOf(caseId)!;
  const start = { caseId, role, strict: false };
  return assess(c, lawOf(c), start, replayCourt(c, start, [...before, { t: "submit", work }]));
};
const ask = (...ids: string[]): CourtAction[] => ids.map((id) => ({ t: "ask", id }));
const flag = (a: string, b: string): CourtAction => ({ t: "flag", a, b });
const IN = [...ask("q2", "q6", "q7", "q9", "q10"), flag("d7.1", "d3.4"), flag("d2.1", "d4.3")];

describe("reading for ideas", () => {
  it("finds word families, opposites included, and forgives a slip in a long word", () => {
    expect(touches("This was wholly disproportionate.", ["proportion*"])).toBe(true);
    expect(touches("The proportionality of it", ["proportion*"])).toBe(true);
    expect(touches("the propotionality of it", ["proportion*"])).toBe(true);
    expect(touches("They didn't publish it", ["didn't publish"])).toBe(true);
    expect(coversAll("a review of the order", [["review*"], ["order"]])).toBe(true);
  });
  it("quotes the sentence that carried the idea", () => {
    expect(quoteFor("It rained. The order was never published. So what?", ["publish*"])).toBe("The order was never published.");
  });
});

describe("marking a judgment", () => {
  it("rewards careful work whichever way it goes", () => {
    const scores = {
      allow: mark("kharsal", INDIA_ALLOW, IN).total,
      dismiss: mark("kharsal", INDIA_DISMISS, IN).total,
      part: mark("saltmere", UK_PART, [...ask("q3", "q6", "q9"), flag("d5.2", "d6.1"), flag("d5.2", "d2.3")]).total,
      school: mark("marchetti", US_DISMISS, [...ask("q3", "q7", "q8", "q9"), flag("d7.1", "d4.2"), flag("d7.2", "q3")]).total,
    };
    for (const [k, v] of Object.entries(scores)) expect(v, `${k} ${JSON.stringify(scores)}`).toBeGreaterThanOrEqual(80);
    expect(Math.abs(scores.allow - scores.dismiss)).toBeLessThan(12);
  });
  it("does right by judgments written without the marking in view", () => {
    const uk = mark("saltmere", UK_DISMISS, [...ask("q6"), flag("d5.2", "d6.1")]).total;
    const us = mark("marchetti", US_ALLOW, [...ask("q2", "q4", "q5", "q8", "q9", "q11"), flag("d7.1", "q2"), flag("d7.3", "q4")]).total;
    const india = mark("kharsal", INDIA_PART, [...ask("q7"), flag("d7.1", "d3.4")]).total;
    const school = mark("marchetti", US_PART, [...ask("q2", "q5", "q8", "q9"), flag("d7.1", "d4.2")]).total;
    expect(Math.min(uk, us, india, school), `${uk} ${us} ${india} ${school}`).toBeGreaterThanOrEqual(70);
  });
  it("isn't taken in by a lazy one", () => {
    expect(mark("kharsal", LAZY).total).toBeLessThan(25);
  });
  it("marks down a result that doesn't follow", () => {
    const good = mark("kharsal", INDIA_ALLOW, IN);
    const odd = mark("kharsal", { ...INDIA_ALLOW, outcome: "dismiss", remedies: ["declare-both"] }, IN);
    const part = (a: typeof good) => a.criteria.find((x) => x.id === "consistency")!.score;
    expect(part(good)).toBe(10);
    expect(part(odd)).toBe(0);
  });
  it("won't let a British judge strike down an Act", () => {
    const a = mark("saltmere", { ...UK_PART, remedies: ["strike"] });
    expect(JSON.stringify(a)).toContain("something no court in the United Kingdom can do");
  });
  it("quotes the player back to themselves", () => {
    const a = mark("kharsal", INDIA_ALLOW, IN);
    expect(a.criteria.find((x) => x.id === "questions")!.lines.some((l) => l.quote && JSON.stringify(INDIA_ALLOW).includes(l.quote))).toBe(true);
  });
  it("adds up to a hundred for every role", () => {
    for (const role of ["judge", "petitioner", "respondent"] as const) {
      expect(mark("kharsal", INDIA_ALLOW, [], role).criteria.reduce((n, x) => n + x.weight, 0)).toBe(100);
    }
    expect(caseXp("judge", true, 100)).toBe(400);
    expect(caseXp("judge", false, 0)).toBeGreaterThanOrEqual(140);
  });
});

describe("questions in the player's own words", () => {
  const cases: [string, string, string, string][] = [
    ["kharsal", "bhargava", "who chose nine tehsils and why?", "q1"],
    ["kharsal", "bhargava", "could you have switched it off in only two tehsils?", "q2"],
    ["kharsal", "bhargava", "why didnt you reply to the editor's letters", "q5"],
    ["kharsal", "sp", "did it actually help?", "q8"],
    ["saltmere", "pell", "why did he choose option C?", "q1"],
    ["saltmere", "pell", "how many of the 64 had a certificate?", "q6"],
    ["marchetti", "hartwell", "did the board chair talk to you before you suspended her?", "q2"],
    ["marchetti", "hartwell", "what punishment did the other students get?", "q5"],
    ["marchetti", "okafor", "what was your class like?", "q11"],
  ];
  it.each(cases)("%s %s: %s", (id, to, text, want) => {
    expect(closestTo(text, caseOf(id)!.questions.filter((q) => q.to === to))?.id).toBe(want);
  });
  it("uses the answer to settle what a vague question meant", () => {
    const c = caseOf("marchetti")!;
    expect(readQuestion(c, "What now?", { text: "x" })).toBeNull();
    expect(readQuestion(c, "And so what happens now?", { text: "The case isn't moot. She gets nominal damages and the policy goes.", provisions: ["us-1983"] })?.id).toBe("i3");
  });
  it("reads a legal question however it is put", () => {
    const r = (id: string, t: string) => readQuestion(caseOf(id)!, t)?.id;
    expect(r("kharsal", "did the state have to publish the orders")).toBe("i1");
    expect(r("kharsal", "was three weeks too long and too wide")).toBe("i2");
    expect(r("kharsal", "is the case moot")).toBe("i3");
    expect(r("saltmere", "can a minister bypass an act of parliament")).toBe("i1");
    expect(r("saltmere", "what does section 9 permit")).toBe("i2");
    expect(r("marchetti", "can a school punish a post made at home")).toBe("i1");
    expect(r("marchetti", "was the walkout a real disruption")).toBe("i2");
    expect(r("marchetti", "what should happen to her record")).toBe("i3");
    expect(r("kharsal", "what is the meaning of life")).toBeUndefined();
  });
});

describe("the courtroom service", () => {
  it("lists every case and tells nobody what the marking looks for", () => {
    const { cases } = handleCourt({ op: "list" }, env) as { cases: Listing[] };
    expect(cases.map((c) => c.jurisdiction)).toEqual(CASES.map((c) => c.jurisdiction));
    for (const c of CASES) {
      const text = JSON.stringify(open(c.id));
      for (const q of c.questions) expect(text, q.id).not.toContain(JSON.stringify(q.answer).slice(1, 60));
      for (const i of c.issues) expect(text).not.toContain(i.label);
      for (const x of c.contradictions) expect(text).not.toContain(x.why);
      for (const s of ["petitioner", "respondent"] as const) for (const a of c.arguments[s]) expect(text).not.toContain(a.reply);
      for (const p of lawOf(c).precedents) expect(text).not.toContain(p.really);
      expect(text).not.toContain(c.learning.history[0]!.slice(0, 60));
    }
  });
  it("keeps count of questions, and doesn't charge for one nobody can answer", () => {
    let g = open("kharsal");
    expect(g.view.left).toBe(6);
    g = act(g, { t: "say", where: "room", to: "bhargava", text: "what did you have for breakfast?" });
    expect(g.view).toMatchObject({ left: 6, say: { tone: "miss" } });
    g = act(g, { t: "say", where: "room", to: "bhargava", text: "who decided on nine tehsils and why?" });
    expect(g.view.left).toBe(5);
    expect(g.view.asked[0]!.answer).toContain("over the telephone");
    g = act(g, { t: "ask", id: "q1" });
    expect(g.view.left).toBe(5);
    for (const id of ["q2", "q3", "q4", "q5", "q6", "q7"]) g = act(g, { t: "ask", id });
    expect(g.view.left).toBe(0);
    expect(g.view.asked).toHaveLength(6);
  });
  it("points a question at the right person", () => {
    const g = act(open("kharsal"), { t: "say", where: "room", to: "sp", text: "was the supreme court judgment on publishing known to you?" });
    expect(g.view.say!.text).toContain("Bhargava");
  });
  it("lets a judge hear counsel, and puts counsel under the judge", () => {
    let g = act(open("saltmere"), { t: "say", where: "respondent", text: "how do you distinguish Fire Brigades Union?" });
    expect(g.view.hearingLeft).toBe(4);
    expect(g.view.heard.respondent[0]!.answer).toContain("In two ways");
    g = open("saltmere", "respondent");
    expect(g.view.exchanges).toHaveLength(1);
    g = act(g, { t: "answer", text: "I'd rather talk about the budget if I may." });
    expect(g.view.exchanges[0]).toMatchObject({ over: false });
    g = act(g, { t: "answer", text: "The word is shall, and I accept it's a duty." });
    expect(g.view.exchanges[0]).toMatchObject({ over: true, got: 0.5 });
    g = act(g, { t: "answer", text: "Because section 9 is a saving clause and there wasn't one in that case." });
    expect(g.view.exchanges[1]).toMatchObject({ over: true, got: 1 });
  });
  it("only compares passages the player has seen", () => {
    let g = act(open("kharsal"), { t: "flag", a: "d7.1", b: "q10" });
    expect(g.view.flags).toHaveLength(0);
    g = act(act(g, { t: "ask", id: "q10" }), { t: "flag", a: "q10", b: "d7.1" });
    expect(g.view.flags[0]!.why).toContain("found out from the order");
  });
  it("marks a submitted judgment once, then shows the panels", () => {
    let g = act(open("kharsal"), { t: "submit", work: INDIA_ALLOW });
    expect(g.view.result!.learning.history.length).toBeGreaterThan(1);
    expect(g.view.result!.outcome).toBe("allow");
    const before = g.view.result!.total;
    g = act(g, { t: "submit", work: LAZY });
    expect(g.view.result!.total).toBe(before);
    expect((handleCourt({ op: "resume", token: g.token }, env) as CourtReply).view.result!.total).toBe(before);
  });
  it("takes a researcher's memo", () => {
    const g = act(open("marchetti", "researcher"), { t: "memo", memo: { advice: "", picks: [
      { id: "mahanoy", why: "Schools have less power over speech off campus." }, { id: "tinker", why: "They need a substantial disruption, not a vague fear." },
      { id: "uzuegbunam", why: "Nominal damages keep the claim alive." }, { id: "us-1a", why: "It protects speech off campus and at school." }, { id: "us-1983", why: "It's the statute that lets her sue for relief." }] } });
    expect(g.view.result!.total).toBeGreaterThan(90);
  });
  it("refuses an empty judgment, a tampered save and a save from another game", () => {
    const g = open("kharsal");
    expect(() => act(g, { t: "submit", work: { ...LAZY, findings: [] } })).toThrow("nothing here to mark");
    expect(() => act(g, { t: "submit", work: { ...LAZY, outcome: null } })).toThrow("who wins");
    expect(() => act({ ...g, token: `${g.token}x` }, { t: "ask", id: "q1" })).toThrow();
    const other = signedKeeper<CourtSave>("test").seal({ v: 1, caseId: "kharsal", role: "judge", strict: false, actions: [] });
    expect(() => act({ ...g, token: other }, { t: "ask", id: "q1" })).toThrow("can't be read");
  });
});
