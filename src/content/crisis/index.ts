import type { Crisis } from "./types";
import { fever } from "./cases/fever";
import { ilmar } from "./cases/ilmar";
import { karrow } from "./cases/karrow";
import { nine } from "./cases/nine";
import { sarrow } from "./cases/sarrow";
import { winter } from "./cases/winter";

export const CRISES: Crisis[] = [ilmar, sarrow, karrow, fever, winter, nine];
export const crisisOf = (id: string) => CRISES.find((c) => c.id === id);
