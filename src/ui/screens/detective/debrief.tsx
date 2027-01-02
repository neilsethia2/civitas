"use client";
/** After it's filed: the marks, the board with the truth drawn on it, and how somebody careful would have weighed it. */
import { useState } from "react";
import type { ProbeResult } from "../../../server/detective";
import { Go } from "../../platform";
import { Canvas } from "./board";
import { ENDS, passageOf, SORTS, tie, type Night } from "./common";

const ISSUES = "https://github.com/neilsethia2/civitas/issues/new";
const verdict = (n: number) => n >= 85 ? "You could defend every line of this in front of a lawyer." : n >= 65 ? "Solid work. Somebody hostile would still find a loose thread." : n >= 40 ? "You found the story. You weren't always sure which parts of it you could prove." : "There's more in that folder than this.";
const endName = (e: string | null) => ENDS.find((x) => x[0] === e)?.[1] ?? "No conclusion";
const sortName = (s: string) => SORTS.find((x) => x[0] === s)![1];

export function Debrief({ open, r, onAgain }: Night & { r: ProbeResult; onAgain: () => void }) {
  const { view, desk } = open;
  const [picked, pick] = useState<string | null>(null);
  const on = new Set(desk.pins);
  const cards = [...desk.pins, ...r.links.flatMap((l) => [l.a, l.b]).filter((x) => !on.has(x) && on.add(x))].filter((x) => passageOf(view, desk, x));
  const shown = picked ? r.links.filter((l) => l.a === picked || l.b === picked) : r.links;
  const count = (m: string) => r.links.filter((l) => l.mark === m).length;
  const report = (line: string) => `${ISSUES}?title=${encodeURIComponent(`Mark to check: ${view.title}`)}&body=${encodeURIComponent(`File: ${view.title}\nChair: ${view.chair}\nThe mark I think is wrong: ${line}\n\nWhy:\n`)}`;
  return (
    <div className="outcome debrief">
      <header className="score-head">
        <p>{view.title}. {view.chair === "reporter" ? "Reporter" : "Auditor"}</p>
        <h1><span className="fig">{r.total}</span><small>out of 100</small></h1>
        <p className="remark">{verdict(r.total)}</p>
        <p className="small">{r.xp} XP for this file.</p>
        <div className="moves"><button className="btn gold" onClick={onAgain}>Work it again</button><Go to="/detective" className="btn line">Another file</Go></div>
      </header>

      <section><h2>What can be said</h2>{r.allegations.map((a) => { const f = r.report.findings.find((x) => x.allegation === a.id); const q = view.allegations.find((x) => x.id === a.id)!; return (
        <div key={a.id} className="real"><h3>{q.text}</h3><p className="yours">You said: <b>{endName(f?.is ?? null)}</b>{f?.is !== a.best && <>. We'd say: <b>{endName(a.best)}</b></>}</p><p>{a.because.replace(/^(Partially supported|Partly supported|Insufficient evidence|Not enough evidence|Supported|Contradicted)(\.|,)\s*/, (_m, _w, p) => (p === "," ? "Contradicted, " : ""))}</p></div>); })}<p>{r.after}</p></section>

      <section className="board-after"><h2>Your board, marked up</h2>
        <p className="key"><span className="found">Ties that hold, {count("found")}</span><span className="missed">Ties that you missed, {count("missed")}</span><span className="wrong">Ties that don't hold, {count("wrong")}</span></p>
        <Canvas open={open} cards={cards} strands={r.links.map((l) => ({ a: l.a, b: l.b, as: l.as, tone: l.mark }))} picked={picked} onPick={(c) => pick(picked === c ? null : c)} label="Your board with the right ties drawn in" />
        <ul className="ties after">{shown.map((l) => <li key={l.why} className={l.mark}><span><b>{l.mark === "found" ? "You had this" : l.mark === "missed" ? "You missed this" : "This doesn't hold"}</b> {passageOf(view, desk, l.a)?.where} {tie(l.as)} {passageOf(view, desk, l.b)?.where}. <em>{l.why}</em></span></li>)}</ul></section>

      <section><h2>How it was marked</h2>
        <p>Fixed rules, the same for everyone. Your reasons are only checked for being there, so nobody has judged your prose.</p>
        <ol className="criteria">{r.criteria.map((c) => <li key={c.id}><details><summary><b>{c.name}</b><i aria-hidden="true"><span style={{ width: `${(c.score / c.weight) * 100}%` }} /></i><span className="fig">{c.score}/{c.weight}</span></summary>
          <ul>{c.lines.map((l, i) => <li key={i} className={`g${l.got * 2}`}><p><span className="sr">{l.got === 1 ? "Full mark. " : l.got ? "Half mark. " : "No mark. "}</span>{l.say}</p>{l.quote && <blockquote>{l.quote}</blockquote>}{l.got < 1 && <a href={report(l.say)} target="_blank" rel="noreferrer">I think this is wrong</a>}</li>)}</ul></details></li>)}</ol></section>

      <section className="learn"><h2>How somebody careful would weigh it</h2>
        {r.walk.map((w) => <details key={w.head}><summary>{w.head}</summary><p>{w.body}</p></details>)}
        <details><summary>Papers that look better than they are</summary>{r.herrings.map((h) => <p key={h.paper}><b>{view.papers.find((p) => p.id === h.paper)?.name}.</b> {h.why}</p>)}</details>
        <details><summary>What's established and what isn't</summary><ul className="truths">{Object.entries(r.truth).map(([at, t]) => <li key={at}><p>{passageOf(view, desk, at)?.text}</p><p className="caption"><b>{sortName(t.is)}.</b> {t.why}</p></li>)}</ul></details>
      </section>
    </div>
  );
}
