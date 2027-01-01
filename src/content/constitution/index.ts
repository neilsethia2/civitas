import { INDIA } from "./cases/india";
import { BRIGHT } from "./cases/more/bright";
import { FENWICK } from "./cases/more/fenwick";
import { TOLLAND } from "./cases/more/tolland";
import { MARLOW } from "./cases/more/marlow";
import { LARCHWOOD } from "./cases/more/larchwood";
import { TEAGUE } from "./cases/more/teague";
import { DELACROIX } from "./cases/more/delacroix";
import { HALLORAN } from "./cases/more/halloran";
import { MERIDIAN } from "./cases/more/meridian";
import { OKONKWO } from "./cases/more/okonkwo";
import { PRUITT } from "./cases/more/pruitt";
import { TALLIS } from "./cases/more/tallis";
import { UK } from "./cases/uk";
import { NAYAR } from "./cases/more/nayar";
import { ANSARI } from "./cases/more/ansari";
import { DSOUZA } from "./cases/more/dsouza";
import { BHALLA } from "./cases/more/bhalla";
import { WAHI } from "./cases/more/wahi";
import { KABIR } from "./cases/more/kabir";
import { GULAB } from "./cases/more/gulab";
import { ARJUN } from "./cases/more/arjun";
import { US } from "./cases/us";
import { PRECEDENTS, PROVISIONS } from "./law";
import type { Case, Precedent, Provision } from "./types";

export const CASES: Case[] = [INDIA, UK, US, TALLIS, PRUITT, MERIDIAN, DELACROIX, OKONKWO, HALLORAN, BRIGHT, FENWICK, TOLLAND, MARLOW, LARCHWOOD, TEAGUE,
  NAYAR, ANSARI, DSOUZA, BHALLA, WAHI, KABIR, GULAB, ARJUN];
export const caseOf = (id: string) => CASES.find((c) => c.id === id);
export const lawOf = (c: Case): { provisions: Provision[]; precedents: Precedent[] } => ({
  provisions: c.provisions.map((id) => [...c.own, ...PROVISIONS].find((p) => p.id === id)!),
  precedents: c.precedents.map((id) => PRECEDENTS.find((p) => p.id === id)!),
});
