/**
 * Reads free writing for ideas. Fixed rules, no AI: an idea is a list of ways to say one thing,
 * and a star at the end of a word matches any ending ("proportion*" finds proportionate and proportionality).
 */
import { distance, normalise } from "./match";

/** "Without a statute" and "without statute" are the same thing to say. */
const LITTLE = new Set(["a", "an", "the"]);
const meat = (text: string): string[] => wordsOf(text).filter((w) => !LITTLE.has(w));

interface Part { word: string; open: boolean }
const cache = new Map<string, Part[]>();

function parse(phrase: string): Part[] {
  let parts = cache.get(phrase);
  if (!parts) {
    parts = phrase.split(/\s+/).flatMap((raw) => {
      const open = raw.endsWith("*");
      const words = normalise(open ? raw.slice(0, -1) : raw).split(" ").filter((w) => w && !LITTLE.has(w));
      return words.map((word, i) => ({ word, open: open && i === words.length - 1 }));
    });
    cache.set(phrase, parts);
  }
  return parts;
}

const OPPOSITE = /^(dis|un|in|il|ir|im|non)/;

/** One slip is forgiven in a word of seven letters or more. Short words have to be right. */
function same(word: string, part: Part): boolean {
  if (part.open) {
    if (word.startsWith(part.word)) return true;
    // "Disproportionate" is about proportionality, and "unlawful" is about lawfulness.
    if (part.word.length >= 6 && OPPOSITE.test(word) && word.replace(OPPOSITE, "").startsWith(part.word)) return true;
    if (part.word.length < 7) return false;
    return [-1, 0, 1].some((n) => word.length >= part.word.length + n && distance(word.slice(0, part.word.length + n), part.word) <= 1);
  }
  if (word === part.word) return true;
  return part.word.length >= 7 && !/\d/.test(part.word) && distance(word, part.word) <= 1;
}

export const wordsOf = (text: string): string[] => normalise(text).split(" ").filter(Boolean);

function found(words: string[], phrase: string): boolean {
  const parts = parse(phrase);
  if (!parts.length) return false;
  for (let i = 0; i + parts.length <= words.length; i++) {
    if (parts.every((p, k) => same(words[i + k]!, p))) return true;
  }
  return false;
}

export const touches = (text: string, any: readonly string[]): boolean => {
  const words = meat(text);
  return any.some((p) => found(words, p));
};
/** True when every idea in the list is there, in any order. */
export const coversAll = (text: string, ideas: readonly (readonly string[])[]): boolean => {
  const words = meat(text);
  return ideas.length > 0 && ideas.every((any) => any.some((p) => found(words, p)));
};
/** How many different phrases turn up. Used to choose between near misses. */
export const weight = (text: string, ideas: readonly (readonly string[])[]): number => {
  const words = meat(text);
  return ideas.flat().filter((p) => found(words, p)).length;
};

export const sentences = (text: string): string[] =>
  text.replace(/\s+/g, " ").split(/(?<!\b(?:Mr|Mrs|Ms|Dr|No|St|v|Rs|Hon)\.)(?<=[.!?])\s+(?=[A-Z0-9"'\u201C])/).map((s) => s.trim()).filter(Boolean);

/** The player's own sentence that carried the idea, cut short if it runs on. */
export function quoteFor(text: string, any: readonly string[]): string | undefined {
  const s = sentences(text).find((x) => touches(x, any));
  return s && (s.length > 180 ? `${s.slice(0, 177).trimEnd()}...` : s);
}
