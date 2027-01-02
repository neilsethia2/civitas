import { AMBARA } from "./ambara";
import { INDIA91 } from "./india";
import { UK10 } from "./uk";
import { MORE } from "./street";
import type { Scenario } from "./types";

export const SCENARIOS: Scenario[] = [INDIA91, UK10, AMBARA].map((s) => ({ ...s, happenings: [...s.happenings, ...(MORE[s.id] ?? [])] }));
export const scenarioOf = (id: string) => SCENARIOS.find((s) => s.id === id);
