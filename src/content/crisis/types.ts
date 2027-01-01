/** What a crisis is made of. Everything about a seat below its public face stays on the server unless the player is sitting in it. */
import type { Ideas } from "../constitution/types";
import type { Review } from "../types";

/** Conditions are short strings the engine reads: "tension<50 & trust.kor>60 & fill=five,seven & !out.loan". */
export type Cond = string;
/** What something does: "all+4 mer-3 tension+5 doc:d7 out:loan lied lever.kor+3". */
export type Does = string;

export interface Option { id: string; label: string; /** As somebody would say it: "five years". */ spoken: string; words: Ideas; /** A paper you need before anyone would think of it. */ needs?: string }
export interface Clause { id: string; title: string; /** As somebody would say it: "the filling". */ short: string; ask: string; words: Ideas; options: Option[]; /** Only on the table if the crisis went this way. */ only?: Branch }
export type Branch = "mission" | "clash";
export interface Objective { id: string; text: string; rank: "must" | "want" | "give"; clause: string; ok: string[] }
export interface Seat {
  id: string; name: string; capital: string; line: string; about: string[];
  envoy: { name: string; post: string; manner: string };
  /* Everything below is this government's own business. */
  brief: { open: string[]; interests: string[]; weak: string[]; home: string; secret: string; /** What the others read if it's caught out. */ caught: string };
  objectives: Objective[];
  /** What each clause is worth to them: left out first, then each option in order. */
  worth: Record<string, number[]>;
  /** Worth that depends on two things at once. */
  also: { if: Cond; n: number }[];
  floor: number;
  never: { clause: string; options: string[]; unless?: Cond }[];
  talk: { hello: string; want: string; like: string[]; could: string[]; dislike: string[]; never: string[]; threat: string; paper: string; lost: string; deny: string; signs: string; near: string; no: string };
  /** On each clause, what they say to anybody and what they'd say to someone they trusted. */
  on: Record<string, { say: string; quiet: string }>;
}
export interface Secret { id: string; holder: string; truth: string; words: Ideas; proof: string[]; admit: string; lever: number }
export type DocLook = "cable" | "table" | "minutes" | "picture" | "press" | "intel" | "letter" | "paper";
export interface CrisisDoc {
  id: string; name: string; from: string; date: string; look: DocLook; body: string[];
  table?: { head: string[]; rows: string[][] };
  held: "all" | string[];
  /** When it turns up: a round, a branch, or only if it's asked for. */
  when: number | Branch | "late" | "ask";
  record: "reliable" | "mixed" | "unknown";
  bears: string[];
  /** Governments it would move if they were shown it. */
  weighs: string[];
  /** Later evidence that settles it. */
  settled?: { by: string[]; as: "confirmed" | "contradicted" };
  /** Kept back until the end. */
  truth: string;
}
export interface Pair { id: string; a: string; b: string; why: string }
export interface Inquiry { id: string; to: string; what: string; doc: string; after?: string; not?: string[] }
export interface News { at: number | Branch | "late" | "summit"; if?: Cond; not?: string[]; from: string; text: string; does?: Does }
export interface Approach { id: string; from: string; at: number | Branch | "late" | "summit"; if?: Cond; to?: string[]; text: string; choices: { id: string; label: string; reply: string; does: Does; /** Only offered to somebody who could say it. */ if?: Cond }[] }
export interface Public { id: string; label: string; text: string; does: Does; only?: string[] }
export interface Meter { id: string; name: string; unit: string; digits: number; good: 1 | -1; /** With no agreement: now, then each of five years. */ base: number[]; /** By the fifth year, and extra in the bad year. */ moves: Record<string, [number, number]>; /** How much of a change counts as the problem being dealt with. */ scale: number }
export interface Shape { seat: string; d: string; at: [number, number] }
export interface Mark { text: string; at: [number, number]; kind: "city" | "site" | "ship" | "sea"; if?: Cond }
export interface Crisis {
  id: string; title: string; kind: string; place: string; line: string; minutes: number; difficulty: "Steady" | "Demanding" | "Hard";
  situation: string[];
  map: { shapes: Shape[]; lines: { d: string; kind: "river" | "pipe" | "lane" | "border"; if?: Cond }[]; marks: Mark[] };
  history: { when: string; text: string }[];
  inForce: { name: string; says: string }[];
  bodies: { name: string; about: string }[];
  known: string[]; unverified: string[]; unknown: string[];
  /** The name of each round: four, then up to two more, then the summit. */
  days: [string, string, string, string, string, string, string];
  seats: Seat[];
  clauses: Clause[];
  secrets: Secret[];
  docs: CrisisDoc[];
  pairs: Pair[];
  inquiries: Inquiry[];
  first: Approach[];
  news: News[];
  approaches: Approach[];
  publics: Public[];
  branch: Record<Branch, { title: string; body: string[] }>;
  /** Without these, it isn't an agreement. */
  needs: string[];
  meters: Meter[];
  badYear: string;
  after: { year: number; if: Cond; text: string; good: boolean | null }[];
  epilogue: string;
  review: Review;
}
