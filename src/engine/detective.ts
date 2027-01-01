/**
 * An investigation: asking for things while there are days left, and marking what comes out of it.
 * The board, the timeline and the report live on the player's desk until they're filed. Filing is the last action.
 */
import type { Chair, Conclusion, Investigation, Lead, LinkKind, Pair, Status } from "../content/detective/types";
import { closestTo } from "./court";
import { quoteFor, touches, wordsOf } from "./ideas";

export type ProbeAction =
  | { t: "ask"; to: string; text: string }
  | { t: "lead"; id: string }
  | { t: "nudge" }
  | { t: "file"; report: Report };
export interface ProbeStart { caseId: string; chair: Chair; strict: boolean }
export interface Tag { firsthand: boolean | null; official: boolean | null }
export interface Finding { allegation: string; is: Conclusion | null; why: string; cites: string[] }
export interface Report {
  tags: Record<string, Tag>;
  /** What the player made of each passage they pinned. */
  sorted: Record<string, Status>;
  links: { a: string; b: string; as: LinkKind }[];
  line: { at: string; on: string }[];
  findings: Finding[];
  others: string;
  gaps: string;
}
export interface Asked { id: string; said: string; shut: boolean }
export interface ProbeState {
  asked: Asked[];
  daysLeft: number;
  nudged: number;
  say: { tone: "fine" | "miss"; text: string } | null;
  report: Report | null;
  /** The last action changed nothing and needn't be kept. */
  idle: boolean;
}
export const daysFor = (c: Investigation, s: ProbeStart) => (s.strict ? Math.round(c.days * 0.75) : c.days);
const leadOf = (c: Investigation, id: string) => c.leads.find((l) => l.id === id);

export function replayProbe(c: Investigation, start: ProbeStart, actions: readonly ProbeAction[]): ProbeState {
  const s: ProbeState = { asked: [], daysLeft: daysFor(c, start), nudged: 0, say: null, report: null, idle: false };
  for (const a of actions) {
    s.say = null;
    s.idle = true;
    if (s.report) break;
    if (a.t === "file") { s.report = a.report; s.idle = false; continue; }
    if (a.t === "nudge") {
      if (!start.strict && s.nudged < c.nudges.length) { s.nudged += 1; s.idle = false; }
      continue;
    }
    const found: Lead | null | undefined = a.t === "lead" ? (start.strict ? null : leadOf(c, a.id)) : closestTo(a.text, c.leads.filter((l) => l.to === a.to));
    if (!found) { s.say = { tone: "miss", text: "They don't follow, or there's nothing under that heading. It hasn't cost you any time. Try asking about one particular thing." }; continue; }
    if (s.asked.some((x) => x.id === found.id)) { s.say = { tone: "miss", text: "You've already had an answer to that." }; continue; }
    const cost = c.contacts.find((x) => x.id === found.to)!.days;
    if (cost > s.daysLeft) { s.say = { tone: "miss", text: "There isn't time. You'd have to file without the answer." }; continue; }
    s.daysLeft -= cost;
    s.asked.push({ id: found.id, said: a.t === "ask" ? a.text : found.what, shut: !!found.only && found.only !== start.chair });
    s.say = { tone: "fine", text: "" };
    s.idle = false;
  }
  return s;
}

/** The papers and answers this player has actually got. */
export function holding(c: Investigation, s: Pick<ProbeState, "asked">) {
  const open = s.asked.filter((a) => !a.shut).map((a) => leadOf(c, a.id)!);
  const sent = new Set(open.map((l) => l.paper).filter(Boolean));
  const papers = c.papers.filter((p) => !c.later.includes(p.id) || sent.has(p.id));
  const passages = new Set([...papers.flatMap((p) => p.body.map((_b, i) => `${p.id}.${i + 1}`)), ...open.map((l) => l.id)]);
  return { papers, passages };
}

export interface Line { got: 0 | 0.5 | 1; say: string; quote?: string }
export interface Criterion { id: string; name: string; weight: number; score: number; lines: Line[] }
export interface Checked { as: LinkKind; a: string; b: string; why: string; mark: "found" | "missed" | "wrong" }
export interface ProbeMarks { total: number; criteria: Criterion[]; links: Checked[] }

const both = (p: Pair, x: string, y: string) => (p.a.includes(x) && p.b.includes(y)) || (p.a.includes(y) && p.b.includes(x));
const within = (p: Pair, has: Set<string>) => p.a.some((x) => has.has(x)) && p.b.some((x) => has.has(x));
const share = (weight: number, got: number, need: number) => (need <= 0 ? weight : Math.round(weight * Math.max(0, Math.min(1, got / need))));

export function assessProbe(c: Investigation, s: ProbeState): ProbeMarks {
  const r = s.report;
  if (!r) return { total: 0, criteria: [], links: [] };
  const has = holding(c, s);
  const criteria: Criterion[] = [];
  const add = (id: string, name: string, weight: number, score: number, lines: Line[]) => criteria.push({ id, name, weight, score, lines });

  // Who is speaking, and did they see it?
  const tagLines = has.papers.map((p): Line => {
    const t = r.tags[p.id];
    const got = ((t?.firsthand === p.firsthand ? 0.5 : 0) + (t?.official === p.official ? 0.5 : 0)) as Line["got"];
    return { got, say: `${p.name}: ${p.firsthand ? "first hand" : "repeating somebody else"}, ${p.official ? "official" : "unofficial"}.` };
  });
  add("sources", "Knowing your sources", 10, share(10, tagLines.reduce((n, l) => n + l.got, 0), has.papers.length * 0.85), tagLines);

  const moments = c.moments.filter((m) => m.cites.some((x) => has.passages.has(x)));
  const placed = moments.map((m): Line => {
    const put = r.line.filter((l) => m.cites.includes(l.at));
    const right = put.some((l) => l.on === m.on);
    return { got: right ? 1 : 0, say: right ? m.what : put.length ? `${m.what} You had it on another day.` : `${m.what} It wasn't on your timeline.` };
  });
  add("timeline", "What happened when", 15, share(15, placed.reduce((n, l) => n + l.got, 0), Math.ceil(moments.length * 0.7)), placed);

  const clashes = c.clashes.filter((p) => within(p, has.passages));
  const mine = r.links.filter((l) => l.as === "clashes");
  const hit = clashes.filter((p) => mine.some((l) => both(p, l.a, l.b)));
  const fell = c.traps.filter((t) => t.as === "clashes" && mine.some((l) => both(t, l.a, l.b)));
  const loose = mine.filter((l) => !c.clashes.some((p) => both(p, l.a, l.b)) && !c.traps.some((t) => t.as === "clashes" && both(t, l.a, l.b)));
  const clashScore = share(20, hit.length, Math.max(1, clashes.length > 3 ? clashes.length - 1 : clashes.length));
  add("clashes", "Where the accounts disagree", 20, Math.max(0, clashScore - fell.length * 3 - Math.max(0, loose.length - 2) * 2), [
    ...clashes.map((p): Line => ({ got: hit.includes(p) ? 1 : 0, say: p.why })),
    ...fell.map((t): Line => ({ got: 0, say: `This one wasn't a clash. ${t.why}` })),
    ...(loose.length > 2 ? [{ got: 0, say: `You marked ${loose.length} other clashes that we couldn't see. Two are let through. After that each one costs a little, or it would pay to mark everything.` } as Line] : []),
  ]);

  const claims = c.claims.filter((x) => has.passages.has(x.at));
  let credit = 0;
  const claimLines = claims.map((x): Line => {
    const as = r.sorted[x.at];
    if (as === x.is) { credit += 1; return { got: 1, say: x.why }; }
    if (!as) return { got: 0, say: `You didn't sort this one. ${x.why}` };
    if (as === "established") { credit -= 1; return { got: 0, say: `You had this down as established. ${x.why}` }; }
    const near = x.is !== "established";
    if (near) credit += 0.5;
    return { got: near ? 0.5 : 0, say: x.why };
  });
  add("facts", "Keeping facts apart from claims", 20, share(20, credit, Math.ceil(claims.length * 0.65)), claimLines);

  const points = (text: string, ps: Investigation["others"]) => ps.map((p): Line => ({ got: touches(text, p.any) ? 1 : 0, say: p.say, quote: quoteFor(text, p.any) }));
  const others = points(r.others, c.others);
  const gaps = points(r.gaps, c.gaps);
  const n = (ls: Line[]) => ls.filter((l) => l.got).length;
  add("doubt", "Other explanations, and what you still don't know", 15, Math.min(7, n(others) * 5) + Math.min(8, n(gaps) * 4), [...others, ...gaps]);

  const each = 20 / c.allegations.length;
  let reached = 0;
  const ends = c.allegations.flatMap((a): Line[] => {
    const f = r.findings.find((x) => x.allegation === a.id);
    const worth = f?.is ? a.worth[f.is] : 0;
    const core = a.core.filter((x) => has.passages.has(x));
    const cited = core.filter((x) => f?.cites.includes(x)).length;
    const reasoned = f && wordsOf(f.why).length >= 12 ? 1 : 0;
    const rest = Math.min(1, cited / Math.min(3, core.length || 1));
    reached += each * worth * (0.7 + 0.22 * rest + 0.08 * reasoned);
    return [
      { got: worth >= 0.99 ? 1 : worth > 0 ? 0.5 : 0, say: a.because },
      { got: rest >= 1 ? 1 : rest > 0 ? 0.5 : 0, say: rest >= 1 ? "You rested it on the passages that matter." : `You rested it on ${cited} of the passages that matter most. Three would have done.` },
    ];
  });
  add("conclusion", "Claiming no more than you can show", 20, Math.round(reached), ends);

  const links: Checked[] = [
    ...c.clashes.filter((p) => within(p, has.passages)).map((p) => mark(p, "clashes")),
    ...c.backs.filter((p) => within(p, has.passages)).map((p) => mark(p, "backs")),
    ...c.traps.flatMap((t) => { const l = r.links.find((x) => x.as === t.as && both(t, x.a, x.b)); return l ? [{ as: t.as, a: l.a, b: l.b, why: t.why, mark: "wrong" as const }] : []; }),
  ];
  function mark(p: Pair, as: LinkKind): Checked {
    const l = r!.links.find((x) => x.as === as && both(p, x.a, x.b));
    return { as, a: l?.a ?? p.a.find((x) => has.passages.has(x))!, b: l?.b ?? p.b.find((x) => has.passages.has(x))!, why: p.why, mark: l ? "found" : "missed" };
  }
  return { total: Math.min(100, criteria.reduce((t, x) => t + x.score, 0)), criteria, links };
}
export const probeXp = (strict: boolean, total: number) => Math.round((strict ? 320 : 280) * (0.4 + 0.6 * (total / 100)));
