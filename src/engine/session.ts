/**
 * A session is a starting point plus a list of actions. State is never stored, only worked out:
 * replaying the same actions always gives the same score. Saves, refreshes and score checks all rest on that.
 */
import type { Question } from "../content/types";
import { matchName, mentionsAny, nameDistance, normalise } from "./match";

export const SCORE = { full: 100, hint: 20, miss: 10, least: 10 } as const;
/** How many times a half-right answer is let off before it costs an attempt. */
const FREE_NUDGES = 3;

export interface Rules {
  attempts: number;
  hints: boolean;
}

export type Action =
  | { t: "guess"; text: string }
  | { t: "hint" }
  | { t: "giveUp" }
  | { t: "next" };

export interface Start {
  ids: string[];
  rules: Rules;
}

export type Tone = "right" | "wrong" | "nudge";
export interface Feedback {
  tone: Tone;
  say: string;
}

export interface QuestionState {
  id: string;
  status: "open" | "solved" | "missed";
  misses: number;
  nudges: number;
  hints: number;
  /** Everything typed, in order, and what was said back. */
  log: { text: string; tone: Tone; say: string }[];
  /** How the player spelt it, when it was right. */
  answeredAs: string | null;
}

export interface State {
  index: number;
  done: boolean;
  questions: QuestionState[];
  feedback: Feedback | null;
}

export interface Verdict extends Feedback {
  free?: boolean;
}

const RIGHT = ["That's it.", "Yes.", "Correct."];
const WRONG = ["No, that's not it.", "Not that one.", "No.", "Wrong, I'm afraid."];

const isWholeName = (guess: string, names: readonly string[]): boolean =>
  names.some((n) => nameDistance(guess, n) !== null);

/** Judge one answer. Pure: same question, same text, same verdict. */
export function judge(q: Question, text: string, others: readonly string[] = []): Verdict {
  const isName = Boolean(q.accept);
  const replyFits = (when: string[]) => (isName ? isWholeName(text, when) : mentionsAny(text, when));

  const trap = q.replies.find((r) => r.first && replyFits(r.when));
  if (trap) return { tone: "wrong", say: trap.say };

  if (q.accept) {
    // An exact match with a reply beats a loose match with the answer: "Supreme Court" is not a slip for "SC of India".
    const named = q.replies.find((r) => r.when.some((w) => nameDistance(text, w) === 0));
    const verdict = matchName(text, q.accept, [...others, ...q.replies.flatMap((r) => r.when)]);
    if (verdict === "exact") return { tone: "right", say: "" };
    if (named) return named.free ? { tone: "nudge", say: named.say, free: true } : { tone: "wrong", say: named.say };
    if (verdict === "close") return { tone: "right", say: "Near enough on the spelling. Yes." };
  } else if (q.terms) {
    const missing = q.terms.filter((t) => !mentionsAny(text, t.any));
    if (!missing.length) return { tone: "right", say: "" };
    const reply = q.replies.find((r) => replyFits(r.when));
    if (reply) return reply.free ? { tone: "nudge", say: reply.say, free: true } : { tone: "wrong", say: reply.say };
    if (missing.length < q.terms.length) return { tone: "nudge", say: missing[0]!.ask, free: true };
    return { tone: "wrong", say: "" };
  }

  const reply = q.replies.find((r) => replyFits(r.when));
  if (reply) return reply.free ? { tone: "nudge", say: reply.say, free: true } : { tone: "wrong", say: reply.say };
  return { tone: "wrong", say: "" };
}

export function pointsFor(s: Pick<QuestionState, "hints" | "misses">): number {
  return Math.max(SCORE.least, SCORE.full - s.hints * SCORE.hint - s.misses * SCORE.miss);
}

export const scoreOf = (s: QuestionState): number => (s.status === "solved" ? pointsFor(s) : 0);

export type Mark = "clean" | "helped" | "missed";
export const markOf = (s: QuestionState): Mark =>
  s.status !== "solved" ? "missed" : s.hints > 0 ? "helped" : "clean";

const fresh = (id: string): QuestionState => ({
  id, status: "open", misses: 0, nudges: 0, hints: 0, log: [], answeredAs: null,
});

export function replay(
  start: Start,
  actions: readonly Action[],
  find: (id: string) => Question,
  others: readonly string[] = [],
): State {
  const state: State = { index: 0, done: false, questions: start.ids.map(fresh), feedback: null };
  for (const action of actions) step(state, start, action, find, others);
  return state;
}

function step(state: State, start: Start, action: Action, find: (id: string) => Question, others: readonly string[]): void {
  if (state.done) return;
  const s = state.questions[state.index]!;

  if (action.t === "next") {
    if (s.status === "open") return;
    state.feedback = null;
    if (state.index + 1 >= state.questions.length) state.done = true;
    else state.index += 1;
    return;
  }
  if (s.status !== "open") return;

  if (action.t === "hint") {
    if (start.rules.hints && s.hints < 3) {
      s.hints += 1;
      state.feedback = null;
    }
    return;
  }
  if (action.t === "giveUp") {
    s.status = "missed";
    state.feedback = null;
    return;
  }

  const text = action.text.trim();
  if (!normalise(text)) return;

  const before = s.log.find((l) => normalise(l.text) === normalise(text));
  if (before) {
    state.feedback = { tone: "nudge", say: before.tone === "nudge" ? before.say : "You've tried that one." };
    return;
  }

  const verdict = judge(find(s.id), text, others);
  if (verdict.tone === "right") {
    s.status = "solved";
    s.answeredAs = text;
    const say = verdict.say || (s.log.length === 0 && s.hints === 0 ? "Straight off. Yes." : RIGHT[s.log.length % RIGHT.length]!);
    s.log.push({ text, tone: "right", say });
    state.feedback = { tone: "right", say };
    return;
  }

  if (verdict.free && s.nudges < FREE_NUDGES) {
    s.nudges += 1;
    s.log.push({ text, tone: "nudge", say: verdict.say });
    state.feedback = { tone: "nudge", say: verdict.say };
    return;
  }

  const say = verdict.say || WRONG[s.misses % WRONG.length]!;
  s.misses += 1;
  s.log.push({ text, tone: "wrong", say });
  if (s.misses >= start.rules.attempts) s.status = "missed";
  state.feedback = { tone: "wrong", say };
}
