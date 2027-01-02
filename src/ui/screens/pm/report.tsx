"use client";
/** The end of it. No grade: where you started, where you got to, and what you said you'd do. */
import { useState } from "react";
import type { Ind } from "../../../content/pm/types";
import type { Pack, TermReport, TermView } from "../../../server/pm";
import { useYou } from "../../people/dresser";
import { Person } from "../../people/person";
import { Go } from "../../platform";
import { lookOf } from "./cabinet";
import { dateOf, mood, num, signed, Spark, unitOf } from "./common";
import { Threads } from "./street";
import { GaugeBox } from "./term";

export function Report({ pack, view, name, r, onAgain }: { pack: Pack; view: TermView; name: string; r: TermReport; onAgain: () => void }) {
  const [gauge, setGauge] = useState<Ind | null>(null);
  const you = useYou();
  const met = r.aims.filter((a) => a.got === 2).length;
  return (
    <div className="outcome term-report">
      <header className="score-head">
        <div className="farewell">{pack.posts.slice(0, 2).map((p) => <Person key={p.id} look={lookOf(view.cabinet[p.id]!.person)} mood={r.fell ? "cross" : met > 1 ? "glad" : "calm"} />)}<Person className="lead-one" look={you} mood={r.fell ? "cross" : met === 3 ? "glad" : met ? "calm" : "wary"} label="You" />{pack.posts.slice(2).map((p) => <Person key={p.id} flip look={lookOf(view.cabinet[p.id]!.person)} mood={r.fell ? "cross" : met > 1 ? "glad" : "calm"} />)}</div>
        <p>{pack.country}. {dateOf(pack, 0)} to {dateOf(pack, view.month)}</p>
        <h1>{r.fell ? "It's over" : name ? `The ${name} government` : "Your government"}</h1>
        <p className="remark">{r.fell ?? (met === 3 ? "You did the three things that you said you'd do. Hardly anybody does." : met ? `You did ${met === 1 ? "one" : "two"} of the three things that you said you'd do.` : "None of the three things that you said you'd do is done. You were busy.")}</p>
        <p className="small">{r.months} months. {r.xp} XP.</p>
        <div className="moves"><button className="chunky" onClick={onAgain}>Form another government</button><Go to="/prime-minister" className="btn line">Another country</Go></div>
      </header>
      <section><h2>What you said you'd do</h2><ul className="ticks">{r.aims.map((a) => <li key={a.text} className={a.got === 2 ? "yes" : a.got ? "half" : "no"}><b>{a.text}</b><small>{a.say}</small></li>)}</ul></section>
      <section><h2>Then and now</h2><div className="scroll"><table className="thennow"><thead><tr><th>Number</th><th>Then</th><th>Now</th><th>Change</th><th><span className="sr">Path</span></th></tr></thead><tbody>{r.gauges.map((x) => { const g = pack.gauges.find((k) => k.id === x.id)!; const d = x.to - x.from; return <tr key={x.id}><th scope="row"><button onClick={() => setGauge(x.id)}>{g.name}</button><small>{unitOf(g)}</small></th><td className="fig">{num(g, x.from)}</td><td className="fig">{num(g, x.to)}</td><td className={`fig ${mood(g, d)}`}>{signed(d, g.digits)}</td><td><Spark path={view.gauges.find((k) => k.id === x.id)!.path} good={g.good} /></td></tr>; })}</tbody></table></div></section>
      <section><h2>What mattered most</h2><ol className="mattered">{r.mattered.map((m) => <li key={m.cause}><h3>{m.cause}<small>{dateOf(pack, m.month)}</small></h3><ul>{m.did.map((d) => <li key={d.gauge} className={d.good === null ? "" : d.good ? "better" : "worse"}>{d.gauge} <b className="fig">{signed(d.by, 1)}</b></li>)}</ul></li>)}</ol></section>
      {view.chain.length > 0 && <section className="wide-one"><h2>One thing led to another</h2><Threads pack={pack} view={view} heading={false} /></section>}
      {r.unplanned.length > 0 && <section><h2>What nobody planned</h2><ul className="plainlist">{r.unplanned.map((u) => <li key={u}>{u}</li>)}</ul></section>}
      {r.bills.length > 0 && <section><h2>In Parliament</h2><div className="scroll"><table className="thennow"><thead><tr><th>Bill</th><th>Result</th><th>Votes</th></tr></thead><tbody>{r.bills.map((b, i) => <tr key={i}><th scope="row">{b.title}</th><td>{b.result}</td><td>{b.votes.map((v) => `${v.ayes} to ${v.noes}`).join(", then ")}</td></tr>)}</tbody></table></div></section>}
      <section><h2>People who left</h2>{view.left.length ? <ul className="plainlist">{view.left.map((l, i) => <li key={i}>{pack.posts.find((p) => p.id === l.post)!.people.find((x) => x.id === l.person)!.name}, {l.how === "sacked" ? "moved on" : "resigned"} in {dateOf(pack, l.month)}.</li>)}</ul> : <p>Nobody. The same people who sat down with you got up with you.</p>}</section>
      <section><h2>Left on the desk for the next one</h2>{r.unresolved.length ? <ul className="plainlist">{r.unresolved.map((u) => <li key={u}>{u}</li>)}</ul> : <p>Less than usual. You could leave a note.</p>}</section>
      <section><h2>What came up</h2><ol className="dates">{view.past.map((e) => <li key={e.id}><b>{dateOf(pack, e.month)}</b><span><strong>{e.title}.</strong> {e.after}</span></li>)}</ol></section>
      {gauge && <GaugeBox pack={pack} view={view} id={gauge} close={() => setGauge(null)} />}
    </div>
  );
}
