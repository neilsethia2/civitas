/** Short forms for writing an investigation. */
import { any, checked, ideas, split } from "../constitution/write";
import { PRESSURE } from "./pressure";
import type { Allegation, Chair, Conclusion, Investigation, Lead, LinkKind, Pair, Paper, Point, Status } from "./types";

/** kind is two letters: f (first hand) or r (repeats), then o (official) or u (unofficial). */
export const paper = (id: string, name: string, from: string, date: string, got: string, kind: "fo" | "fu" | "ro" | "ru", body: string[], look?: Paper["look"]): Paper =>
  ({ id, name, from, date, got, body, look, firsthand: kind[0] === "f", official: kind[1] === "o" });
export const lead = (id: string, to: string, what: string, i: string, answer: string, more: { paper?: string; only?: Chair; otherwise?: string } = {}): Lead => ({ id, to, what, ideas: ideas(i), answer, ...more });
/** worth is "supported partly insufficient contradicted", each out of 1. */
export const alleged = (id: string, text: string, by: string, worth: string, core: string, because: string): Allegation => {
  const n = worth.split(" ").map(Number);
  return { id, text, by, because, core: split(core), worth: Object.fromEntries((["supported", "partly", "insufficient", "contradicted"] as Conclusion[]).map((k, i) => [k, n[i]!])) as Allegation["worth"] };
};
export const on = (date: string, cites: string, what: string) => ({ on: date, cites: split(cites), what });
export const claim = (at: string, is: Status, why: string) => ({ at, is, why });
export const pair = (a: string, b: string, why: string): Pair => ({ a: split(a), b: split(b), why });
export const trap = (as: LinkKind, a: string, b: string, why: string) => ({ ...pair(a, b, why), as });
export const point = (say: string, ways: string): Point => ({ say, any: any(ways) });
export const investigation = (c: Omit<Investigation, "review" | "pressure"> & { pressure?: Investigation["pressure"] }): Investigation => ({ ...c, pressure: c.pressure ?? PRESSURE[c.id]!, review: checked });
