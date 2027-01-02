"use client";
/** Before the first morning: who you are, what you're promising, and who sits round the table. */
import { useRef, useState } from "react";
import type { Level, Shocks } from "../../../engine/pm";
import type { Pack } from "../../../server/pm";
import { Dresser } from "../../people/dresser";
import { Person } from "../../people/person";
import { Choice } from "../../parts";
import { Go } from "../../platform";
import { play } from "../../sound";
import { useMemory } from "../../store";
import { lookOf } from "./cabinet";
import { dateOf, type Forming } from "./common";

const LEVELS: [Level, string, string, "glad" | "calm" | "furious"][] = [["kind", "Kind", "Four big decisions a month.", "glad"], ["fair", "Fair", "Three a month.", "calm"], ["unkind", "Unkind", "Two a month, and nobody tells you what a paper will do.", "furious"]];
export function Form({ pack, begin, busy, error }: { pack: Pack; begin: (f: Forming) => void; busy: boolean; error: string | null }) {
  const m = useMemory();
  const [step, setStep] = useState(0);
  const [f, set] = useState<Forming>({ length: 24, aims: [], cabinet: Object.fromEntries(pack.posts.map((p) => [p.id, p.people[0]!.id])), shocks: "history", level: "fair", name: m.name });
  const real = useRef<HTMLDialogElement>(null);
  const go = (n: number) => { setStep(n); play("page"); window.scrollTo(0, 0); };
  const aim = (id: string) => set((x) => ({ ...x, aims: x.aims.includes(id) ? x.aims.filter((a) => a !== id) : x.aims.length < 3 ? [...x.aims, id] : x.aims }));
  return (
    <div className="forming">
      <ol className="before" aria-label="Before you start">{["You", "Your promises", "Your cabinet"].map((s, i) => <li key={s} className={i === step ? "now" : i < step ? "past" : ""} aria-current={i === step ? "step" : undefined}>{s}</li>)}</ol>
      {step === 0 && <>
        <h1>{pack.office}</h1>
        <div className="card-big"><Dresser /><div className="nameplate"><label htmlFor="pm-name">Your name</label><input id="pm-name" maxLength={40} value={f.name} onChange={(e) => set({ ...f, name: e.target.value })} placeholder="For the door" /></div></div>
        <div className="moves"><button className="chunky" onClick={() => go(1)}>Next</button><Go to="/prime-minister" className="btn text">Back</Go></div>
      </>}
      {step === 1 && <>
        <h1>Promise three things</h1>
        <div className="aims">{pack.aims.map((a) => <label key={a.id}><input type="checkbox" checked={f.aims.includes(a.id)} disabled={!f.aims.includes(a.id) && f.aims.length === 3} onChange={() => aim(a.id)} /><span>{a.text}</span></label>)}</div>
        <div className="card-big setup"><Choice label="How long" value={f.length} onChange={(length) => set({ ...f, length })} options={pack.lengths} /><Choice<Shocks> label="The world" value={f.shocks} onChange={(shocks) => set({ ...f, shocks })} options={[["history", pack.check.length ? "As it happened" : "The usual luck"], ["shuffled", "Shuffled"], ["calm", "Quiet"]]} /></div>
        <fieldset className="weeks across"><legend>How kind are people going to be?</legend>{LEVELS.map(([id, name, what, face]) => <label key={id}><input type="radio" name="level" checked={f.level === id} onChange={() => { set({ ...f, level: id }); play("page"); }} /><span><Person look={lookOf(pack.posts[0]!.people[0]!.id)} mood={face} crop="bust" /><b>{name}</b><small>{what}</small></span></label>)}</fieldset>
        <div className="moves"><button className="chunky" disabled={f.aims.length !== 3} onClick={() => go(2)}>{f.aims.length === 3 ? "Next" : `${f.aims.length} of 3`}</button><button className="btn text" onClick={() => go(0)}>Back</button></div>
      </>}
      {step === 2 && <>
        <h1>Pick your cabinet</h1>
        {pack.posts.map((p) => <fieldset key={p.id} className="lineup"><legend>{p.name}</legend><div>{p.people.map((x, i) => { const on = f.cabinet[p.id] === x.id; return <label key={x.id}><input type="radio" name={p.id} checked={on} onChange={() => { set({ ...f, cabinet: { ...f.cabinet, [p.id]: x.id } }); play("page"); }} /><span><Person look={lookOf(x.id)} mood={on ? "glad" : "calm"} flip={i === 2} /><b>{x.name}</b><small>{x.about}</small><em>{x.note}</em></span></label>; })}</div></fieldset>)}
        {error && <p className="trouble" role="alert">{error}</p>}
        <div className="moves"><button className="chunky" disabled={busy} onClick={() => { play("stamp"); begin(f); }}>Take office</button><button className="btn text" onClick={() => go(1)}>Back</button></div>
      </>}
      {pack.check.length > 0 && <p className="leave"><button className="btn text" onClick={() => real.current?.showModal()}>{dateOf(pack, 0)}: the real figures</button></p>}
      <dialog ref={real} className="gaugebox" aria-label="The real figures" onClick={(e) => { if (e.target === real.current) real.current.close(); }}>
        <header><h2>The real figures</h2><button className="btn text" onClick={() => real.current?.close()}>Close</button></header>
        <p>These are the real decisions put through the game, next to what happened.</p>
        <div className="scroll method"><table><thead><tr><th>Reading</th><th>What happened</th><th>The game</th></tr></thead><tbody>{pack.check.map((c) => <tr key={c.label}><td><a href={c.source.url} target="_blank" rel="noreferrer">{c.label}</a></td><td className="fig">{c.was.toFixed(1)}</td><td className="fig">{c.got.toFixed(1)}</td></tr>)}</tbody></table></div>
        <ul className="source-list">{pack.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.title}</a></li>)}</ul>
      </dialog>
    </div>
  );
}
