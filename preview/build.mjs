// Builds preview/dist/index.html: one file, no server. Run: npm run preview
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { build } from "esbuild";

mkdirSync("preview/dist", { recursive: true });
execFileSync("npx", ["tailwindcss", "-i", "src/ui/styles.css", "-o", "preview/dist/styles.css", "--minify"], { stdio: "inherit" });
const { outputFiles } = await build({
  entryPoints: ["preview/main.tsx"], bundle: true, minify: true, write: false, format: "iife", target: "es2022",
  jsx: "automatic", define: { "process.env.NODE_ENV": '"production"' }, legalComments: "none",
});
const js = outputFiles[0].text.replaceAll("</script", "<\\/script");
const baloo = readFileSync("node_modules/@fontsource-variable/baloo-2/files/baloo-2-latin-wght-normal.woff2").toString("base64");
const css = `@font-face{font-family:"Baloo 2 Variable";font-weight:400 800;src:url(data:font/woff2;base64,${baloo}) format("woff2")}` + readFileSync("preview/dist/styles.css", "utf8") + readFileSync("src/ui/theme.css", "utf8");
writeFileSync("preview/dist/index.html", `<!DOCTYPE html>
<html lang="en-GB" data-look="auto" data-room="chamber">
<head>
<meta charset="utf-8">
<title>Civitas</title>
<meta name="claude:search" content="Civitas, a political games platform with five games. Who Said It?: five real political quotations a day, typed answers, hints, practice mode, notebook and world map. The Constitution Challenge: 23 fictional court cases in India, the UK and the US built on real judgments, played as judge, counsel or researcher, with a case file, witnesses, a hearing and a marked written judgment. Political Detective: twelve investigations at three levels, with papers, contacts, confrontations, visitors at the door, an evidence board and a report. The Prime Minister Simulator: India in 1991, the United Kingdom in 2010 and the invented islands of Ambara, month by month. Crisis Room: six invented diplomatic crises, four seats each, with private briefs, typed talks, drafts and a summit.">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500&family=Newsreader:ital,opsz,wght@0,6..72,400..600;1,6..72,400..600&display=swap">
<style>${css}</style>
</head>
<body>
<div id="root"><p style="padding:2rem;font-family:Georgia,serif;font-size:1.4rem">Civitas</p></div>
<script>${js}</script>
</body>
</html>
`);
console.log("preview/dist/index.html", Math.round(js.length / 1024), "KB of script");
