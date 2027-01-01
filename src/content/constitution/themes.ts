/** What a case is broadly about, for finding one on the shelf. Safe to send to the browser. */
export const THEMES = {
  speech: "Speech and protest",
  police: "Police and privacy",
  equal: "Equality",
  power: "Who holds power",
  living: "Homes, work and money",
} as const;
export type Theme = keyof typeof THEMES;

const ON: Record<Theme, string> = {
  speech: "kharsal marchetti pruitt okonkwo bright kabir",
  police: "tallis dsouza arjun",
  equal: "nayar bhalla teague",
  power: "saltmere meridian marlow wahi",
  living: "delacroix halloran fenwick tolland larchwood ansari gulab",
};
export const themeOf = (id: string): Theme | undefined => (Object.keys(ON) as Theme[]).find((t) => ON[t].split(" ").includes(id));
