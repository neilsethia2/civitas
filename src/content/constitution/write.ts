/** Short forms for writing a case, so a file reads like its content and not like its brackets. */
import type { Review, Source } from "../types";
import type { Argument, BankQuestion, Case, Doc, Grill, Ideas, Issue, Outcome, Precedent, Provision, Remedy } from "./types";

export const checked: Review = { status: "source-checked", checkedOn: "2027-01-01", checkedBy: "Claude", approvedBy: null };

/** "a|b" is one idea said two ways. */
export const any = (s: string): string[] => s.split("|").map((x) => x.trim()).filter(Boolean);
/** "a|b ; c" is two ideas, both needed. */
export const ideas = (s: string): Ideas => s.split(";").map(any);
const ids = (s: string): string[] => s.split(/\s+/).filter(Boolean);

export const doc = (id: string, name: string, from: string, date: string, body: string[], more: Partial<Pick<Doc, "note" | "look">> = {}): Doc => ({ id, name, from, date, body, ...more });
export const arg = (id: string, head: string, body: string, met: string, reply: string): Argument => ({ id, head, body, met: any(met), reply });
export const ask = (id: string, to: string, topic: string, q: string, answer: string, i: string): BankQuestion => ({ id, to, topic, ask: q, answer, ideas: ideas(i) });
export const say = (id: string, q: string, answer: string, i: string) => ({ id, ask: q, answer, ideas: ideas(i) });
export const grill = (q: string, i: string, good: string, press: string, settle: string): Grill => ({ ask: q, ideas: ideas(i), good, press, settle });
export const clash = (a: string, b: string, why: string) => ({ a, b, why });
export const order = (id: string, text: string, goes: string, why: string): Remedy => ({ id, text, goesWith: ids(goes) as Outcome[], why });
/** Each point is "what it is :: ways of saying it". */
export const issue = (id: string, label: string, i: string, law: { core: string; fine?: string; lead?: string; also?: string }, passages: string, points: string[], more: Partial<Pick<Issue, "relief" | "fatal">> = {}): Issue => ({
  id, label, ideas: ideas(i), passages: ids(passages),
  provisions: { core: ids(law.core), fine: ids(law.fine ?? "") }, precedents: { lead: ids(law.lead ?? ""), fine: ids(law.also ?? "") },
  points: points.map((p) => { const [s, a] = p.split("::"); return { say: s!.trim(), any: any(a!) }; }), ...more,
});
export const src = (title: string, url: string, kind: Source["kind"] = "primary"): Source => ({ title, url, kind });
export const precedent = (id: string, name: string, cite: string, court: string, year: number, facts: string, held: string, source: Source, stands: string, really: string): Precedent =>
  ({ id, name, cite, court, year, facts, held, source, review: checked, stands: ideas(stands), really });
export const text = (id: string, name: string, says: string, source?: Source): Provision => ({ id, name, says, reality: source ? "real" : "fictional", source });
export const split = ids;

/** A case written in the short style: about half an hour in the judge's chair. */
export const shortCase = (c: Omit<Case, "review" | "questionsAllowed" | "hearingAllowed"> & Partial<Pick<Case, "questionsAllowed" | "hearingAllowed">>): Case =>
  ({ questionsAllowed: 5, hearingAllowed: 3, ...c, review: checked });
