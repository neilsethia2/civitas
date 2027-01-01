import { BALLOTS } from "./cases/ballots";
import { BRIDGE } from "./cases/bridge";
import { BURGLARY } from "./cases/burglary";
import { DINNER } from "./cases/dinner";
import { MEMO } from "./cases/memo";
import { QUARRY } from "./cases/quarry";
import { RELIEF } from "./cases/relief";
import { WATER } from "./cases/water";
import type { Investigation } from "./types";

export const INVESTIGATIONS: Investigation[] = [BRIDGE, DINNER, BALLOTS, RELIEF, QUARRY, WATER, MEMO, BURGLARY];
export const investigationOf = (id: string) => INVESTIGATIONS.find((c) => c.id === id);
