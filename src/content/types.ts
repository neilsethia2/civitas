/** Shapes shared by every content file. Nothing here knows about a screen. */

export type Reality = "real" | "fictional" | "composite";

/**
 * draft           written, not checked
 * source-checked  the wording was found in the source named on the record
 * approved        a person other than the author has signed it
 */
export type ReviewStatus = "draft" | "source-checked" | "approved";

export interface Source {
  title: string;
  url: string;
  kind: "primary" | "secondary";
}

export interface Review {
  status: ReviewStatus;
  checkedOn: string;
  checkedBy: string;
  approvedBy: string | null;
}

export const CATEGORIES = {
  independence: "Indian independence movement",
  constitution: "Constitutions and courts",
  leaders: "Presidents and prime ministers",
  philosophy: "Political philosophy",
  diplomacy: "International diplomacy",
  parliament: "Parliamentary speeches",
  un: "United Nations",
  revolutions: "Revolutions",
  movements: "Political movements",
  treaties: "Treaties and declarations",
} as const;
export type Category = keyof typeof CATEGORIES;

export const FORMATS = {
  speaker: "Name the speaker",
  event: "Name the occasion",
  institution: "Name the institution",
  context: "What had happened?",
  attribution: "Really said it?",
} as const;
export type Format = keyof typeof FORMATS;

export type Region = "india" | "world";

/** A wrong answer we expected, and what a person would say back to it. */
export interface Reply {
  when: string[];
  say: string;
  /** Costs nothing: the player is on the right track or needs to be more exact. */
  free?: boolean;
  /** Checked before the accepted answers, for a guess that contains one by accident. */
  first?: boolean;
}

/** One thing a free-text answer has to mention, and what to ask if it is missing. */
export interface Term {
  any: string[];
  ask: string;
}

export interface Question {
  /** Opaque on purpose. It travels to the browser, so it must not hint at the answer. */
  id: string;
  format: Format;
  category: Category;
  region: Region;
  difficulty: 1 | 2 | 3 | 4 | 5;
  quote: string;
  /** True when the excerpt starts or stops in the middle of a sentence. */
  opens?: "mid";
  ends?: "mid";
  claimed?: string;
  prompt: string;
  answer: string;
  /** Exact names, for answers that are a person or a body. */
  accept?: string[];
  /** Things to mention, for answers that are an event or a situation. */
  terms?: Term[];
  replies: Reply[];
  hints: [string, string, string];
  year: number | null;
  date: string;
  place: string | null;
  at: [lat: number, lon: number] | null;
  occasion: string;
  context: string;
  note?: string;
  sources: Source[];
  reality: Reality;
  review: Review;
}
