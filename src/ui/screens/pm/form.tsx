"use client";
/** Before the first morning: how long, what you want to be judged by, and who sits round the table. */
import { useState } from "react";
import type { Shocks } from "../../../engine/pm";
import type { Pack } from "../../../server/pm";
import { Choice } from "../../parts";
import { play } from "../../sound";
import { useMemory } from "../../store";
import { dateOf, type Forming } from "./common";

export function Form({ pack, begin, busy, error }: { pack: Pack; begin: (f: Forming) => void; busy: boolean; error: string | null }) {
  const m = useMemory();
  const [step, setStep] = useState(0);
  const [f, set] = useState<Forming>({ length: 24, aims: [], cabinet: Object.fromEntries(pack.posts.map((p) => [p.id, p.people[0]!.id])), shocks: "history", name: m.name });
  const go = (n: number) => { setStep(n); play("page"); window.scrollTo(0, 0); };
  const aim = (id: string) => set((x) => ({ ...x, aims: x.aims.includes(id) ? x.aims.filter((a) => a !== id) : x.aims.length < 3 ? [...x.aims, id] : x.aims }));
  return (
    <div className="forming">
      <p className="where">{pack.country}, {dateOf(pack, 0)}</p>
      {step === 0 && <>
        <h1>{pack.title}</h1>
        <div className="says">{pack.situation.map((p) => <p key={p}>{p}</p>)}</div>
        <div className="setup">
          <div className="choice"><label htmlFor="pm-name">Your name</label><input id="pm-name" maxLength={40} value={f.name} onChange={(e) => set({ ...f, name: e.target.value })} placeholder="They'll need it for the door" /></div>
          <Choice label="How long you've got" value={f.length} onChange={(length) => set({ ...f, length })} options={pack.lengths} help={f.length === 60 ? "Sixty months. An hour and a half or so, and it saves as you go." : f.length === 24 ? "About forty minutes." : "About twenty minutes. Most of what you do won't have landed yet."} />
          <div className="wide"><Choice<Shocks> label="What the world throws at you" value={f.shocks} onChange={(shocks) => set({ ...f, shocks })} options={[["history", "What really happened, when it happened"], ["shuffled", "The same things, in a different order"], ["calm", "A quiet world"]]} help={f.shocks === "calm" ? "Only what follows from your own decisions." : f.shocks === "shuffled" ? "Knowing the history won't save you." : "If you know the period you'll see some of it coming, which won't always help."} /></div>
        </div>
        <div className="moves"><button className="btn gold" onClick={() => go(1)}>Next: what you're for</button></div>
      </>}
      {step === 1 && <>
        <h1>What do you want to be judged by?</h1>
        <p className="lead">Pick three. You can't have them all, and some of them don't get on with each other.</p>
        <div className="aims">{pack.aims.map((a) => <label key={a.id}><input type="checkbox" checked={f.aims.includes(a.id)} disabled={!f.aims.includes(a.id) && f.aims.length === 3} onChange={() => aim(a.id)} /><span>{a.text}</span></label>)}</div>
        <div className="moves"><button className="btn gold" disabled={f.aims.length !== 3} onClick={() => go(2)}>{f.aims.length === 3 ? "Next: your cabinet" : f.aims.length ? `${f.aims.length} of 3` : "Pick three"}</button><button className="btn text" onClick={() => go(0)}>Back</button></div>
      </>}
      {step === 2 && <>
        <h1>Who do you want round the table?</h1>
        <p className="lead">They'll tell you what they think, they'll be right some of the time, and if you overrule one of them too often you'll get a letter.</p>
        {pack.posts.map((p) => <fieldset key={p.id} className="posts"><legend>{p.name}</legend><div>{p.people.map((x) => <label key={x.id}><input type="radio" name={p.id} checked={f.cabinet[p.id] === x.id} onChange={() => set({ ...f, cabinet: { ...f.cabinet, [p.id]: x.id } })} /><span><b>{x.name}</b>{x.about}<em>{x.note}</em></span></label>)}</div></fieldset>)}
        {error && <p className="trouble" role="alert">{error}</p>}
        <div className="moves"><button className="btn gold" disabled={busy} onClick={() => { play("right"); begin(f); }}>Take office</button><button className="btn text" onClick={() => go(1)}>Back</button></div>
        <p className="small">{pack.oath}</p>
      </>}
      <details className="method"><summary>Where the figures come from, and how good the model is</summary>
        <p>We gave the model the decisions that were really taken, month by month, and compared what it said with what happened. It's built to get the direction and the rough size right. It can't forecast anything.</p>
        <div className="scroll"><table><thead><tr><th>Reading</th><th>What happened</th><th>The model</th></tr></thead><tbody>{pack.check.map((c) => <tr key={c.label}><td><a href={c.source.url} target="_blank" rel="noreferrer">{c.label}</a></td><td className="fig">{c.was.toFixed(1)}</td><td className="fig">{c.got.toFixed(1)}</td></tr>)}</tbody></table></div>
        <p>How much each decision does is our own judgement, set so that those figures come out about right. Nobody else has checked it yet.</p>
        <ul className="source-list">{pack.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.title}</a></li>)}</ul>
      </details>
    </div>
  );
}
