import { FIRST_PRECEDENTS, FIRST_PROVISIONS } from "./first";
import { US_PRECEDENTS, US_PROVISIONS } from "./us";

export { JURISDICTIONS } from "./first";
export const PROVISIONS = [...FIRST_PROVISIONS, ...US_PROVISIONS];
export const PRECEDENTS = [...FIRST_PRECEDENTS, ...US_PRECEDENTS];
