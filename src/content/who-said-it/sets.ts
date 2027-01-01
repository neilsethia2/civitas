/**
 * Daily sets, in the order they run. Day one is LAUNCH_DATE.
 *
 * The rules in tests/content.test.ts hold for every set: difficulty never drops,
 * at least two Indian and two international questions, three or more eras, three
 * or more categories, and no answer twice in the rotation.
 */
export const LAUNCH_DATE = "2027-01-01";

export const DAILY_SETS: string[][] = [
  ["wsi-015", "wsi-017", "wsi-001", "wsi-005", "wsi-029"],
  ["wsi-022", "wsi-002", "wsi-007", "wsi-026", "wsi-030"],
  ["wsi-034", "wsi-027", "wsi-003", "wsi-010", "wsi-028"],
  ["wsi-021", "wsi-011", "wsi-006", "wsi-012", "wsi-004"],
  ["wsi-031", "wsi-019", "wsi-024", "wsi-013", "wsi-032"],
  ["wsi-016", "wsi-009", "wsi-008", "wsi-014", "wsi-035"],
];

export function eraOf(year: number | null): string {
  if (year === null) return "undated";
  if (year < 1800) return "before 1800";
  if (year < 1914) return "1800 to 1913";
  if (year < 1946) return "1914 to 1945";
  if (year < 1970) return "1946 to 1969";
  return "1970 onwards";
}
