/** A compact way to write three judgments in one case: the same facts, questions and law, decided three ways. */
import type { Outcome } from "@/content/constitution/types";
import type { CourtAction, Holds, Work } from "@/engine/court";

export interface Model {
  /** What the judge asked and caught before writing. */
  asks: string;
  flags: string;
  facts: [string, string][];
  questions: { q: string; provisions: string; cites: string; uses: Record<string, string> }[];
  stakes: string;
  results: Record<Outcome, { answers: [Holds, string][]; replies: Record<string, string>; remedies: string; order?: string }>;
}
const list = (s: string) => s.split(/\s+/).filter(Boolean);
export const before = (m: Model): CourtAction[] => [
  ...list(m.asks).map((id): CourtAction => ({ t: "ask", id })),
  ...list(m.flags).map((p): CourtAction => { const [a, b] = p.split("+"); return { t: "flag", a: a!, b: b! }; }),
];
export const write = (m: Model, outcome: Outcome): Work => {
  const r = m.results[outcome];
  return {
    facts: m.facts.map(([text, cites]) => ({ text, cites: list(cites) })),
    findings: m.questions.map((q, i) => ({ question: q.q, text: r.answers[i]![1], holds: r.answers[i]![0], provisions: list(q.provisions), cites: list(q.cites), precedents: Object.entries(q.uses).map(([id, why]) => ({ id, why })) })),
    replies: r.replies, outcome, remedies: list(r.remedies), order: r.order ?? "", reflection: m.stakes,
  };
};
