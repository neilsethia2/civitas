"use client";
/** The proposal desk, and on the last day, the table itself. */
import { useState } from "react";
import type { Deal, Level, Tabled } from "../../../engine/crisis";
import { usePlatform } from "../../platform";
import { play } from "../../sound";
import { onCrisis, useMemory } from "../../store";
import { LEVEL, nameOf, seatIn, type Room } from "./common";

const SIGN: Record<Level, string> = { like: "\u25B2", could: "\u25CF", dislike: "\u25BD", never: "\u2715" };
export function Draft({ d, v, act, busy, id }: Room) {
  const { crisis } = usePlatform();
  const mine = useMemory().crises[id]!;
  const draft = Object.fromEntries(Object.entries(mine.draft).filter(([k, o]) => v.clauses.some((c) => c.id === k && c.options.some((x) => x.id === o))));
  const set = (fn: (x: Deal) => Deal) => onCrisis(id, (c) => ({ ...c, draft: fn(c.draft) }));
  const put = (k: string, o: string | null) => set((x) => { const n = { ...x }; if (o) n[k] = o; else delete n[k]; return n; });
  const [words, setWords] = useState("");
  const [read, setRead] = useState<Deal | null>(null);
  const [sure, setSure] = useState(false);
  const last = v.tabled.at(-1);
  const size = Object.keys(draft).length;
  const same = last && JSON.stringify(Object.entries(last.deal).sort()) === JSON.stringify(Object.entries(draft).sort());
  const reading = async () => { try { setRead((await crisis({ op: "read", token: mine.token, text: words })).deal); } catch { setRead({}); } };
  const send = async () => { const r = await act({ t: "table", deal: draft, cites: mine.cites.filter((c) => v.papers.some((p) => p.id === c)), note: mine.note }); if (r && !r.say) { play("page"); document.querySelector(".verdicts")?.scrollIntoView({ block: "start" }); } };
  const broken = v.promises.filter((p) => !p.broken && draft[p.clause] && draft[p.clause] !== p.option);
  return (
    <div className="drafting">
      <h2 className="room-title">{v.summit ? "The table" : "The draft"}</h2>
      <p className="caption">{v.summit ? "Put a draft to the room, hear what each of them says to each line, and change it. When you've got as far as you're going to get, call the vote. What's voted on is the last draft you put down." : "Settle each point, or leave it out. You can send it round as often as you've time for, and they'll tell you what they think."}</p>
      {last && <Verdicts d={d} v={v} last={last} take={(k, o) => { put(k, o); play("page"); }} draft={draft} />}
      {v.summit && last && <div className="callvote">{sure ? <><p>Call the vote on your last draft? There's no going back in after this.</p><button className="btn gold" disabled={busy} onClick={() => { play("right"); void act({ t: "vote" }).then(() => window.scrollTo(0, 0)); }}>Call the vote</button><button className="btn text" onClick={() => setSure(false)}>Not yet</button></> : <button className="btn line" onClick={() => setSure(true)}>Call the vote</button>}</div>}
      <ol className="clauses">{v.clauses.map((k) => <li key={k.id}><fieldset><legend>{k.title}{k.fresh && <i>new</i>}</legend><p>{k.ask}</p><div>
        {k.options.map((o) => <label key={o.id}><input type="radio" name={k.id} checked={draft[k.id] === o.id} onChange={() => put(k.id, o.id)} /><span><b>{o.label}</b><small className={o.home}>{o.fresh ? "You only know to ask because of a paper. " : ""}At home: {LEVEL[o.home]}</small></span></label>)}
        <label><input type="radio" name={k.id} checked={!draft[k.id]} onChange={() => put(k.id, null)} /><span><b>Leave it out</b></span></label>
      </div></fieldset></li>)}</ol>
      <section className="sheetlet quiet"><h2>In your own words</h2><p>Write what you want to propose, and the chair will tell you which of these points it touches.</p>
        <textarea rows={3} maxLength={2000} value={words} aria-label="Your proposal in your own words" onChange={(e) => { setWords(e.target.value); setRead(null); }} placeholder="Ardevan takes five years to fill the dam. In a drought it lets 450 through." />
        <div className="moves"><button className="btn line" disabled={words.trim().length < 3} onClick={() => void reading()}>Ask the chair</button></div>
        {read && (Object.keys(read).length ? <div className="chair"><p>The chair reads that as:</p><ul className="plainlist">{Object.entries(read).map(([k, o]) => { const c = v.clauses.find((x) => x.id === k)!; return <li key={k}><b>{c.title}.</b> {c.options.find((x) => x.id === o)!.label}</li>; })}</ul><button className="btn line" onClick={() => { set((x) => ({ ...x, ...read })); setRead(null); setWords(""); }}>Yes, put that in</button></div> : <div className="chair"><p>The chair can't find any of that on the table. It can go in as a statement at the end. It won't bind anyone.</p><button className="btn line" onClick={() => { onCrisis(id, (c) => ({ ...c, note: words.trim().slice(0, 300) })); setRead(null); setWords(""); }}>Put it in as a statement</button></div>)}
        {mine.note && <p className="chair">Statement at the end: &quot;{mine.note}&quot; <button className="btn text" onClick={() => onCrisis(id, (c) => ({ ...c, note: "" }))}>Take it out</button></p>}
      </section>
      <details className="background"><summary>Papers that this rests on ({mine.cites.length})</summary><p className="caption">Up to six. Everyone who gets the draft gets to read them. If one of them's wrong, it's your name on it.</p><div className="rests">{v.papers.map((p) => <label key={p.id}><input type="checkbox" checked={mine.cites.includes(p.id)} disabled={!mine.cites.includes(p.id) && mine.cites.length >= 6} onChange={() => onCrisis(id, (c) => ({ ...c, cites: c.cites.includes(p.id) ? c.cites.filter((x) => x !== p.id) : [...c.cites, p.id] }))} /><span>{p.name}<small>{p.standing === "contradicted" ? "Contradicted by something you've got" : p.from}</small></span></label>)}</div></details>
      {broken.map((p) => <p key={p.to + p.clause} className="nope">This breaks your word to {nameOf(d, p.to)} on {v.clauses.find((k) => k.id === p.clause)?.short}.</p>)}
      <div className="moves"><button className="btn gold" disabled={busy || size < 2 || v.moves < 1 || !!same} onClick={() => void send()}>{same ? "They've seen this one" : v.moves < 1 ? (v.summit ? "The chair won't take another draft" : "Out of time today") : v.summit ? "Put it to the room" : "Send it round"}</button><p className="small">{size < 2 ? "You need at least two points in it." : `${size} of ${v.clauses.length} points settled.`}</p></div>
    </div>
  );
}

function Verdicts({ d, v, last, take, draft }: Pick<Room, "d" | "v"> & { last: Tabled; take: (k: string, o: string) => void; draft: Deal }) {
  const yes = last.verdicts.filter((x) => x.signs).length;
  const rows = v.clauses.filter((k) => last.deal[k.id]);
  return (
    <section className="verdicts"><h3>{yes === last.verdicts.length ? "They'd all sign it" : yes ? `${yes === 1 ? "One of them" : "Two of them"} would sign it` : "Nobody would sign it yet"}</h3>
      <div className="scroll"><table><thead><tr><th>Your last draft</th>{last.verdicts.map((x) => <th key={x.seat}>{nameOf(d, x.seat)}</th>)}</tr></thead>
        <tbody>{rows.map((k) => <tr key={k.id}><th scope="row">{k.title}<small>{k.options.find((o) => o.id === last.deal[k.id])!.label}</small></th>{last.verdicts.map((x) => { const l = x.levels[k.id]!; return <td key={x.seat} className={l}><span aria-hidden="true">{SIGN[l]}</span> {LEVEL[l]}</td>; })}</tr>)}</tbody></table></div>
      <ul className="spoken">{last.verdicts.map((x) => { const wants = x.counters.map((w) => { const k = v.clauses.find((c) => c.id === w.clause)!; return { ...w, k, o: k.options.find((y) => y.id === w.option)! }; }); return (
        <li key={x.seat} className={x.signs ? "yes" : x.near ? "half" : "no"}><p><b>{seatIn(d, x.seat).envoy.name}.</b> {x.line}{wants.map((w, i) => <span key={w.clause}> {i ? "Or on" : "On"} {w.k.short}, try {w.o.spoken}. {w.enough ? "Do that and we'd sign." : i ? "" : "It'd be a start."}</span>)}</p>
          {wants.some((w) => draft[w.clause] !== w.option) && <div className="gives">{wants.filter((w) => draft[w.clause] !== w.option).map((w) => <button key={w.clause} className="btn line" onClick={() => take(w.clause, w.option)}>Put in {w.o.spoken}</button>)}</div>}</li>); })}</ul>
    </section>
  );
}
