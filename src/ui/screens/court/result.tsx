"use client";
/** After it's signed: the marks, the judgment as it would be printed, and what there is to learn from the case. */
import { useState } from "react";
import { isCounsel, type Finding } from "../../../engine/court";
import type { CaseFile, CourtResult } from "../../../server/court";
import type { OpenCase } from "../../store";
import { outcomeWords, placeOf, ROLE_NAMES } from "./common";

const ISSUES = "https://github.com/neilsethia2/civitas/issues/new";
const verdict = (score: number, role: string) => {
  const judge = role === "judge";
  if (score >= 85) return judge ? "This would stand up on appeal." : role === "researcher" ? "The judge could go into court on this alone." : "The other side would have had a bad afternoon.";
  if (score >= 65) return judge ? "Sound, with gaps an appeal court would find." : role === "researcher" ? "Useful, with holes." : "A good case, not quite finished.";
  if (score >= 40) return judge ? "The bones of a judgment. The losing side still doesn't know why it lost." : role === "researcher" ? "The judge would be sending you back to the library." : "The judge had to do some of your work for you.";
  return judge ? "You've said who wins. You haven't yet said why." : role === "researcher" ? "There's more in the library than this." : "There's an argument in here somewhere.";
};

/** The player's work, set out the way a court would. */
function asText(file: CaseFile, open: OpenCase, r: CourtResult): string {
  const w = r.work!;
  const counsel = isCounsel(open.view.role) ? open.view.role : null;
  const law = (id: string) => file.provisions.find((p) => p.id === id)?.name ?? id;
  const cite = (ids: string[]) => { const at = ids.map((id) => placeOf(file, open.view, id)?.where).filter(Boolean); return at.length ? ` [${at.join("; ")}]` : ""; };
  let n = 0;
  const num = (t: string) => `${++n}. ${t}`;
  const block = (f: Finding) => [f.question.trim(), "", num(f.text.trim() + cite(f.cites)), ...(f.provisions.length ? [num(`Relying on ${f.provisions.map(law).join(", ")}.`)] : []),
    ...f.precedents.map((p) => { const x = file.precedents.find((y) => y.id === p.id)!; return num(`${x.name}, ${x.cite}.${p.why.trim() ? ` ${p.why.trim()}` : ""}`); }), ""];
  const heads = [...file.arguments.petitioner, ...file.arguments.respondent];
  return [
    file.court.toUpperCase(), file.number, "", file.title, "",
    counsel ? `SUBMISSIONS FOR ${file.names[counsel].toUpperCase()}` : file.calls.judgment.toUpperCase(),
    open.name ? (counsel ? open.name : `Before: ${open.name}`) : "", "",
    "The facts", "", ...w.facts.map((f) => num(f.text.trim() + cite(f.cites))), "",
    ...w.findings.flatMap(block),
    ...(Object.values(w.replies).some((x) => x.trim()) ? [counsel ? "The other side's points" : "The losing side's points", "", ...heads.filter((a) => w.replies[a.id]?.trim()).map((a) => num(`${a.head}. ${w.replies[a.id]!.trim()}`)), ""] : []),
    ...(w.reflection.trim() ? ["What was at stake", "", num(w.reflection.trim()), ""] : []),
    counsel ? "What the court is asked to do" : "Order", "",
    ...(!counsel && r.outcome ? [num(`${outcomeWords(file, r.outcome)}.`)] : []), ...w.remedies.map((id) => num(`${file.remedies.find((x) => x.id === id)?.text}.`)), ...(w.order.trim() ? [num(w.order.trim())] : []), "",
    open.name, "", "This case is fictional. The judgments it cites are real.",
  ].filter((l, i, all) => !(l === "" && all[i - 1] === "")).join("\n");
}

export function Result({ file, open, r, onAgain }: { file: CaseFile; open: OpenCase; r: CourtResult; onAgain: () => void }) {
  const [copied, setCopied] = useState("");
  const role = open.view.role;
  const text = r.work ? asText(file, open, r) : "";
  const found = r.contradictions.filter((c) => c.found).length;
  const report = (line: string) => `${ISSUES}?title=${encodeURIComponent(`Mark to check: ${file.short}`)}&body=${encodeURIComponent(`Case: ${file.short}\nRole: ${ROLE_NAMES[role]}\nThe mark I think is wrong: ${line}\n\nWhy:\n`)}`;
  return (
    <div className="outcome">
      <header className="score-head">
        <p>{file.short}. {ROLE_NAMES[role]}{r.outcome && role === "judge" ? `. ${outcomeWords(file, r.outcome)}` : ""}</p>
        <h1><span className="fig">{r.total}</span><small>out of 100</small></h1>
        <p className="remark">{verdict(r.total, role)}</p>
        <p className="small">{r.xp} XP for this case. {role === "judge" && "Nothing was scored for which side you chose."}</p>
        <div className="moves"><button className="btn gold" onClick={onAgain}>Take another seat in this case</button><a className="btn line" href="#learn">What to take from it</a></div>
      </header>

      <section aria-labelledby="marks-title">
        <h2 id="marks-title">How it was marked</h2>
        <p>These marks come from fixed rules, the same for everyone. They can tell whether you dealt with a point and what you rested it on. They can't tell how well you argued it, so read the notes as a checklist and not as a judge of your prose.</p>
        <ol className="criteria">{r.criteria.map((c) => (
          <li key={c.id}><details><summary><b>{c.name}</b><i aria-hidden="true"><span style={{ width: `${(c.score / c.weight) * 100}%` }} /></i><span className="fig">{c.score}/{c.weight}</span></summary>
            <ul>{c.lines.map((l, i) => <li key={i} className={`g${l.got * 2}`}><p><span className="sr">{l.got === 1 ? "Full mark. " : l.got ? "Half mark. " : "No mark. "}</span>{l.say}</p>{l.quote && <blockquote>{l.quote}</blockquote>}{l.got < 1 && <a href={report(l.say)} target="_blank" rel="noreferrer">I think this is wrong</a>}</li>)}</ul></details></li>))}</ol>
      </section>

      {text && <section aria-labelledby="print-title"><h2 id="print-title">{role === "judge" ? "Your judgment" : "Your submissions"}</h2>
        <article className="printed">{text.split("\n").map((l, i) => l ? <p key={i} className={/^\d+\. /.test(l) ? "n" : i < 8 ? "top" : l === "This case is fictional. The judgments it cites are real." ? "tail" : "h"}>{l}</p> : null)}</article>
        <div className="moves"><button className="btn line" onClick={async () => { try { await navigator.clipboard.writeText(text); setCopied("Copied."); } catch { setCopied("Your browser wouldn't allow the copy. Select the text instead."); } }}>Copy the text</button>{copied && <span role="status">{copied}</span>}</div></section>}

      <section id="learn" className="learn" aria-labelledby="learn-title">
        <h2 id="learn-title">What to take from it</h2>
        <p className="banner">This case is fictional. The judgments discussed here are real.</p>
        <details open><summary>What the case turned on</summary><ul className="ticks">{r.issues.map((i) => <li key={i.label} className={i.found ? "yes" : "no"}>{i.label}<small>{role === "researcher" ? "" : i.found ? "You asked this" : "You didn't ask this"}</small></li>)}</ul></details>
        <details><summary>What was hiding in the papers{role !== "researcher" && <small>{found} of {r.contradictions.length} found</small>}</summary><ul className="ticks">{r.contradictions.map((c) => <li key={c.why} className={c.found ? "yes" : "no"}>{c.why}</li>)}</ul></details>
        <details><summary>The real cases behind it</summary>{r.learning.precedents.map((p) => { const x = file.precedents.find((y) => y.id === p.id)!; return <div key={p.id} className="real"><h3>{x.name}<small>{x.cite}</small></h3><p>{p.say}</p><a href={x.source.url} target="_blank" rel="noreferrer">{x.source.title}</a></div>; })}</details>
        <details><summary>How else it could have gone</summary>{(["allow", "part", "dismiss"] as const).map((o) => <div key={o} className="real"><h3>{outcomeWords(file, o)}{r.outcome === o && <small>{role === "judge" ? "what you did" : "what you argued for"}</small>}</h3><p>{r.learning.readings[o]}</p></div>)}</details>
        <details><summary>Where this law came from</summary>{r.learning.history.map((p) => <p key={p}>{p}</p>)}</details>
        <details><summary>The argument underneath</summary>{r.learning.philosophy.map((p) => <p key={p}>{p}</p>)}</details>
        <details><summary>What happens next</summary>{r.learning.consequences.map((p) => <p key={p}>{p}</p>)}</details>
        {!file.approved && <p className="small">The law in this case was checked against the sources linked above on 1 January 2027. No lawyer has signed it off yet.</p>}
      </section>
    </div>
  );
}
