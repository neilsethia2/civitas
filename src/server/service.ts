/**
 * Everything Who Said It? can be asked to do. This is the only code that sees the answers
 * and the player's moves together, and it decides what the player is allowed to be told.
 */
import { THINGS } from "../content/who-said-it/things";
import { z } from "zod";
import { KNOWN_NAMES } from "../content/figures";
import { CATEGORIES, FORMATS, type Question, type Source } from "../content/types";
import { QUESTIONS } from "../content/who-said-it/questions";
import { DAILY_SETS, LAUNCH_DATE } from "../content/who-said-it/sets";
import { addDays, dayNumber, isDate } from "../engine/progress";
import {
  markOf, pointsFor, replay, scoreOf,
  type Action, type Feedback, type Mark, type Rules, type State,
} from "../engine/session";

const byId = new Map(QUESTIONS.map((q) => [q.id, q]));
const find = (id: string): Question => {
  const q = byId.get(id);
  if (!q) throw new Refusal("This game was saved with questions that have since been withdrawn. Start a new one.");
  return q;
};

/** Something the player can be told in plain words. */
export class Refusal extends Error {}

export const DAILY_RULES: Rules = { attempts: 4, hints: true };
const MAX_ACTIONS = 400;

const date = z.string().refine(isDate, "Not a date");
const action = z.discriminatedUnion("t", [
  z.object({ t: z.literal("guess"), text: z.string().trim().min(1).max(120) }),
  z.object({ t: z.literal("hint") }),
  z.object({ t: z.literal("giveUp") }),
  z.object({ t: z.literal("next") }),
]);

const optionsSchema = z.object({
  categories: z.array(z.enum(Object.keys(CATEGORIES) as [keyof typeof CATEGORIES])).default([]),
  formats: z.array(z.enum(Object.keys(FORMATS) as [keyof typeof FORMATS])).default([]),
  region: z.enum(["all", "india", "world"]).default("all"),
  level: z.enum(["all", "easy", "medium", "hard"]).default("all"),
  length: z.union([z.literal(5), z.literal(10), z.literal(20)]).default(5),
  attempts: z.union([z.literal(1), z.literal(2), z.literal(4)]).default(4),
  hints: z.boolean().default(true),
});
export type PracticeOptions = z.infer<typeof optionsSchema>;

export const requestSchema = z.union([
  z.object({ op: z.literal("today"), today: date }),
  z.object({ op: z.literal("start"), kind: z.literal("daily"), date, today: date }),
  z.object({ op: z.literal("start"), kind: z.literal("practice"), today: date, options: optionsSchema, seen: z.array(z.string().max(20)).max(500).default([]) }),
  z.object({ op: z.literal("act"), token: z.string().max(40_000), action }),
]);
export type Request = z.input<typeof requestSchema>;

export interface Save {
  v: 1;
  kind: "daily" | "practice";
  date: string;
  ids: string[];
  rules: Rules;
  actions: Action[];
}

/** What is revealed once a question is over. */
export interface Reveal {
  id: string;
  quote: string;
  opens: boolean;
  ends: boolean;
  claimed: string | null;
  prompt: string;
  answer: string;
  format: keyof typeof FORMATS;
  category: keyof typeof CATEGORIES;
  region: "india" | "world";
  date: string;
  place: string | null;
  at: [number, number] | null;
  occasion: string;
  context: string;
  note: string | null;
  sources: Source[];
  approved: boolean;
  mark: Mark;
  score: number;
  /** What's under the cloth. Missing from answers saved before there was one. */
  thing?: string;
  thingName?: string;
}

export interface QuestionView {
  format: keyof typeof FORMATS;
  category: keyof typeof CATEGORIES;
  quote: string;
  opens: boolean;
  ends: boolean;
  claimed: string | null;
  prompt: string;
  status: "open" | "solved" | "missed";
  points: number;
  attemptsLeft: number;
  hintsAllowed: boolean;
  hints: string[];
  log: { text: string; tone: string; say: string }[];
  reveal: Reveal | null;
}

export interface View {
  kind: "daily" | "practice";
  date: string;
  number: number;
  rerun: boolean;
  index: number;
  total: number;
  done: boolean;
  marks: (Mark | null)[];
  score: number;
  max: number;
  feedback: Feedback | null;
  question: QuestionView;
  reveals: Reveal[];
}

export interface Today {
  number: number;
  rerun: boolean;
  quote: string;
  opens: boolean;
  ends: boolean;
  format: keyof typeof FORMATS;
  poolSize: number;
  approved: number;
  /** One row per question, without ids, so practice can count what a choice leaves. */
  catalogue: { category: string; format: string; region: string; difficulty: number }[];
}

export const dailyNumber = (d: string): number => dayNumber(d) - dayNumber(LAUNCH_DATE) + 1;
const setFor = (d: string): string[] => {
  const n = dailyNumber(d);
  if (n < 1) throw new Refusal("There was no daily before 1 January 2027.");
  return DAILY_SETS[(n - 1) % DAILY_SETS.length]!;
};
const isRerun = (d: string): boolean => dailyNumber(d) > DAILY_SETS.length;

const levelOf = (d: number): "easy" | "medium" | "hard" => (d <= 1 ? "easy" : d <= 2 ? "medium" : "hard");

export function playable(requireApproval: boolean): Question[] {
  return QUESTIONS.filter((q) => q.review.status === "approved" || (!requireApproval && q.review.status === "source-checked"));
}

function reveal(q: Question, state: State, i: number): Reveal {
  const s = state.questions[i]!;
  return {
    id: q.id, quote: q.quote, opens: q.opens === "mid", ends: q.ends === "mid", claimed: q.claimed ?? null,
    prompt: q.prompt, answer: q.answer, format: q.format, category: q.category, region: q.region,
    date: q.date, place: q.place, at: q.at, occasion: q.occasion, context: q.context, note: q.note ?? null,
    sources: q.sources, approved: q.review.status === "approved", mark: markOf(s), score: scoreOf(s),
    thing: THINGS[q.id]?.[0], thingName: THINGS[q.id]?.[1],
  };
}

export function viewOf(save: Save): View {
  const state = replay(save, save.actions, find, KNOWN_NAMES);
  const s = state.questions[state.index]!;
  const q = find(s.id);
  const over = (i: number) => state.questions[i]!.status !== "open";
  return {
    kind: save.kind,
    date: save.date,
    number: dailyNumber(save.date),
    rerun: save.kind === "daily" && isRerun(save.date),
    index: state.index,
    total: save.ids.length,
    done: state.done,
    marks: state.questions.map((x, i) => (over(i) ? markOf(x) : null)),
    score: state.questions.reduce((n, x) => n + scoreOf(x), 0),
    max: save.ids.length * 100,
    feedback: state.feedback,
    question: {
      format: q.format, category: q.category, quote: q.quote, opens: q.opens === "mid", ends: q.ends === "mid",
      claimed: q.claimed ?? null, prompt: q.prompt, status: s.status, points: pointsFor(s),
      attemptsLeft: save.rules.attempts - s.misses, hintsAllowed: save.rules.hints,
      hints: q.hints.slice(0, s.hints), log: s.log,
      reveal: s.status === "open" ? null : reveal(q, state, state.index),
    },
    reveals: state.done ? save.ids.map((id, i) => reveal(find(id), state, i)) : [],
  };
}

export interface Keeper<T = Save> {
  seal(save: T): string;
  open(token: string): T | null;
}

export interface Env {
  keeper: Keeper;
  /** UTC date on the server. Players can be a day either side of it. */
  serverDate: string;
  random: () => number;
  requireApproval: boolean;
}

const near = (today: string, serverDate: string) => Math.abs(dayNumber(today) - dayNumber(serverDate)) <= 1;

export type Reply = Today | { token: string; view: View };

export function handle(raw: unknown, env: Env): Reply {
  const parsed = requestSchema.safeParse(raw);
  if (!parsed.success) throw new Refusal("That request didn't make sense to the server.");
  const req = parsed.data;
  const pool = playable(env.requireApproval);
  const inPool = new Set(pool.map((q) => q.id));
  const send = (save: Save) => ({ token: env.keeper.seal(save), view: viewOf(save) });

  if (req.op === "act") {
    const save = env.keeper.open(req.token);
    if (!save) throw new Refusal("This saved game can't be read any more. Start a new one.");
    if (save.actions.length >= MAX_ACTIONS) throw new Refusal("This game has gone on long enough. Start a new one.");
    return send({ ...save, actions: [...save.actions, req.action] });
  }

  if (!near(req.today, env.serverDate)) throw new Refusal("Your device's date looks wrong. Check it and try again.");

  if (req.op === "today") {
    const set = setFor(req.today);
    if (!set.every((id) => inPool.has(id))) throw new Refusal("There's no approved set for today. Practice is still open.");
    const q = find(set[0]!);
    return {
      number: dailyNumber(req.today), rerun: isRerun(req.today), quote: q.quote, opens: q.opens === "mid", ends: q.ends === "mid",
      format: q.format, poolSize: pool.length, approved: pool.filter((x) => x.review.status === "approved").length,
      catalogue: pool.filter((x) => !set.includes(x.id)).map(({ category, format, region, difficulty }) => ({ category, format, region, difficulty })),
    };
  }

  if (req.kind === "daily") {
    if (dayNumber(req.date) > dayNumber(req.today)) throw new Refusal("That day hasn't happened yet.");
    const ids = setFor(req.date);
    if (!ids.every((id) => inPool.has(id))) throw new Refusal("There's no approved set for that day.");
    return send({ v: 1, kind: "daily", date: req.date, ids, rules: DAILY_RULES, actions: [] });
  }

  const o = req.options;
  const today = setFor(req.today);
  const fits = pool.filter((q) =>
    !today.includes(q.id) &&
    (!o.categories.length || o.categories.includes(q.category)) &&
    (!o.formats.length || o.formats.includes(q.format)) &&
    (o.region === "all" || q.region === o.region) &&
    (o.level === "all" || levelOf(q.difficulty) === o.level));
  if (!fits.length) throw new Refusal("Nothing fits all of those choices. Loosen one of them.");
  // Questions you haven't met come first. Within each half the order is random.
  const seen = new Set(req.seen);
  const ids = fits
    .map((q) => ({ id: q.id, key: (seen.has(q.id) ? 1 : 0) + env.random() }))
    .sort((a, b) => a.key - b.key)
    .slice(0, o.length)
    .map((x) => x.id);
  return send({ v: 1, kind: "practice", date: req.today, ids, rules: { attempts: o.attempts, hints: o.hints }, actions: [] });
}

export { addDays, LAUNCH_DATE };
