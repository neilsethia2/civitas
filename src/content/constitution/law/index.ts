import { FIRST_PRECEDENTS, FIRST_PROVISIONS } from "./first";
import { UK_PRECEDENTS, UK_PROVISIONS } from "./uk";
import { US_PRECEDENTS, US_PROVISIONS } from "./us";

export { JURISDICTIONS } from "./first";
export const PROVISIONS = [...FIRST_PROVISIONS, ...US_PROVISIONS, ...UK_PROVISIONS];
export const PRECEDENTS = [...FIRST_PRECEDENTS, ...US_PRECEDENTS, ...UK_PRECEDENTS];
