// Fails if an answer has found its way into the code sent to browsers. Run after `npm run build`.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const needles = ["Evelyn Beatrice Hall", "Hindustan Socialist Republican Association", "Olympe de Gouges", "Dadabhai Naoroji", "wsi-0"];
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk(".next/static").filter((f) => /\.(js|css|json|txt|html)$/.test(f));
const found = files.flatMap((f) => { const t = readFileSync(f, "utf8"); return needles.filter((n) => t.includes(n)).map((n) => `${f}: ${n}`); });
if (found.length) { console.error("Answers are reaching the browser:\n" + found.join("\n")); process.exit(1); }
console.log(`No answers in ${files.length} browser files.`);
