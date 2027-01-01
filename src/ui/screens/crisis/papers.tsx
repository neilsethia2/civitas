"use client";
import { useState } from "react";
import type { PaperHeld } from "../../../server/crisis";
import { play } from "../../sound";
import { nameOf, type Room } from "./common";

const RECORD = { reliable: "Usually right", mixed: "Has been wrong before", unknown: "Nobody knows them" } as const;
const STAND = { confirmed: "Confirmed", contradicted: "Contradicted", unconfirmed: "Unconfirmed" } as const;
export const Ratings = ({ p }: { p: PaperHeld }) => <p className="ratings"><span>Source: {RECORD[p.record]}</span><span className={p.standing}>{STAND[p.standing]}</span></p>;

export function Papers({ d, v, act, busy, talk }: Room & { talk: (s: string) => void }) {
  const [open, setOpen] = useState<string | null>(null);
  const [beside, setBeside] = useState<string | null>(null);
  const [told, setTold] = useState<string | null>(null);
  const p = v.papers.find((x) => x.id === open), q = v.papers.find((x) => x.id === beside);
  const compare = async () => { if (!p || !q) return; const r = await act({ t: "flag", a: p.id, b: q.id }); const f = r?.flags.at(-1); if (r && !r.say && f) { setTold(f.why ?? "Your analysts have read them both twice. They don't disagree."); play(f.why ? "right" : "page"); } };
  const done = p && q && v.flags.find((f) => (f.a === p.id && f.b === q.id) || (f.a === q.id && f.b === p.id));
  if (p) return (
    <div className="reading">
      <div className="moves tight"><button className="btn text" onClick={() => { setOpen(null); setBeside(null); setTold(null); }}>All papers</button>
        <div className="day"><label htmlFor="beside">Put it beside</label><select id="beside" value={beside ?? ""} onChange={(e) => { setBeside(e.target.value || null); setTold(null); }}><option value="">nothing</option>{v.papers.filter((x) => x.id !== p.id).map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select></div></div>
      {q && <div className="beside">{told ?? done?.why ?? (done ? "You've looked at these two. They don't disagree." : "Can both of these be true?")}{!done && !told && <button className="btn line" disabled={busy || !v.flagsLeft} onClick={() => void compare()}>{v.flagsLeft ? "They can't both be right" : "No more comparing"}</button>}{told && v.inquiries.length > 0 && done?.why && <button className="btn line" onClick={() => { setOpen(null); setBeside(null); setTold(null); }}>See who you could ask</button>}</div>}
      <div className={q ? "sidebyside" : ""}><Sheet p={p} />{q && <Sheet p={q} />}</div>
      <div className="gives"><p className="caption">Show it to somebody{p.shown.length ? `. Seen by ${p.shown.map((s) => nameOf(d, s)).join(" and ")}` : ""}</p>{d.seats.filter((s) => s.id !== v.seat).map((s) => <button key={s.id} className="btn line" onClick={() => talk(s.id)}>Go to {s.envoy.name}</button>)}</div>
    </div>
  );
  return (
    <div>
      <h2 className="room-title">Papers</h2><p className="caption">Everything that your government holds. Two things are marked on each one: what its source is usually like, and if anything else you've got bears it out. A good source can still be wrong.</p>
      <ul className="paperlist crisispapers">{[...v.papers].reverse().map((x) => <li key={x.id}><button onClick={() => setOpen(x.id)}><b>{x.name}{x.round === v.round && v.round > 1 && <i>new</i>}</b><span>{x.from}. {x.date}</span><em className={x.standing}>{STAND[x.standing]}</em></button></li>)}</ul>
      {!v.summit && <section className="sheetlet quiet"><h2>Ask somebody</h2><p>It takes up some of your day, and you'll hear back tomorrow.{v.waiting ? ` You're waiting for ${v.waiting === 1 ? "an answer" : `${v.waiting} answers`}.` : ""}</p>
        {v.inquiries.length ? <ul className="plain">{v.inquiries.map((i) => <li key={i.id}><button disabled={busy || v.moves < 1} onClick={() => { void act({ t: "ask", id: i.id }); play("page"); }}><b>{i.what}</b><span>{i.to}</span></button></li>)}</ul> : <p>You can't think of anybody else to ask. It may help to put two papers side by side.</p>}</section>}
    </div>
  );
}
export function Sheet({ p }: { p: PaperHeld }) {
  return (
    <article className={`cpaper ${p.look}`}>
      <header><p>{p.from}</p><h2>{p.name}</h2><p>{p.date}</p></header>
      <Ratings p={p} />
      {p.look === "picture" && <Snap />}
      {p.table && <div className="scroll"><table><thead><tr>{p.table.head.map((h) => <th key={h}>{h}</th>)}</tr></thead><tbody>{p.table.rows.map((r) => <tr key={r.join()}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody></table></div>}
      {p.body.map((b) => <p key={b}>{b}</p>)}
    </article>
  );
}
/** There's no photograph, so there's an honest gap where one was. */
const Snap = () => <p className="snap">The pictures are with your analysts. Their note is below.</p>;
