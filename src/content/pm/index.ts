import { INDIA91 } from "./india";
import { UK10 } from "./uk";
import type { Scenario } from "./types";

export const SCENARIOS: Scenario[] = [INDIA91, UK10];
export const scenarioOf = (id: string) => SCENARIOS.find((s) => s.id === id);
