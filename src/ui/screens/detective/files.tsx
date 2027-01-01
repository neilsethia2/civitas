"use client";
import { useMemory, useReady } from "../../store";
import { Go } from "../../platform";
import { useFiles } from "./common";

export function Files() {
  const { files, error } = useFiles();
  const m = useMemory();
  const ready = useReady();
  return (
    <div className="files">
      <header><h1>Political Detective</h1><p className="lead">Something has been said, and a lot of people believe it. You get the papers, a telephone and a few days. Work out what can be shown, and say no more than that.</p></header>
      {error && <p className="trouble" role="alert">{error}</p>}
      <ol className="string">{files ? files.map((c) => {
        const open = ready ? m.probes[c.id] : undefined;
        const best = ready ? m.filed.filter((f) => f.caseId === c.id).sort((a, b) => b.score - a.score)[0] : undefined;
        const going = open && !open.view.result;
        return (
          <li key={c.id} className={best ? "done" : going ? "going" : ""}><Go to={`/detective/${c.id}`}>
            <div><h2>{c.title}</h2><p className="where">{c.place}. {c.theme}</p></div>
            <p className="line">{c.line}</p>
            <p className="meta">{going ? <b>Carry on. {open.view.daysLeft === 1 ? "One day" : `${open.view.daysLeft} days`} left</b> : best ? <b>Best so far {best.score}</b> : `${c.papers} papers, ${c.days} days`}<span>{c.difficulty}. About {c.minutes} minutes</span></p>
          </Go></li>);
      }) : [0, 1, 2].map((i) => <li key={i}><span className="bone" /></li>)}</ol>
      <section className="explain">
        <h2>How it works</h2>
        <p>Read the papers and pin up the passages that matter. Tie two of them together when they clash, or when one backs up the other. Put the dates in order. When you need something that isn't in the folder, ask somebody for it, in your own words. Every answer costs you time.</p>
        <p>Then you file a report. For each thing that's been alleged you say whether it's been shown, partly shown, not shown or shown to be wrong. "Not enough evidence" is often the right answer. Saying more than you can show costs you more than saying less.</p>
        <p>Nobody tells you along the way if you're right. When you've filed, the whole board is marked up in front of you.</p>
        <p className="small">Every place, person, company and paper here is invented. You can work a file again in the other chair, and different doors will open.</p>
      </section>
    </div>
  );
}
