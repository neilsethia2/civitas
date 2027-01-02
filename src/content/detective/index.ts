import { BALLOTS } from "./cases/ballots";
import { BRIDGE } from "./cases/bridge";
import { BURGLARY } from "./cases/burglary";
import { DINNER } from "./cases/dinner";
import { GHOSTS } from "./cases/ghosts";
import { MEMO } from "./cases/memo";
import { POLL } from "./cases/poll";
import { QUARRY } from "./cases/quarry";
import { RELIEF } from "./cases/relief";
import { VOICE } from "./cases/voice";
import { VOTE } from "./cases/vote";
import { WATER } from "./cases/water";
import type { Investigation } from "./types";

export const INVESTIGATIONS: Investigation[] = [DINNER, POLL, BALLOTS, BRIDGE, RELIEF, GHOSTS, QUARRY, WATER, BURGLARY, MEMO, VOTE, VOICE];
export const investigationOf = (id: string) => INVESTIGATIONS.find((c) => c.id === id);
