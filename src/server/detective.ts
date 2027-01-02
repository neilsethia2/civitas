/** Everything Political Detective can be asked to do. What's true, and what the links should have been, stays here until the report is filed. */
import { z } from "zod";
import { INVESTIGATIONS, investigationOf } from "../content/detective";
import type { Chair, Contact, Investigation, Level, Paper, Status } from "../content/detective/types";
import { assessProbe, daysFor, holding, LEVELS, probeXp, replayProbe, type ProbeAction, type ProbeMarks, type ProbeStart, type Report } from "../engine/detective";
import { Refusal, type Keeper } from "./service";

const id = z.string().max(24);
const link = z.enum(["backs", "clashes", "same", "before"]);
const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const report = z.object({
  tags: z.record(id, z.object({ firsthand: z.boolean().nullable(), official: z.boolean().nullable() })),
  sorted: z.record(id, z.enum(["established", "claimed", "wrong"])),
  links: z.array(z.object({ a: id, b: id, as: link })).max(80),
  line: z.array(z.object({ at: id, on: day })).max(60),
  findings: z.array(z.object({ allegation: id, is: z.enum(["supported", "partly", "insufficient", "contradicted"]).nullable(), why: z.string().max(3000), cites: z.array(id).max(20) })).max(5),
  others: z.string().max(3000),
  gaps: z.string().max(3000),
});
const action = z.discriminatedUnion("t", [
  z.object({ t: z.literal("ask"), to: id, text: z.string().trim().min(3).max(400) }),
  z.object({ t: z.literal("lead"), id }),
  z.object({ t: z.literal("nudge") }),
  z.object({ t: z.literal("face"), to: id, with: id }),
  z.object({ t: z.literal("reply"), id }),
  z.object({ t: z.literal("wait") }),
  z.object({ t: z.literal("file"), report }),
]);
export const probeRequest = z.union([
  z.object({ op: z.literal("list") }),
  z.object({ op: z.literal("open"), caseId: id, chair: z.enum(["reporter", "auditor"]), level: z.enum(["quiet", "usual", "bad"]).default("usual") }),
  z.object({ op: z.literal("resume"), token: z.string().max(200_000) }),
  z.object({ op: z.literal("act"), token: z.string().max(200_000), action }),
]);
export type ProbeRequest = z.input<typeof probeRequest>;
export interface ProbeSave extends ProbeStart { v: 1; actions: ProbeAction[] }

export interface ProbeListing { id: string; title: string; place: string; line: string; theme: string; minutes: number; difficulty: Investigation["difficulty"]; papers: number; days: number; intro: string[]; approved: boolean }
/** A paper as the player gets it: who it's from and how it was come by, and nothing about how far to trust it. */
export type PaperView = Omit<Paper, "firsthand" | "official">;
export interface Answer { id: string; to: string; said: string; text: string; shut: boolean; paper: string | null; /** What you put in front of them, if you did. */ faced?: string }
export interface ProbeResult extends ProbeMarks {
  xp: number;
  report: Report;
  allegations: { id: string; because: string; best: string }[];
  truth: Record<string, { is: Status; why: string }>;
  sources: Record<string, { firsthand: boolean; official: boolean }>;
  herrings: { paper: string; why: string }[];
  walk: Investigation["walk"];
  after: string;
}
export interface ProbeView {
  caseId: string; title: string; place: string; intro: string[]; span: [string, string];
  chair: Chair; level: Level;
  people: Investigation["people"];
  allegations: { id: string; text: string; by: string }[];
  papers: PaperView[];
  contacts: Contact[];
  /** What each contact could be asked about. Empty if the player wanted no help. */
  prompts: { id: string; to: string; what: string }[];
  answers: Answer[];
  days: number; daysLeft: number;
  /** How far word has got round, and who's stopped answering because of it. */
  heat: number; closed: string[];
  /** Whatever has just turned up, and what came of the last one. */
  turn: { id: string; who: string; title: string; body: string; replies: { id: string; label: string; days: number }[] } | null;
  happened: { title: string; label: string; after: string }[];
  nudges: string[]; nudgesLeft: number;
  say: { tone: "fine" | "miss"; text: string } | null;
  approved: boolean;
  result: ProbeResult | null;
}
export type ProbeReply = { token: string; view: ProbeView };

const approved = (c: Investigation) => c.review.status === "approved";
const listing = (c: Investigation): ProbeListing => ({ id: c.id, title: c.title, place: c.place, line: c.line, theme: c.theme, minutes: c.minutes, difficulty: c.difficulty, papers: c.papers.length, days: c.days, intro: c.intro, approved: approved(c) });

export function probeView(save: ProbeSave, s = replayProbe(find(save.caseId), save, save.actions)): ProbeView {
  const c = find(save.caseId);
  const has = holding(c, s);
  const done = new Set(s.asked.map((a) => a.id));
  // A new paper goes on the end, in the order it arrived.
  const order = (p: Paper) => { const i = s.asked.findIndex((a) => !a.shut && c.leads.find((l) => l.id === a.id)?.paper === p.id); return i < 0 ? -1 : i; };
  return {
    caseId: c.id, title: c.title, place: c.place, intro: c.intro, span: c.span, chair: save.chair, level: save.level, people: c.people,
    allegations: c.allegations.map(({ id: a, text, by }) => ({ id: a, text, by })),
    papers: [...has.papers].sort((a, b) => order(a) - order(b)).map(({ firsthand: _f, official: _o, ...p }) => p),
    contacts: c.contacts,
    prompts: !LEVELS[save.level].help ? [] : c.leads.filter((l) => !done.has(l.id)).map(({ id: l, to, what }) => ({ id: l, to, what })),
    answers: s.asked.map((a) => { const k = a.faced ? c.pressure.cracks.find((x) => x.id === a.id) : null; if (k) return { id: k.id, to: k.to, said: "", text: k.says, shut: false, paper: null, faced: a.faced }; const l = c.leads.find((x) => x.id === a.id)!; return { id: l.id, to: l.to, said: a.said, text: a.shut ? l.otherwise! : l.answer, shut: a.shut, paper: a.shut ? null : l.paper ?? null }; }),
    days: daysFor(c, save), daysLeft: s.daysLeft, heat: LEVELS[save.level].heat ? s.heat : 0, closed: s.closed,
    turn: turnOf(c, s.turn, s.daysLeft), happened: s.turns.map((t) => { const x = c.pressure.turns.find((y) => y.id === t.id)!; const r = x.replies.find((y) => y.id === t.reply)!; return { title: x.title, label: r.label, after: r.after }; }),
    nudges: c.nudges.slice(0, s.nudged), nudgesLeft: !LEVELS[save.level].help ? 0 : c.nudges.length - s.nudged,
    say: s.say, approved: approved(c), result: s.report ? resultOf(c, save, s) : null,
  };
}
/** What the player is told: what each answer costs in days, and nothing about what it does. */
function turnOf(c: Investigation, at: string | null, left: number): ProbeView["turn"] {
  const t = c.pressure.turns.find((x) => x.id === at);
  return t ? { id: t.id, who: t.who, title: t.title, body: t.body, replies: t.replies.filter((r) => (r.days ?? 0) <= left).map((r) => ({ id: r.id, label: r.label, days: r.days ?? 0 })) } : null;
}
function resultOf(c: Investigation, save: ProbeSave, s: ReturnType<typeof replayProbe>): ProbeResult {
  const marks = assessProbe(c, s);
  const has = holding(c, s);
  return {
    ...marks, xp: probeXp(save.level, marks.total), report: s.report!,
    allegations: c.allegations.map((a) => ({ id: a.id, because: a.because, best: Object.entries(a.worth).sort((x, y) => y[1] - x[1])[0]![0] })),
    truth: Object.fromEntries(c.claims.filter((x) => has.passages.has(x.at)).map(({ at, is, why }) => [at, { is, why }])),
    sources: Object.fromEntries(has.papers.map((p) => [p.id, { firsthand: p.firsthand, official: p.official }])),
    herrings: c.herrings, walk: c.walk, after: c.after,
  };
}
function find(caseId: string): Investigation {
  const c = investigationOf(caseId);
  if (!c) throw new Refusal("There's no file under that name.");
  return c;
}

export interface ProbeEnv { keeper: Keeper<ProbeSave>; requireApproval: boolean }
export function handleProbe(raw: unknown, env: ProbeEnv): { cases: ProbeListing[] } | ProbeReply {
  const parsed = probeRequest.safeParse(raw);
  if (!parsed.success) {
    const long = parsed.error.issues.some((i) => JSON.stringify(i).includes("too_big"));
    throw new Refusal(long ? "Part of that is too long. Trim it and try again." : "That request didn't make sense to the server.");
  }
  const req = parsed.data;
  const open = (c: Investigation) => approved(c) || (!env.requireApproval && c.review.status === "source-checked");
  if (req.op === "list") return { cases: INVESTIGATIONS.filter(open).map(listing) };
  if (req.op === "open") {
    const c = find(req.caseId);
    if (!open(c)) throw new Refusal("That file hasn't been approved yet.");
    const save: ProbeSave = { v: 1, caseId: c.id, chair: req.chair, level: req.level, actions: [] };
    return { token: env.keeper.seal(save), view: probeView(save) };
  }
  const save = env.keeper.open(req.token);
  if (!save?.level) throw new Refusal("This saved file can't be read any more. Open it again. Your board and your notes are still here.");
  if (req.op === "resume") return { token: req.token, view: probeView(save) };
  if (save.actions.length >= 80) throw new Refusal("This file has been open long enough. Start it again.");
  const act = req.action as ProbeAction;
  if (act.t === "file" && act.report.findings.every((f) => !f.is)) throw new Refusal("You haven't reached a conclusion on anything yet.");
  const next: ProbeSave = { ...save, actions: [...save.actions, act] };
  const state = replayProbe(find(save.caseId), next, next.actions);
  return { token: state.idle ? req.token : env.keeper.seal(next), view: probeView(next, state) };
}
