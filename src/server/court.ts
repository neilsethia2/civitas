/**
 * Everything The Constitution Challenge can be asked to do. The marking scheme, the answers nobody has asked for yet
 * and the panels at the end stay here until the player has earned them.
 */
import { z } from "zod";
import { CASES, caseOf, lawOf } from "../content/constitution";
import type { Case, Doc, Jurisdiction, Learning, Outcome, Provision, Role, Side } from "../content/constitution/types";
import type { Source } from "../content/types";
import {
  allowance, assess, caseXp, isCounsel, readQuestion, replayCourt,
  type Assessment, type CourtAction, type CourtStart, type Exchange, type Memo, type Work,
} from "../engine/court";
import { wordsOf } from "../engine/ideas";
import { Refusal, type Keeper } from "./service";

const id = z.string().max(24);
const prose = (max: number) => z.string().max(max);
const side = z.enum(["petitioner", "respondent"]);
const cites = z.array(id).max(20);
const work = z.object({
  facts: z.array(z.object({ text: prose(600), cites })).max(12),
  findings: z.array(z.object({
    question: prose(300), text: prose(5000), holds: z.enum(["petitioner", "respondent", "split"]).nullable(),
    provisions: z.array(id).max(12), precedents: z.array(z.object({ id, why: prose(500) })).max(9), cites,
  })).max(5),
  replies: z.record(id, prose(1200)),
  outcome: z.enum(["allow", "part", "dismiss"]).nullable(),
  remedies: z.array(id).max(8),
  order: prose(3000),
  reflection: prose(4000),
});
const memo = z.object({ picks: z.array(z.object({ id, why: prose(500) })).max(24), advice: prose(3000) });
const action = z.discriminatedUnion("t", [
  z.object({ t: z.literal("ask"), id }),
  z.object({ t: z.literal("say"), where: z.union([z.literal("room"), side]), to: id.optional(), text: z.string().trim().min(3).max(400) }),
  z.object({ t: z.literal("answer"), text: z.string().trim().min(2).max(1200) }),
  z.object({ t: z.literal("flag"), a: id, b: id }),
  z.object({ t: z.literal("submit"), work }),
  z.object({ t: z.literal("memo"), memo }),
]);
export const courtRequest = z.union([
  z.object({ op: z.literal("list") }),
  z.object({ op: z.literal("open"), caseId: id, role: z.enum(["judge", "petitioner", "respondent", "researcher"]), strict: z.boolean().default(false) }),
  z.object({ op: z.literal("resume"), token: z.string().max(150_000) }),
  z.object({ op: z.literal("act"), token: z.string().max(150_000), action }),
  z.object({ op: z.literal("read"), caseId: id, question: prose(300), text: prose(5000).default(""), provisions: z.array(id).max(12).default([]), cites: cites.default([]) }),
]);
export type CourtRequest = z.input<typeof courtRequest>;

export interface CourtSave extends CourtStart { v: 1; actions: CourtAction[] }

/** What can be said about a case before anybody opens it. */
export interface Listing {
  id: string; jurisdiction: Jurisdiction; court: string; title: string; short: string; number: string; area: string;
  question: string; minutes: number; difficulty: Case["difficulty"]; intro: string[]; approved: boolean;
  names: Case["names"]; calls: Case["calls"];
}
export interface AuthorityView { id: string; name: string; cite: string; court: string; year: number; facts: string; held: string; source: Source }
/** The file on the desk. The same for everyone who opens the case. */
export interface CaseFile extends Listing {
  heard: string;
  parties: Case["parties"];
  chronology: Case["chronology"];
  documents: Doc[];
  arguments: Record<Side, { id: string; head: string; body: string }[]>;
  provisions: Provision[];
  precedents: AuthorityView[];
  form: Case["form"];
  examination: string;
  people: Case["people"];
  questions: { id: string; to: string; topic: string; ask: string }[];
  hearing: Record<Side, { id: string; ask: string }[]>;
  grilling: number;
  remedies: { id: string; text: string }[];
}
export interface Spoken { id: string; to: string; topic: string; said: string; answer: string }
export interface CourtResult extends Assessment {
  xp: number;
  outcome: Outcome | null;
  work: Work | null;
  memo: Memo | null;
  issues: { label: string; found: boolean }[];
  contradictions: { a: string; b: string; why: string; found: boolean }[];
  learning: Learning;
}
export interface CourtView {
  caseId: string;
  role: Role;
  strict: boolean;
  asked: Spoken[];
  left: number;
  heard: Record<Side, Spoken[]>;
  hearingLeft: number;
  exchanges: Exchange[];
  flags: { a: string; b: string; why: string | null }[];
  say: { tone: "fine" | "miss"; text: string } | null;
  result: CourtResult | null;
}
export type CourtReply = { token: string; file?: CaseFile; view: CourtView };
export interface Reading { label: string | null }

const listing = (c: Case): Listing => ({
  id: c.id, jurisdiction: c.jurisdiction, court: c.court, title: c.title, short: c.short, number: c.number, area: c.area,
  question: c.question, minutes: c.minutes, difficulty: c.difficulty, intro: c.intro, approved: c.review.status === "approved",
  names: c.names, calls: c.calls,
});

export function fileOf(c: Case): CaseFile {
  const law = lawOf(c);
  const bare = (s: Side) => c.arguments[s].map(({ id: a, head, body }) => ({ id: a, head, body }));
  const asks = (s: Side) => c.hearing[s].map(({ id: h, ask }) => ({ id: h, ask }));
  return {
    ...listing(c), heard: c.heard, parties: c.parties, chronology: c.chronology, documents: c.documents,
    arguments: { petitioner: bare("petitioner"), respondent: bare("respondent") },
    provisions: law.provisions,
    precedents: law.precedents.map(({ id: p, name, cite, court, year, facts, held, source }) => ({ id: p, name, cite, court, year, facts, held, source })),
    form: c.form, examination: c.examination, people: c.people,
    questions: c.questions.map(({ id: q, to, topic, ask }) => ({ id: q, to, topic, ask })),
    hearing: { petitioner: asks("petitioner"), respondent: asks("respondent") },
    grilling: c.grilling.petitioner.length,
    remedies: c.remedies.map(({ id: r, text }) => ({ id: r, text })),
  };
}

export function courtView(save: CourtSave): CourtView {
  return viewFrom(save, replayCourt(find(save.caseId), save, save.actions));
}

function viewFrom(save: CourtSave, s: ReturnType<typeof replayCourt>): CourtView {
  const c = find(save.caseId);
  const allow = allowance(c, save);
  const over = s.work || s.memo;
  const spoken = (k: Side): Spoken[] => s.heard[k].map((h) => {
    const q = c.hearing[k].find((x) => x.id === h.id)!;
    return { id: h.id, to: k, topic: "", said: h.said, answer: q.answer };
  });
  let result: CourtResult | null = null;
  if (over) {
    const marked = assess(c, lawOf(c), save, s);
    const met = new Set((s.work?.findings ?? []).map((f) => readQuestion(c, f.question, f)?.id));
    result = {
      ...marked, xp: caseXp(save.role, save.strict, marked.total), work: s.work, memo: s.memo,
      outcome: isCounsel(save.role) ? (save.role === "petitioner" ? "allow" : "dismiss") : s.work?.outcome ?? null,
      issues: c.issues.map((i) => ({ label: i.label, found: met.has(i.id) })),
      contradictions: c.contradictions.map((x) => ({ ...x, found: s.flags.some((f) => (f.a === x.a && f.b === x.b) || (f.a === x.b && f.b === x.a)) })),
      learning: c.learning,
    };
  }
  return {
    caseId: c.id, role: save.role, strict: save.strict,
    asked: s.asked.map((a) => { const q = c.questions.find((x) => x.id === a.id)!; return { id: a.id, to: q.to, topic: q.topic, said: a.said, answer: q.answer }; }),
    left: allow.room - s.asked.length,
    heard: { petitioner: spoken("petitioner"), respondent: spoken("respondent") },
    hearingLeft: allow.hearing - s.heard.petitioner.length - s.heard.respondent.length,
    exchanges: s.exchanges, flags: s.flags, say: s.say, result,
  };
}

function find(caseId: string): Case {
  const c = caseOf(caseId);
  if (!c) throw new Refusal("That case isn't in the library.");
  return c;
}

export interface CourtEnv { keeper: Keeper<CourtSave>; requireApproval: boolean }
const MAX_ACTIONS = 120;

export function handleCourt(raw: unknown, env: CourtEnv): { cases: Listing[] } | CourtReply | Reading {
  const parsed = courtRequest.safeParse(raw);
  if (!parsed.success) {
    const long = parsed.error.issues.some((i) => JSON.stringify(i).includes("too_big"));
    throw new Refusal(long ? "One of those passages is too long. Trim it and try again." : "That request didn't make sense to the server.");
  }
  const req = parsed.data;
  const open = (c: Case) => c.review.status === "approved" || (!env.requireApproval && c.review.status === "source-checked");

  if (req.op === "list") return { cases: CASES.filter(open).map(listing) };
  if (req.op === "read") {
    const c = find(req.caseId);
    return { label: readQuestion(c, req.question, req)?.label ?? null };
  }
  if (req.op === "open") {
    const c = find(req.caseId);
    if (!open(c)) throw new Refusal("That case hasn't been approved yet.");
    const save: CourtSave = { v: 1, caseId: c.id, role: req.role, strict: req.strict, actions: [] };
    return { token: env.keeper.seal(save), file: fileOf(c), view: courtView(save) };
  }
  const save = env.keeper.open(req.token);
  if (!save) throw new Refusal("This saved case can't be read any more. Start it again. Anything you've written is still on your desk.");
  const c = find(save.caseId);
  if (req.op === "resume") return { token: req.token, file: fileOf(c), view: courtView(save) };

  if (save.actions.length >= MAX_ACTIONS) throw new Refusal("This case has gone on long enough. Start it again.");
  const act = req.action as CourtAction;
  if (act.t === "submit") {
    const w = act.work;
    if (w.findings.every((f) => wordsOf(f.text).length < 10)) throw new Refusal("There's nothing here to mark yet. Answer at least one question in a few sentences.");
    if (save.role === "judge" && !w.outcome) throw new Refusal("You haven't said who wins.");
  }
  if (act.t === "memo" && act.memo.picks.length === 0) throw new Refusal("The memo is empty. Pick at least one authority.");
  const next: CourtSave = { ...save, actions: [...save.actions, act] };
  const state = replayCourt(c, next, next.actions);
  const kept = state.idle ? save : next;
  return { token: state.idle ? req.token : env.keeper.seal(kept), view: viewFrom(kept, state) };
}
