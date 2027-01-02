"use client";
/** The timeline and the report. */
import { useLayoutEffect, useRef, useState } from "react";
import type { Finding } from "../../../engine/detective";
import { longDate } from "../../parts";
import { play } from "../../sound";
import { ENDS, onDesk, passageOf, type Night } from "./common";

export function Timeline({ id, open }: Night) {
  const { view, desk } = open;
  const placed = [...desk.line].filter((l) => passageOf(view, desk, l.at)).sort((a, b) => a.on.localeCompare(b.on));
  const loose = desk.pins.filter((p) => !desk.line.some((l) => l.at === p));
  const put = (at: string, on: string) => onDesk(id, (d) => ({ ...d, line: on ? [...d.line.filter((l) => l.at !== at), { at, on }] : d.line.filter((l) => l.at !== at) }));
  const days = [...new Set(placed.map((l) => l.on))];
  const fights = (at: string) => desk.links.some((l) => l.as === "clashes" && (l.a === at || l.b === at) && placed.some((x) => x.at === (l.a === at ? l.b : l.a)));
  return (
    <div>
      <h2>What happened when</h2>
      <p className="caption">Give a passage the day on which the thing it describes happened. That isn't always the date on the paper.</p>
      {days.length > 0 && <ol className="days">{days.map((day) => <li key={day}><h3>{longDate(day)}</h3>{placed.filter((l) => l.on === day).map((l) => { const p = passageOf(view, desk, l.at)!; return <div key={l.at}><p>{p.text}</p><p className="caption">{p.where}{fights(l.at) && <em> You've marked this as clashing with something else here.</em>}</p><button className="btn text" onClick={() => put(l.at, "")}>Take it off</button></div>; })}</li>)}</ol>}
      <h3>{loose.length ? "Pinned, and not placed" : days.length ? "Everything that you've pinned is on here." : "Pin something up first, and it'll be waiting here."}</h3>
      <ul className="undated">{loose.map((at) => { const p = passageOf(view, desk, at); return p && <li key={at}><p>{p.text}</p><p className="caption">{p.where}</p><DayPicker label={`The day for: ${p.text.slice(0, 60)}`} span={view.span} onSet={(on) => { put(at, on); play("page"); }} /></li>; })}</ul>
    </div>
  );
}
/** A day and a month, typed or chosen. The year follows from the case. */
function DayPicker({ span, onSet, label }: { span: [string, string]; onSet: (on: string) => void; label: string }) {
  const [v, set] = useState("");
  const ok = v >= span[0] && v <= span[1];
  return <div className="day"><input type="date" aria-label={label} min={span[0]} max={span[1]} value={v} onChange={(e) => set(e.target.value)} /><button className="btn line" disabled={!ok} onClick={() => onSet(v)}>Put it there</button>{v && !ok && <span className="caption">This file runs from {longDate(span[0])} to {longDate(span[1])}.</span>}</div>;
}

function Area({ id, label, value, onChange, hint }: { id: string; label: string; value: string; onChange: (v: string) => void; hint: string }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  useLayoutEffect(() => { const t = ref.current; if (t) { t.style.height = "auto"; t.style.height = `${t.scrollHeight + 2}px`; } }, [value]);
  return <div className="area"><label htmlFor={id}>{label}</label><textarea id={id} ref={ref} rows={3} maxLength={3000} value={value} onChange={(e) => onChange(e.target.value)} placeholder={hint} /></div>;
}

const EMPTY = (allegation: string): Finding => ({ allegation, is: null, why: "", cites: [] });
export function ReportDesk({ id, open, act, busy }: Night) {
  const { view, desk } = open;
  const [sure, setSure] = useState(false);
  const of = (a: string) => desk.findings.find((f) => f.allegation === a) ?? EMPTY(a);
  const set = (a: string, d: Partial<Finding>) => onDesk(id, (x) => ({ ...x, findings: [...x.findings.filter((f) => f.allegation !== a), { ...(x.findings.find((f) => f.allegation === a) ?? EMPTY(a)), ...d }] }));
  const has = new Set(view.papers.flatMap((p) => p.body.map((_b, i) => `${p.id}.${i + 1}`)).concat(view.answers.filter((a) => !a.shut).map((a) => a.id)));
  const keep = (x: string) => has.has(x);
  const undecided = view.allegations.filter((a) => !of(a.id).is).length;
  const thin = [
    undecided > 0 && (undecided === 1 ? "There's an allegation that you haven't reached a view on." : `There are ${undecided} allegations that you haven't reached a view on.`),
    view.allegations.some((a) => of(a.id).is && of(a.id).cites.length < 2) && "One of your conclusions is resting on almost nothing. Tick the passages that it depends on.",
    !desk.links.some((l) => l.as === "clashes") && "You haven't marked any two passages as clashing. There's nearly always something.",
    desk.pins.filter((p) => desk.sorted[p]).length < 5 && "You've hardly sorted anything into what's established and what's only claimed.",
    desk.line.length < 3 && "There's very little on your timeline.",
    Object.values(desk.tags).filter((t) => t.firsthand !== null && t.official !== null).length < view.papers.length * 0.6 && "You haven't said what sort of source most of the papers are.",
    (!desk.others.trim() || !desk.gaps.trim()) && "You haven't said what else could explain it, or what you still don't know.",
    view.daysLeft > 1 && `You've ${view.daysLeft} days that you haven't used.`,
  ].filter((x): x is string => !!x);
  const file = async () => {
    const v = await act({ t: "file", report: {
      tags: desk.tags, sorted: Object.fromEntries(Object.entries(desk.sorted).filter(([k]) => keep(k))), links: desk.links.filter((l) => keep(l.a) && keep(l.b)), line: desk.line.filter((l) => keep(l.at)),
      findings: view.allegations.map((a) => ({ ...of(a.id), cites: of(a.id).cites.filter(keep) })), others: desk.others, gaps: desk.gaps,
    } });
    if (v?.result) { play("right"); window.scrollTo(0, 0); }
    setSure(false);
  };
  return (
    <div>
      <h2>Your report</h2>
      <p className="caption">Say what you can show. Leave out what you can't.</p>
      {view.allegations.map((a) => { const f = of(a.id); return (
        <section key={a.id} className="part"><h3>{a.text}</h3><p className="help">{a.by} says so.</p>
          <fieldset className="ends"><legend className="sr">Your conclusion</legend>{ENDS.map(([e, name, what]) => <label key={e}><input type="radio" name={`end-${a.id}`} checked={f.is === e} onChange={() => set(a.id, { is: e })} /><span><b>{name}</b>{what}</span></label>)}</fieldset>
          <Area id={`why-${a.id}`} label="Why" value={f.why} onChange={(why) => set(a.id, { why })} hint="In a few sentences, as you'd put it to somebody who hasn't read the folder." />
          <fieldset className="rests"><legend>It rests on</legend>{desk.pins.length ? <div>{desk.pins.map((at) => { const p = passageOf(view, desk, at); return p && <label key={at}><input type="checkbox" checked={f.cites.includes(at)} onChange={() => set(a.id, { cites: f.cites.includes(at) ? f.cites.filter((x) => x !== at) : [...f.cites, at] })} /><span>{p.text.length > 96 ? `${p.text.slice(0, 92).trimEnd()}...` : p.text}<small>{p.where}</small></span></label>; })}</div> : <p className="empty">Pin up some passages and you can choose from them here.</p>}</fieldset>
        </section>); })}
      <section className="part"><h3>What else could explain it?</h3><Area id="others" label="Other explanations" value={desk.others} onChange={(others) => onDesk(id, (d) => ({ ...d, others }))} hint="If the worst version isn't true, what is?" /></section>
      <section className="part"><h3>What don't you know?</h3><Area id="gaps" label="What you'd still want to find out" value={desk.gaps} onChange={(gaps) => onDesk(id, (d) => ({ ...d, gaps }))} hint="Who would you ask next? What paper ought to exist?" /></section>
      <section className="part">
        {view.level !== "bad" && thin.length > 0 && <><h3>Before you file it</h3><ul className="thin">{thin.map((t) => <li key={t}>{t}</li>)}</ul></>}
        {sure ? <p className="sure">You can't change it afterwards. <button className="btn gold" disabled={busy} onClick={() => void file()}>File it</button><button className="btn text" onClick={() => setSure(false)}>Not yet</button></p>
          : <button className="btn gold" disabled={busy || undecided === view.allegations.length} onClick={() => setSure(true)}>File the report</button>}
      </section>
    </div>
  );
}
