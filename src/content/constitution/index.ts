import { INDIA } from "./cases/india";
import { UK } from "./cases/uk";
import { US } from "./cases/us";
import { PRECEDENTS, PROVISIONS } from "./law";
import type { Case, Precedent, Provision } from "./types";

export const CASES: Case[] = [INDIA, UK, US];
export const caseOf = (id: string) => CASES.find((c) => c.id === id);
export const lawOf = (c: Case): { provisions: Provision[]; precedents: Precedent[] } => ({
  provisions: c.provisions.map((id) => [...c.own, ...PROVISIONS].find((p) => p.id === id)!),
  precedents: c.precedents.map((id) => PRECEDENTS.find((p) => p.id === id)!),
});
