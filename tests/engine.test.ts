import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { KNOWN_NAMES } from "@/content/figures";
import { QUESTIONS } from "@/content/who-said-it/questions";
import { distance, matchName, normalise, tokens } from "@/engine/match";
import { achievements, levelFor, localDate, longestStreak, streak } from "@/engine/progress";
import { judge, replay, scoreOf, type Action } from "@/engine/session";

const q = (id: string) => QUESTIONS.find((x) => x.id === id)!;
const say = (id: string, text: string) => judge(q(id), text, KNOWN_NAMES);
const guess = (text: string): Action => ({ t: "guess", text });

describe("matching names", () => {
  it("ignores case, accents, punctuation and titles", () => {
    expect(normalise("  Jean-Jacques   ROUSSEAU! ")).toBe("jean jacques rousseau");
    expect(tokens("Dr. B.R. Ambedkar")).toEqual(["br", "ambedkar"]);
    for (const t of ["ambedkar", "Dr Ambedkar", "B R Ambedkar", "BR Ambedkar", "b.r. ambedkar", "Dr. Bhimrao Ramji Ambedkar"]) {
      expect(say("wsi-001", t).tone, t).toBe("right");
    }
    expect(say("wsi-021", "Jeanjacques Rousseau").tone).toBe("right");
    expect(say("wsi-019", "J.F.K.").tone).toBe("right");
    expect(say("wsi-023", "Acton").tone).toBe("right");
  });
  it("forgives a small slip and says so", () => {
    expect(say("wsi-001", "Ambedker").say).toMatch(/spelling/);
    for (const [id, t] of [["wsi-016", "Margret Thatcher"], ["wsi-011", "Nkrumha"], ["wsi-028", "Macmilan"], ["wsi-032", "Naroji"], ["wsi-029", "Olympe de Gouge"], ["wsi-033", "Jawarharlal Nehru"]] as const) {
      expect(say(id, t).tone, t).toBe("right");
    }
  });
  it("does not forgive a slip in a short word", () => {
    expect(say("wsi-034", "Tilok").tone).toBe("right");
    expect(say("wsi-023", "Aston Villa").tone).toBe("wrong");
    expect(matchName("Mill", ["Mall"])).toBe("no");
  });
  it("never turns one real person into another", () => {
    expect(matchName("Sukarno", ["Suharto"], ["Sukarno"])).toBe("no");
    expect(say("wsi-002", "Rajiv Gandhi").tone).toBe("wrong");
    expect(say("wsi-002", "Gandhi")).toMatchObject({ tone: "nudge", free: true });
    expect(say("wsi-010", "Supreme Court of India").tone).toBe("wrong");
    expect(say("wsi-035", "Supreme Court")).toMatchObject({ tone: "nudge" });
    expect(say("wsi-035", "Supreme Court of India").tone).toBe("right");
    expect(say("wsi-004", "Hindustan Republican Association").tone).toBe("nudge");
  });
  it("counts swapped letters as one slip", () => expect(distance("nehru", "nerhu")).toBe(1));
});

describe("matching occasions", () => {
  it("accepts plain sentences", () => {
    for (const [id, t] of [
      ["wsi-015", "Gandhi was shot"], ["wsi-015", "assassination of mahatma gandhi"], ["wsi-015", "Gandhi's death"],
      ["wsi-012", "Mussolini invaded his country, Ethiopia"], ["wsi-012", "Italian invasion"],
      ["wsi-003", "1991 budget"], ["wsi-003", "Manmohan Singh's budget speech"], ["wsi-025", "marshall plan"],
      ["wsi-025", "aid to Europe"], ["wsi-027", "Mandela at the Rivonia trial"], ["wsi-027", "rivonia"],
      ["wsi-014", "his trial in Ahmedabad"], ["wsi-014", "the great trial"], ["wsi-017", "fulton"], ["wsi-024", "Balfor declaration"],
      ["wsi-012", "Italy invaded and the League of Nations did nothing"],
    ] as const) expect(say(id, t).tone, t).toBe("right");
  });
  it("asks for the missing half instead of marking it wrong", () => {
    expect(say("wsi-015", "gandhi")).toMatchObject({ tone: "nudge", say: "Yes, it's about him. What had happened?" });
    expect(say("wsi-012", "ethiopia was invaded")).toMatchObject({ tone: "nudge", say: "By whom?" });
    expect(say("wsi-003", "the budget")).toMatchObject({ tone: "nudge", say: "Which year's?" });
  });
  it("is not fooled by the wrong Gandhi or the wrong trial", () => {
    expect(say("wsi-015", "Indira Gandhi was assassinated").tone).toBe("wrong");
    expect(say("wsi-027", "Mandela's treason trial").tone).toBe("wrong");
  });
});

describe("a session", () => {
  const start = { ids: ["wsi-001", "wsi-002"], rules: { attempts: 4, hints: true } };
  const run = (a: Action[]) => replay(start, a, q, KNOWN_NAMES);
  it("takes 20 for a hint and 10 for a miss", () => {
    const s = run([guess("Nehru"), { t: "hint" }, guess("Ambedkar")]);
    expect(scoreOf(s.questions[0]!)).toBe(70);
  });
  it("never pays less than 10 for a right answer", () => {
    const s = run([guess("aaa"), guess("bbb"), guess("ccc"), { t: "hint" }, { t: "hint" }, { t: "hint" }, guess("Ambedkar")]);
    expect(scoreOf(s.questions[0]!)).toBe(10);
  });
  it("closes after four misses and pays nothing", () => {
    const s = run([guess("a1"), guess("a2"), guess("a3"), guess("a4"), guess("Ambedkar")]);
    expect(s.questions[0]).toMatchObject({ status: "missed", misses: 4 });
    expect(scoreOf(s.questions[0]!)).toBe(0);
  });
  it("does not charge twice for the same wrong answer", () => {
    expect(run([guess("Nehru"), guess(" nehru ")]).questions[0]!.misses).toBe(1);
  });
  it("lets a half answer off three times, then charges", () => {
    const s = replay({ ids: ["wsi-003"], rules: start.rules }, ["1991", "91", "manmohan", "reforms"].map(guess), q);
    expect(s.questions[0]).toMatchObject({ nudges: 3, misses: 1 });
  });
  it("cannot skip an open question or act on a finished one", () => {
    expect(run([{ t: "next" }]).index).toBe(0);
    const s = run([guess("Ambedkar"), { t: "hint" }, guess("Nehru"), { t: "next" }, { t: "giveUp" }, { t: "next" }, { t: "next" }]);
    expect(s).toMatchObject({ done: true, index: 1 });
    expect(s.questions.map(scoreOf)).toEqual([100, 0]);
  });
  it("gives the same state every time it is replayed", () => {
    const a = [guess("Nehru"), { t: "hint" } as Action, guess("Ambedkar"), { t: "next" } as Action];
    expect(run(a)).toEqual(run(a));
  });
});

describe("progress", () => {
  it("counts a streak up to yesterday until today is played", () => {
    const d = ["2027-01-01", "2027-01-02", "2027-01-03"];
    expect(streak(d, "2027-01-03")).toBe(3);
    expect(streak(d, "2027-01-04")).toBe(3);
    expect(streak(d, "2027-01-05")).toBe(0);
    expect(longestStreak([...d, "2027-02-01"])).toBe(3);
  });
  it("uses the player's own calendar date", () => expect(localDate(new Date(2027, 0, 1, 0, 5))).toBe("2027-01-01"));
  it("levels up at 200 and then by a tenth more", () => {
    expect(levelFor(199)).toMatchObject({ level: 1 });
    expect(levelFor(200)).toMatchObject({ level: 2, into: 0, needs: 220 });
  });
  it("caps achievement progress", () => {
    const played = Array.from({ length: 3 }, () => ({ kind: "daily" as const, date: "2027-01-01", score: 500, max: 500, marks: [] }));
    expect(achievements(played, []).find((a) => a.id === "first")).toMatchObject({ have: 1, need: 1 });
  });
});

it("the engine imports nothing from React, Next or the server", () => {
  for (const f of readdirSync("src/engine")) {
    expect(readFileSync(`src/engine/${f}`, "utf8"), f).not.toMatch(/from "(react|next|@\/ui|\.\.\/server|\.\.\/ui)/);
  }
});
