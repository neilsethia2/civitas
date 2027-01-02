"use client";
import { useState } from "react";
import type { CrisisResult, CrisisView, Dossier } from "../../../server/crisis";
import { Go } from "../../platform";
import { useYou } from "../../people/dresser";
import { Person } from "../../people/person";
import { envoyLook, nameOf, Wall } from "./common";

function Path({ m, bad }: { m: CrisisResult["meters"][number]; bad: number }) {
  const W = 320, H = 120, all = [...m.path, ...m.base], lo = Math.min(...all), hi = Math.max(...all), s = hi - lo || 1;
  const x = (i: number) => 10 + i * 60, y = (n: number) => 14 + (1 - (n - lo) / s) * (H - 44);
  const line = (p: number[]) => p.map((n, i) => `${x(i)},${y(n)}`).join(" ");
  const same = m.path.every((n, i) => Math.abs(n - m.base[i]!) < 0.01);
  return (
    <figure className="fiveyears"><figcaption><b>{m.name}</b><span>{m.path[0]!.toFixed(m.digits)} to <strong>{m.path[5]!.toFixed(m.digits)}</strong> {m.unit}</span></figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${m.name} over five years: ${m.path.map((n) => n.toFixed(m.digits)).join(", ")}. Without an agreement: ${m.base.map((n) => n.toFixed(m.digits)).join(", ")}.`}>
        <line x1={x(bad)} x2={x(bad)} y1="6" y2={H - 24} className="bad" /><polyline points={line(m.base)} className="without" />{!same && <polyline points={line(m.path)} className="with" />}<circle cx={x(5)} cy={y(m.path[5]!)} r="4" />
        {["Now", "1", "2", "3", "4", "5"].map((t, i) => <text key={t} x={x(i)} y={H - 6} textAnchor={i ? "middle" : "start"}>{t}</text>)}</svg></figure>
  );
}
export function Outcome({ d, v, r, name, onAgain }: { d: Dossier; v: CrisisView; r: CrisisResult; name: string; onAgain: () => void }) {
  const [who, setWho] = useState(d.seats.find((s) => s.id !== v.seat)!.id);
  const you = useYou();
  const card = r.cards.find((c) => c.seat === who)!;
  const text = (k: string, o: string) => { const c = v.clauses.find((x) => x.id === k)!; return [c.title, c.options.find((x) => x.id === o)?.label ?? ""] as const; };
  return (
    <div className="outcome crisis-out">
      <header className="score-head">
        <div className="farewell">{d.seats.filter((s) => s.id !== v.seat).slice(0, 2).map((s) => <Person key={s.id} look={envoyLook(d.id, s.id)} mood={r.signed.includes(s.id) ? "glad" : "cross"} />)}<Person className="lead-one" look={you} mood={r.deal ? "glad" : "cross"} label="You" />{d.seats.filter((s) => s.id !== v.seat).slice(2).map((s) => <Person key={s.id} flip look={envoyLook(d.id, s.id)} mood={r.signed.includes(s.id) ? "glad" : "cross"} />)}</div>
        <p>{d.title}. {name ? `${name}, for ` : "For "}{nameOf(d, v.seat)}</p>
        <h1><span className="fig">{r.total}</span><small>out of 100</small></h1>
        <p className="remark">{!r.deal ? "There's no agreement. Everybody was very polite about it at the airport." : r.signed.length === d.seats.length ? "Everybody signed." : `${d.seats.filter((s) => !r.signed.includes(s.id)).map((s) => s.name).join(" and ")} didn't sign. The others did, and it's enough.`}</p>
        <p className="small">{r.xp} XP.</p>
        <div className="moves"><button className="chunky" onClick={onAgain}>Sit somewhere else</button><Go to="/crisis-room" className="btn line">Another crisis</Go></div>
      </header>
      {r.deal && <section><h2>What was signed</h2><ol className="signedlist">{Object.entries(r.deal).map(([k, o]) => { const [a, b] = text(k, o); return <li key={k}><b>{a}</b><span>{b}</span></li>; })}</ol>{r.note && <p>With a statement at the end, which doesn&apos;t bind anyone: &quot;{r.note}&quot;</p>}<p className="small">Signed by {r.signed.map((s) => nameOf(d, s)).join(", ")}.</p></section>}
      <section><h2>The next five years</h2><p>{r.badYear} The pale line is what would have happened if you&apos;d all stayed at home.</p><div className="three">{r.meters.map((m) => <Path key={m.id} m={m} bad={3} />)}</div>
        <ol className="dates">{r.tale.map((t) => <li key={t.text}><b>Year {t.year}</b><span className={t.good === null ? "" : t.good ? "up" : "down"}>{t.text}</span></li>)}</ol></section>
      <section><h2>How you did</h2><ul className="criteria">{r.criteria.map((c) => <li key={c.id}><details><summary><b>{c.name}</b><i aria-hidden="true"><u style={{ width: `${(c.score / c.weight) * 100}%` }} /></i><span className="fig">{c.score}/{c.weight}</span></summary><ul>{c.lines.map((l) => <li key={l.say} className={l.got === 1 ? "g2" : l.got ? "g1" : ""}><p>{l.say}</p></li>)}</ul></details></li>)}</ul></section>
      <section><h2>What was in the other folders</h2><div className="whos" role="tablist" aria-label="Delegations">{d.seats.filter((s) => s.id !== v.seat).map((s) => <button key={s.id} role="tab" aria-selected={s.id === who} onClick={() => setWho(s.id)}>{s.name}</button>)}</div>
        {card.open.map((p) => <p key={p} className="brief-text">{p}</p>)}<h3>What they came for</h3><ul className="ticks">{card.aims.filter((a) => a.rank !== "give").map((a) => <li key={a.id} className={a.got ? "yes" : "no"}>{a.text}{a.rank === "must" && <small>They had to have this</small>}</li>)}</ul></section>
      <section><h2>What people were hiding</h2><ul className="ticks">{r.secrets.map((s) => <li key={s.holder} className={s.holder === v.seat ? "" : s.out ? "yes" : "no"}>{s.truth}<small>{s.holder === v.seat ? (s.out ? "Yours. It came out" : "Yours. Nobody found out") : s.out ? "It came out" : "You never got to this"}</small></li>)}</ul></section>
      <section><h2>The papers, and what was so</h2><div className="scroll"><table className="thennow whatwasso"><thead><tr><th>Paper</th><th>In the end</th><th>You had it</th></tr></thead><tbody>{r.papers.map((p) => <tr key={p.name}><th scope="row">{p.name}<small>{p.from}</small></th><td className={p.standing === "contradicted" ? "worse" : ""}>{p.truth}</td><td>{p.had ? "Yes" : "No"}</td></tr>)}</tbody></table></div></section>
      <section><h2>The way it didn&apos;t go</h2><p>{r.road.why}</p><div className="other-road"><h3>{r.road.other.title}</h3><p>{r.road.other.body}</p></div><Wall map={v.map} seats={d.seats} me={v.seat} /><p>{r.epilogue}</p></section>
    </div>
  );
}
