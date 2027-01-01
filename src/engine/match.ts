/**
 * Decides whether a typed answer is right. Fixed rules only, so every decision can be explained.
 * The seven steps are described in docs/architecture.md.
 */

const HONORIFICS = new Set([
  "mr", "mrs", "ms", "miss", "dr", "shri", "sri", "shrimati", "smt", "pandit", "pt", "sir", "president", "pm",
  "lord", "justice", "chief", "minister", "prime", "emperor", "general", "the", "a", "an",
]);

/** Lower case, no accents, no punctuation, single spaces. Initials such as "B. R." become "b r". */
export function normalise(text: string): string {
  return text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['\u2018\u2019`]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

/** Drops titles, unless that would leave nothing. Joins runs of initials: "j f kennedy" and "jf kennedy" agree. */
export function tokens(text: string): string[] {
  const all = normalise(text).split(" ").filter(Boolean);
  const kept = all.filter((w) => !HONORIFICS.has(w));
  const words = kept.length ? kept : all;
  const out: string[] = [];
  let initials = "";
  for (const w of words) {
    if (w.length === 1 && /[a-z]/.test(w)) {
      initials += w;
    } else {
      if (initials) out.push(initials);
      initials = "";
      out.push(w);
    }
  }
  if (initials) out.push(initials);
  return out;
}

/** Edit distance where swapping two neighbouring letters counts as one slip. */
export function distance(a: string, b: string): number {
  const rows = a.length + 1;
  const cols = b.length + 1;
  const d = Array.from({ length: rows }, () => new Array<number>(cols).fill(0));
  for (let i = 0; i < rows; i++) d[i]![0] = i;
  for (let j = 0; j < cols; j++) d[0]![j] = j;
  for (let i = 1; i < rows; i++) {
    for (let j = 1; j < cols; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let best = Math.min(d[i - 1]![j]! + 1, d[i]![j - 1]! + 1, d[i - 1]![j - 1]! + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        best = Math.min(best, d[i - 2]![j - 2]! + 1);
      }
      d[i]![j] = best;
    }
  }
  return d[a.length]![b.length]!;
}

/** One slip in a word of five to eight letters, two in a longer one, none in a short one. */
export function slipsAllowed(word: string): number {
  if (/\d/.test(word) || word.length < 5) return 0;
  return word.length < 9 ? 1 : 2;
}

/** Total slips between two names, or null if any word is too far out. */
export function nameDistance(guess: string, target: string): number | null {
  const g = tokens(guess);
  const t = tokens(target);
  if (!g.length || !t.length) return null;
  // "jeanjacques rousseau" and "jean jacques rousseau" are the same answer.
  if (g.join("") === t.join("")) return 0;
  if (g.length !== t.length) return null;
  let total = 0;
  for (let i = 0; i < t.length; i++) {
    const slips = distance(g[i]!, t[i]!);
    if (slips > slipsAllowed(t[i]!)) return null;
    total += slips;
  }
  return total;
}

/** Best match against a list of names. */
function closest(guess: string, names: readonly string[]): number | null {
  let best: number | null = null;
  for (const name of names) {
    const d = nameDistance(guess, name);
    if (d !== null && (best === null || d < best)) best = d;
  }
  return best;
}

export type NameMatch = "exact" | "close" | "no";

/**
 * `others` are real names the guess might belong to instead. A misspelling is refused
 * when it is at least as near to one of those as it is to the answer.
 */
export function matchName(guess: string, accept: readonly string[], others: readonly string[] = []): NameMatch {
  const own = closest(guess, accept);
  if (own === null) return "no";
  if (own === 0) return "exact";
  const accepted = new Set(accept.map((a) => tokens(a).join(" ")));
  const rival = closest(guess, others.filter((o) => !accepted.has(tokens(o).join(" "))));
  return rival !== null && rival <= own ? "no" : "close";
}

/** Is this phrase somewhere in the guess? Small slips are allowed in longer words. */
export function mentions(guess: string, phrase: string): boolean {
  const g = normalise(guess).split(" ").filter(Boolean);
  const p = normalise(phrase).split(" ").filter(Boolean);
  if (!p.length || g.length < p.length) return false;
  for (let i = 0; i + p.length <= g.length; i++) {
    if (p.every((w, k) => distance(g[i + k]!, w) <= slipsAllowed(w))) return true;
  }
  return false;
}

export const mentionsAny = (guess: string, phrases: readonly string[]): boolean =>
  phrases.some((p) => mentions(guess, p));
