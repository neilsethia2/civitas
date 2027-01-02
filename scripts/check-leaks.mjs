// Fails if an answer has found its way into the code sent to browsers. Run after `npm run build`.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const needles = ["Evelyn Beatrice Hall", "Hindustan Socialist Republican Association", "Olympe de Gouges", "Dadabhai Naoroji", "wsi-0",
  // The Constitution Challenge: an unasked answer, a contradiction, a line from a closing panel, and a marking idea.
  "discussed over the telephone", "looking at a detention", "worried about losing one", "strongest fact in the petitioners", "It sets out the four steps", "Ambedkar used in the Assembly", "least restrictive",
  // The simulator: things that have not happened yet.
  "A tyre burst on one of the vans", "They come from Egypt", "Roads and power stations were the easiest",
  // Crisis Room: a secret, an admission, a private brief and a note on what was true.
  "filling almost twice as fast", "sitting on top of it, actually", "no one will care about the reason", "Right, and the last line was the useful one",
  "photographs of Singapore", "the others good to see it", "under active consideration",
  "It was two seconds. Nobody told me to", "behind the organ. I read it standing up", "I wrote exercise nine", "There are thirty-one funerals",
  // Political Detective: a visitor who hasn't come, and somebody who hasn't been faced.
  "They come down in an envelope", "a picture of the stadium in the hamper", "paper you could tile a roof with"];
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk(".next/static").filter((f) => /\.(js|css|json|txt|html)$/.test(f));
const found = files.flatMap((f) => { const t = readFileSync(f, "utf8"); return needles.filter((n) => t.includes(n)).map((n) => `${f}: ${n}`); });
if (found.length) { console.error("Answers are reaching the browser:\n" + found.join("\n")); process.exit(1); }
console.log(`No answers in ${files.length} browser files.`);
