import type { Crisis } from "./types";
import { fever } from "./cases/fever";
import { karrow } from "./cases/karrow";
import { sarrow } from "./cases/sarrow";
import { winter } from "./cases/winter";

export const CRISES: Crisis[] = [sarrow, karrow, fever, winter];
export const crisisOf = (id: string) => CRISES.find((c) => c.id === id);
