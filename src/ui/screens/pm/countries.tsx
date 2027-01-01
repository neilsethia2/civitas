"use client";
import { useMemory, useReady } from "../../store";
import { Go } from "../../platform";
import { dateOf, num, usePacks } from "./common";

export function Countries() {
  const { packs, error } = usePacks();
  const m = useMemory();
  const ready = useReady();
  return (
    <div className="countries">
      <header><h1>The Prime Minister Simulator</h1><p className="lead">You've got the job. Read what's on the desk, get three big things done a month, carry your cabinet and your Parliament with you, and then find out what it did to people.</p></header>
      {error && <p className="trouble" role="alert">{error}</p>}
      <ul className="desks">{packs ? packs.map((p) => {
        const t = ready ? m.terms[p.id] : undefined;
        const going = t && !t.view.report;
        const past = ready ? m.served.filter((s) => s.scenario === p.id).length : 0;
        return (
          <li key={p.id}><Go to={`/prime-minister/${p.id}`}>
            <p className="where">{p.country}, {dateOf(p, 0)}</p><h2>{p.title}</h2><p className="line">{p.line}</p>
            <dl>{p.gauges.filter((g) => ["growth", "prices", "deficit", p.id === "india" ? "reserves" : "jobs"].includes(g.id)).map((g) => <div key={g.id}><dt>{g.name}</dt><dd>{num(g, g.start)}</dd></div>)}</dl>
            <p className="go">{going ? `Carry on. It's ${dateOf(p, t.view.month)}` : past ? "Form another government" : "Take the job"}</p>
          </Go></li>);
      }) : [0, 1].map((i) => <li key={i}><span className="bone" /></li>)}</ul>
      <section className="explain">
        <h2>How it works</h2>
        <p>Both countries start from the real record. The figures are the ones that faced a real government in that month, and where we had to estimate one it says so. From your first decision on it's a simulation and not a history.</p>
        <p>Every paper tells you what it'd probably do, how sure your officials are, and who in your cabinet would fight it. It doesn't tell you everything. Some things take years to arrive, and some of them nobody saw coming. You can open any number at any time and see exactly what's pushing it.</p>
        <p>Nobody gives you a grade at the end. You choose three things to be judged by at the start, and the report goes through those, and through what you left for the next lot.</p>
        <p className="small">Your ministers, and everyone else who speaks, are invented. None of them stands for anyone real. The United States, France, Japan, Germany, Brazil and South Korea come later, one at a time, as each one's figures are checked.</p>
      </section>
    </div>
  );
}
