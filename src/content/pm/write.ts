/** Short forms for writing a country. */
import type { Choice, Effect, Sure, Target } from "./types";

const SURE: Record<string, Sure> = { c: "certain", l: "likely", u: "uncertain" };
/**
 * "approval -4 @0/2 l" means approval falls by four, starting this month, over two months, likely.
 * "prices 1.1 @7/1:12 c" comes after seven months and is gone twelve months later. A trailing ! keeps it back until it lands.
 * Words after a bar explain it: "... u! | The dealers had it first."
 */
export const fx = (...lines: string[]): Effect[] => lines.map((line) => {
  const [head, why] = line.split("|").map((x) => x.trim());
  const m = /^(\S+)\s+(-?[\d.]+)\s+@(\d+)\/(\d+)(?::(\d+))?\s+([clu])(!?)$/.exec(head!);
  if (!m) throw new Error(`Bad effect: ${line}`);
  return { on: m[1] as Target, by: Number(m[2]), from: Number(m[3]), over: Number(m[4]), hold: m[5] ? Number(m[5]) : undefined, sure: SURE[m[6]!]!, hidden: m[7] === "!" || undefined, why };
});
export const choice = (id: string, label: string, after: string, ...effects: string[]): Choice => ({ id, label, after, effects: fx(...effects) });
