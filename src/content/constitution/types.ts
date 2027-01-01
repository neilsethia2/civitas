/** Shapes for the courtroom. Anything marked "kept back" never reaches a browser before judgment. */
import type { Reality, Review, Source } from "../types";

export type Jurisdiction = "india" | "uk" | "us";
export type Side = "petitioner" | "respondent";
export type Role = "judge" | Side | "researcher";
export type Outcome = "allow" | "part" | "dismiss";
/** Each inner list is one idea, said any of these ways. A trailing * matches the start of a word. */
export type Ideas = string[][];

export interface Provision {
  id: string;
  name: string;
  says: string;
  reality: Reality;
  source?: Source;
}

export interface Precedent {
  id: string;
  name: string;
  cite: string;
  court: string;
  year: number;
  facts: string;
  held: string;
  source: Source;
  review: Review;
  /** Kept back: what someone who has understood the case would say it stands for. */
  stands: Ideas;
  /** Kept back: shown when it is cited for something else. */
  really: string;
}

export interface Doc {
  id: string;
  name: string;
  from: string;
  date: string;
  note?: string;
  /** How the paper looks: printed, typed on a machine, or off a screen. */
  look?: "typed" | "screen";
  /** Paragraphs. Each can be marked and cited as, say, d3.2. */
  body: string[];
}

export interface Argument {
  id: string;
  head: string;
  body: string;
  /** Kept back: a reply that touches any one of these has engaged with the point. */
  met: string[];
  /** Kept back: shown if nobody answered it. */
  reply: string;
}

export interface BankQuestion {
  id: string;
  to: string;
  topic: string;
  ask: string;
  /** Kept back until asked. */
  answer: string;
  /** Kept back: lets a question in the player's own words find this one. */
  ideas: Ideas;
}

export interface Grill {
  ask: string;
  ideas: Ideas;
  good: string;
  press: string;
  settle: string;
}

export interface Issue {
  id: string;
  /** How the court would put the question. */
  label: string;
  /** What the question is about, for reading the player's own version. */
  ideas: Ideas;
  relief?: boolean;
  /** If this goes to the respondent, the petitioner can't win outright. */
  fatal?: boolean;
  provisions: { core: string[]; fine: string[] };
  precedents: { lead: string[]; fine: string[] };
  passages: string[];
  points: { say: string; any: string[] }[];
}

export interface Remedy {
  id: string;
  text: string;
  goesWith: Outcome[];
  why: string;
}

export interface Learning {
  precedents: { id: string; say: string }[];
  readings: Record<Outcome, string>;
  history: string[];
  philosophy: string[];
  consequences: string[];
}

export interface Case {
  id: string;
  jurisdiction: Jurisdiction;
  court: string;
  title: string;
  short: string;
  number: string;
  heard: string;
  area: string;
  question: string;
  minutes: number;
  difficulty: "Steady" | "Demanding" | "Hard";
  intro: string[];
  names: { petitioner: string; respondent: string; petitionerCounsel: string; respondentCounsel: string };
  calls: { petitioner: string; respondent: string; allow: string; part: string; dismiss: string; judgment: string };
  parties: { name: string; about: string }[];
  chronology: { when: string; what: string }[];
  documents: Doc[];
  arguments: Record<Side, Argument[]>;
  provisions: string[];
  own: Provision[];
  precedents: string[];
  form: "written" | "live";
  examination: string;
  people: { id: string; name: string; who: string }[];
  questions: BankQuestion[];
  questionsAllowed: number;
  hearing: Record<Side, Omit<BankQuestion, "to" | "topic">[]>;
  hearingAllowed: number;
  grilling: Record<Side, Grill[]>;
  issues: Issue[];
  contradictions: { a: string; b: string; why: string }[];
  remedies: Remedy[];
  values: { name: string; any: string[] }[];
  learning: Learning;
  review: Review;
}
