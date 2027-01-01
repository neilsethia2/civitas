/** What a country in the simulator is made of. Everything a player reads is written here. Nothing here is a real person's words. */
import type { Review, Source } from "../types";

export type Ind = "growth" | "prices" | "jobs" | "deficit" | "debt" | "reserves" | "rupee" | "rate" | "yield" | "approval" | "allies" | "party" | "services" | "poverty" | "lenders";
/** Things an effect can push that nobody sees as a number of their own. */
export type Under = "push" | "pot" | "flow";
export type Target = Ind | Under | `rel:${string}:${Side}` | `bloc:${string}`;
export type Side = "trade" | "trust" | "security";
export type Sure = "certain" | "likely" | "uncertain";

export interface Effect {
  on: Target;
  by: number;
  /** Months before it begins, months it takes to arrive in full, and months until it goes away again. */
  from: number; over: number; hold?: number;
  sure: Sure;
  /** Not shown before it lands. */
  hidden?: boolean;
  /** What it is, when the player looks back. */
  why?: string;
}
/** What content may look at when it decides whether something can happen. */
export interface Look {
  month: number;
  v: (k: Ind) => number;
  start: (k: Ind) => number;
  did: (measure: string, option?: string) => boolean;
  /** Months since it was done, or null. */
  since: (measure: string) => number | null;
  had: (event: string) => boolean;
  rel: (country: string, side: Side) => number;
  bloc: (id: string) => number;
  weeks: number;
  signed: (talks: string) => boolean;
  term: (talks: string, term: string) => string | null;
}
export type Lean = "tight" | "market" | "reform";
export interface Option { id: string; label: string; scale?: number; effects?: Effect[]; why?: string }
export interface Concession { id: string; to: string; text: string; effects: Effect[] }
export interface Measure {
  id: string; dept: string; title: string;
  /** What it is, as the cabinet paper would put it. */
  brief: string;
  /** order: the minister signs it. cabinet: needs cabinet only. money: a money bill. bill: both chambers. amend: changes the constitution. */
  way: "order" | "cabinet" | "money" | "bill" | "amend";
  options?: Option[];
  effects: Effect[];
  /** Where it pulls: +1 for, -1 against. Ministers judge it by this. */
  lean: Partial<Record<Lean, number>>;
  stance?: Record<string, number>;
  /** How badly your own side takes it in the lobby, 0 to 1. */
  rebels?: number;
  give?: Concession[];
  say: { yes: string; no: string; more: string; assume: string };
  /** Who speaks against it in cabinet. */
  foe: string;
  instead?: string;
  needs?: { ok: (l: Look) => boolean; why: string };
  /** Months before it can be done again. Once only if it's missing. */
  again?: number;
  minor?: boolean;
  /** What was really done, where something was. */
  then?: { text: string; source?: Source };
}
export interface Choice { id: string; label: string; effects: Effect[]; after: string; needs?: (l: Look) => boolean }
export interface Happening {
  id: string; title: string; body: string;
  /** The line that says what it follows from. */
  because: string;
  when: (l: Look) => boolean;
  /** The month it happened, if it's part of the record. */
  history?: number;
  /** Chance each month that it's possible. */
  odds: number;
  choices: Choice[];
  /** What happens if nobody answers. */
  silent: string;
  source?: Source;
}
export interface Person { id: string; name: string; about: string; lean: Partial<Record<Lean, number>>; brings: Effect[]; note: string }
export interface Post { id: string; name: string; people: Person[] }
export interface Bloc { id: string; name: string; seats: [number, number]; warm: number; yours?: boolean }
export interface Term { id: string; label: string; options: { id: string; label: string; them: number; effects: Effect[] }[]; sore: string }
export interface Talks {
  id: string; title: string; with: string; intro: string;
  when: (l: Look) => boolean; needs: string;
  terms: Term[]; need: (l: Look) => number; rounds: number;
  lines: { yes: string; near: string; far: string; gone: string };
  always: Effect[]; gone: Effect[];
}
export interface Aim { id: string; text: string; test: (l: Look) => 0 | 1 | 2; say: [string, string, string] }
export interface Gauge { id: Ind; name: string; unit: string; digits: number; good: 1 | -1 | 0; group: "economy" | "politics" | "people"; about: string; start: number; source?: Source; assumed?: string }
export interface Country { id: string; name: string; start: Record<Side, number>; about: string }
export interface Economy {
  potential: number; gap: number;
  /** Where prices settle if nothing pushes them, and how much of a fall in the currency turns up in the shops. */
  anchor: number; pass: number;
  multiplier: number;
  imports: number; flow: number; overvalued: number;
  neutral: number; freeBank: boolean;
  /** What was already on its way: it builds for so many months, holds, and fades. */
  legacy: { growth: number; prices: number; ramp: number; until: number; fades: number };
  /** What growth, prices and jobs the voters think of as normal. */
  normal: { growth: number; prices: number; jobs: number };
  external: boolean;
}
export interface Scenario {
  id: string; country: string; title: string; office: string; oath: string;
  from: { year: number; month: number };
  line: string; situation: string[]; lengths: [number, string][];
  lower: string; upper: string; upperDelay: boolean;
  gauges: Gauge[]; economy: Economy;
  posts: Post[]; measures: Measure[]; happenings: Happening[]; talks: Talks[]; blocs: Bloc[]; countries: Country[]; aims: Aim[];
  sources: Source[];
  /** What was really done, month by month, used to check the model. */
  history: { month: number; measure: string; option?: string }[];
  historyTalks: { month: number; talks: string; terms: Record<string, string> }[];
  historyEvents: Record<string, string>;
  outturn: { label: string; ind: Ind; month: number; was: number; source: Source; /** Average over the year up to the month, or the reading in it. */ year?: boolean; near: number }[];
  unresolved: { when: (l: Look) => boolean; say: string }[];
  review: Review;
}
