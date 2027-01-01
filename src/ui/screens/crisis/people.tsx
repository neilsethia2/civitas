"use client";
import { useEffect, useRef, useState } from "react";
import { play } from "../../sound";
import { nameOf, seatIn, warmth, type Room } from "./common";

export function People({ d, v, act, busy, who, setWho }: Room & { who: string; setWho: (s: string) => void }) {
  const s = seatIn(d, who);
  const [text, setText] = useState("");
  const [show, setShow] = useState("");
  const end = useRef<HTMLDivElement>(null);
  const talks = v.talks.filter((t) => t.to === who);
  const count = talks.length;
  useEffect(() => { if (count) end.current?.scrollIntoView({ block: "nearest" }); }, [count, who]);
  const last = talks.at(-1);
  const heard = last?.round === v.round && last.heard?.option ? last.heard : null;
  const given = v.promises.find((p) => p.to === who && p.clause === heard?.clause);
  const can = v.met.includes(who) || v.moves > 0;
  const send = async (words: string) => { if (words.trim().length < 2) return; const r = await act({ t: "say", to: who, text: words.trim(), ...(show ? { show } : {}) }); if (r && !r.say) { setText(""); setShow(""); play("page"); } };
  const k = heard ? v.clauses.find((x) => x.id === heard.clause) : null, o = k?.options.find((x) => x.id === heard!.option);
  const asked = new Set(talks.map((t) => t.heard?.clause));
  const ideas = v.alone ? [] : [...(talks.length ? [] : ["What do you need most?"]), ...v.clauses.filter((c) => !asked.has(c.id)).slice(0, 4).map((c) => `Where do you stand on ${c.short}?`), ...(talks.length ? ["What would you give in return?"] : [])];
  const said = v.promises.filter((p) => p.to === who);
  return (
    <div className="parley">
      <div className="whos" role="tablist" aria-label="Delegations">{d.seats.filter((x) => x.id !== v.seat).map((x) => <button key={x.id} role="tab" aria-selected={x.id === who} onClick={() => { setWho(x.id); setText(""); }}>{x.name}{v.met.includes(x.id) && <small>met today</small>}</button>)}</div>
      <header className="envoy"><h2>{s.envoy.name}</h2><p>{s.envoy.post}, {s.name}. {s.envoy.manner}</p><p className="caption">{warmth(v.mood[who]!.now)}.{v.out.includes(who) ? " They've told you what they were hiding." : ""}</p>{said.map((p) => { const c = v.clauses.find((x) => x.id === p.clause); return c && <p key={p.clause} className={`caption ${p.broken ? "worse" : ""}`}>{p.broken ? "You broke your word on" : "You've given your word on"} {c.short}: {c.options.find((x) => x.id === p.option)?.spoken ?? "something that's off the table"}.</p>; })}</header>
      <div className="transcript talk" aria-live="polite">{talks.length ? talks.map((t, i) => <div key={i}>{(i === 0 || talks[i - 1]!.round !== t.round) && <p className="when">{d.days[t.round === v.round && v.summit ? 6 : t.round - 1]}</p>}<div className="from-me"><p>{t.text}</p>{t.show && <small>You showed them: {v.papers.find((p) => p.id === t.show)?.name}</small>}</div><div className="from-them"><p>{t.reply}</p></div></div>) : <p className="caption">You haven't spoken yet. A meeting takes up one part of your day, and you can say several things in it.</p>}<div ref={end} /></div>
      {k && o && !given && <div className="vow"><p>Do you want to promise {s.name} that you'll stand behind {o.spoken}?</p><button className="btn line" disabled={busy} onClick={() => void act({ t: "promise", to: who, clause: k.id, option: o.id })}>Give your word</button></div>}
      {can ? <form className="saybox" onSubmit={(e) => { e.preventDefault(); void send(text); }}>
        <label htmlFor="say-it">What do you want to say to {s.envoy.name}?</label>
        <textarea id="say-it" rows={3} maxLength={400} value={text} onChange={(e) => setText(e.target.value)} placeholder="Would you accept five years, if there were some money in it?" onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void send(text); } }} />
        <div className="showing"><label htmlFor="show-it">Show them a paper</label><select id="show-it" value={show} onChange={(e) => setShow(e.target.value)}><option value="">Nothing</option>{v.papers.map((p) => <option key={p.id} value={p.id}>{p.name}{p.shown.includes(who) ? " (shown)" : ""}</option>)}</select><button className="btn gold" disabled={busy || text.trim().length < 2}>Say it</button></div>
        {ideas.length > 0 && <div className="tips">{ideas.map((i) => <button type="button" key={i} disabled={busy} onClick={() => void send(i)}>{i}</button>)}</div>}
      </form> : <p className="nope">You&apos;re out of time today. {s.envoy.name} will still be here tomorrow.</p>}
      <details className="background"><summary>About {nameOf(d, who)}</summary><p>{s.line}</p>{s.about.map((a) => <p key={a}>{a}</p>)}</details>
    </div>
  );
}
