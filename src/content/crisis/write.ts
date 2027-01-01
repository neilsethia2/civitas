/** Short forms for writing a crisis. */
import { any, checked, ideas, split } from "../constitution/write";
import type { Approach, Branch, Clause, Crisis, CrisisDoc, DocLook, Inquiry, Meter, News, Objective, Option, Pair, Public, Seat, Secret } from "./types";

/** "three :: Three years :: three years :: three|3" and, at the end, the paper it needs. */
const option = (s: string): Option => { const [id, label, spoken, words, needs] = s.split("::").map((x) => x.trim()); return { id: id!, label: label!, spoken: spoken!, words: ideas(words!), ...(needs ? { needs } : {}) }; };
export const clause = (id: string, title: string, short: string, ask: string, words: string, options: string[], only?: Branch): Clause => ({ id, title, short, ask, words: [any(words)], options: options.map(option), ...(only ? { only } : {}) });
/** "must fill=three,five :: Fill it before the loan falls due". */
export const aims = (list: string[]): Objective[] => list.map((s, i) => { const [head, text] = s.split("::").map((x) => x.trim()); const [rank, rest] = head!.split(" "); const [c, ok] = rest!.split("="); return { id: `o${i + 1}`, text: text!, rank: rank as Objective["rank"], clause: c!, ok: ok!.split(",") }; });
/** One line a clause: "fill 3 5 1 -8". */
export const worth = (s: string): Record<string, number[]> => Object.fromEntries(s.trim().split("\n").map((l) => { const [id, ...n] = l.trim().split(/\s+/); return [id!, n.map(Number)]; }));
export const on = (say: string, quiet: string) => ({ say, quiet });
export const never = (rule: string, unless?: string) => { const [c, o] = rule.split("="); return { clause: c!, options: o!.split(","), ...(unless ? { unless } : {}) }; };
export const seat = (s: Seat): Seat => s;
export const secret = (id: string, holder: string, lever: number, words: string, proof: string, truth: string, admit: string): Secret => ({ id, holder, lever, words: ideas(words), proof: split(proof), truth, admit });
type More = Partial<Pick<CrisisDoc, "table" | "settled">> & { bears?: string; weighs?: string };
/** who is "all" or the seats that hold it; when is a round, a branch, or "ask". */
export const doc = (id: string, name: string, from: string, date: string, look: DocLook, who: string, when: CrisisDoc["when"], record: CrisisDoc["record"], body: string[], truth: string, more: More = {}): CrisisDoc =>
  ({ id, name, from, date, look, held: who === "all" ? "all" : split(who), when, record, body, truth, bears: split(more.bears ?? ""), weighs: split(more.weighs ?? ""), ...(more.table ? { table: more.table } : {}), ...(more.settled ? { settled: more.settled } : {}) });
export const settledBy = (by: string, as: "confirmed" | "contradicted") => ({ by: split(by), as });
export const pair = (id: string, a: string, b: string, why: string): Pair => ({ id, a, b, why });
export const inquiry = (id: string, to: string, what: string, docId: string, more: { after?: string; not?: string } = {}): Inquiry => ({ id, to, what, doc: docId, ...(more.after ? { after: more.after } : {}), ...(more.not ? { not: split(more.not) } : {}) });
export const news = (at: News["at"], from: string, text: string, does = "", more: { if?: string; not?: string } = {}): News => ({ at, from, text, does, ...(more.if ? { if: more.if } : {}), ...(more.not ? { not: split(more.not) } : {}) });
/** Each choice is "label :: what they say back :: what it does :: when it can be said". */
export const approach = (id: string, from: string, at: Approach["at"], text: string, choices: string[], more: { if?: string; to?: string } = {}): Approach => ({ id, from, at, text, choices: choices.map((s, i) => { const [label, reply, does, when] = s.split("::").map((x) => x.trim()); return { id: `c${i + 1}`, label: label!, reply: reply!, does: does ?? "", ...(when ? { if: when } : {}) }; }), ...(more.if ? { if: more.if } : {}), ...(more.to ? { to: split(more.to) } : {}) });
export const open = (id: string, label: string, text: string, does: string, only?: string): Public => ({ id, label, text, does, ...(only ? { only: split(only) } : {}) });
/** moves: "fill:three -4 -6, low:600 +5 +8". */
export const meter = (id: string, name: string, unit: string, digits: number, good: 1 | -1, scale: number, base: string, moves: string): Meter => ({ id, name, unit, digits, good, scale, base: base.split(" ").map(Number), moves: Object.fromEntries(moves.split(",").map((m) => { const [k, a, b] = m.trim().split(/\s+/); return [k!, [Number(a), Number(b ?? 0)] as [number, number]]; })) });
export const crisis = (c: Omit<Crisis, "review">): Crisis => ({ ...c, review: checked });
