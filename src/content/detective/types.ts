/** What an investigation is made of. Fields marked "kept back" stay on the server until the report is filed. */
import type { Ideas } from "../constitution/types";
import type { Review } from "../types";

export type Conclusion = "supported" | "partly" | "insufficient" | "contradicted";
export type Status = "established" | "claimed" | "wrong";
export type Chair = "reporter" | "auditor";
export type LinkKind = "backs" | "clashes" | "same" | "before";

/** One paper. Its paragraphs are passages: "d3.2" is the second paragraph of paper d3. */
export interface Paper {
  id: string;
  name: string;
  from: string;
  date: string;
  /** How it came into the player's hands. */
  got: string;
  body: string[];
  look?: "typed" | "screen" | "press";
  /** Kept back. Did whoever made this see it for themselves, and were they speaking for a public body? */
  firsthand: boolean;
  official: boolean;
}
export interface Contact { id: string; name: string; who: string; /** Working days one question costs. */ days: number }
/** Something worth asking a contact. An answer with words in it becomes a passage with the lead's own id. */
export interface Lead {
  id: string; to: string; what: string; ideas: Ideas;
  answer: string;
  /** A paper that comes with the answer. */
  paper?: string;
  /** Some doors only open to one of the two. The other hears `otherwise`. */
  only?: Chair; otherwise?: string;
}
export interface Allegation {
  id: string; text: string; by: string;
  /** Kept back: how far each conclusion can be defended, out of 1. */
  worth: Record<Conclusion, number>;
  because: string;
  core: string[];
}
export interface Pair { a: string[]; b: string[]; why: string }
export interface Point { say: string; any: string[] }
export interface Investigation {
  id: string;
  title: string;
  place: string;
  line: string;
  theme: string;
  minutes: number;
  difficulty: "Steady" | "Demanding" | "Hard";
  intro: string[];
  days: number;
  /** First and last day the timeline can hold. */
  span: [string, string];
  people: { name: string; about: string }[];
  allegations: Allegation[];
  papers: Paper[];
  /** Papers that have to be asked for. */
  later: string[];
  contacts: Contact[];
  leads: Lead[];
  /* Everything below is kept back. */
  moments: { what: string; on: string; cites: string[] }[];
  claims: { at: string; is: Status; why: string }[];
  clashes: Pair[];
  backs: Pair[];
  traps: (Pair & { as: LinkKind })[];
  herrings: { paper: string; why: string }[];
  others: Point[];
  gaps: Point[];
  nudges: string[];
  walk: { head: string; body: string }[];
  after: string;
  review: Review;
}
