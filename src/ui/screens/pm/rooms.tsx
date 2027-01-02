"use client";
import { useState } from "react";
import type { BillView, TalksView } from "../../../server/pm";
import { Choice, plural } from "../../parts";
import { play } from "../../sound";
import { Chips, type Office } from "./common";

export function Table({ t, offer, busy }: { t: TalksView; offer: (terms: Record<string, string>) => Promise<unknown>; busy: boolean }) {
  const [terms, set] = useState<Record<string, string>>(() => Object.fromEntries(t.terms.map((k) => [k.id, t.chosen[k.id] ?? k.options[0]!.id])));
  const [open, setOpen] = useState(!!t.said);
  return (
    <section className="letter table" aria-label={t.title}>
      <h2>{t.title}</h2><p>{t.intro}</p>
      {t.said && <p className="reply" role="status">{t.said}</p>}
      {open ? <>
        {t.terms.map((k) => { const o = k.options.find((x) => x.id === terms[k.id])!; return <div key={k.id} className="term"><Choice label={k.label} value={terms[k.id]!} onChange={(v) => set({ ...terms, [k.id]: v })} options={k.options.map((x) => [x.id, x.label] as const)} />{o.chips.length > 0 && <Chips chips={o.chips} />}</div>; })}
        <div className="moves"><button className="btn gold" disabled={busy} onClick={() => { void offer(terms); play("page"); }}>Put it to them</button><p className="small">{t.rounds === 1 ? "This is the last time that they'll listen." : `They'll listen ${plural(t.rounds, "more time")}.`}</p></div>
      </> : <div className="answers"><button onClick={() => setOpen(true)}>Sit down with them</button></div>}
    </section>
  );
}

/* ---- parliament ---- */
/** The chamber as an arc of seats, in the order that they'd sit. One dot stands for several. */
function Arc({ pack, chamber, by }: { pack: Office["pack"]; chamber: 0 | 1; by?: { bloc: string; ayes: number; noes: number }[] }) {
  const total = pack.blocs.reduce((n, b) => n + b.seats[chamber], 0);
  const per = Math.ceil(total / 180);
  const dots = pack.blocs.flatMap((b) => { const v = by?.find((x) => x.bloc === b.id); const n = Math.round(b.seats[chamber] / per); const a = v ? Math.round(v.ayes / per) : 0, no = v ? Math.round(v.noes / per) : 0; return Array.from({ length: n }, (_, i) => (v ? (i < a ? "aye" : i >= n - no ? "no" : "out") : b.yours ? "yours" : "theirs")); });
  const rows = 6; const spots: [number, number, number][] = [];
  const len = Array.from({ length: rows }, (_, r) => 60 + r * 15); const all = len.reduce((a, b) => a + b, 0);
  let left = dots.length;
  len.forEach((r, k) => { const n = k === rows - 1 ? left : Math.round((dots.length * r) / all); left -= n; for (let i = 0; i < n; i++) { const t = Math.PI * (1 - i / Math.max(1, n - 1)); spots.push([150 + r * Math.cos(t), 145 - r * Math.sin(t), t]); } });
  spots.sort((a, b) => b[2] - a[2]);
  return <svg className="arc" viewBox="0 0 300 152" aria-hidden="true">{spots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.900" className={dots[i]} />)}</svg>;
}
export function House({ pack, view, act, busy, find }: Office & { find: () => void }) {
  const live = view.bills.filter((b) => typeof b.stage === "number"), past = view.bills.filter((b) => typeof b.stage !== "number");
  return (
    <div>
      <h2>Parliament</h2>
      {live.length === 0 && <><div className="benches"><Arc pack={pack} chamber={0} /><p className="caption">The {pack.lower}.</p></div><button className="btn line" onClick={find}>Find something to bring in</button></>}
      {live.map((b) => <Bill key={b.measure} b={b} {...{ pack, view, act, busy }} />)}
      <h3>Who's who in the {pack.lower}</h3>
      <ul className="blocs">{pack.blocs.map((b) => { const w = view.blocs[b.id]!; return <li key={b.id}><span><b>{b.name}</b>{b.yours ? "" : w > 66 ? "Friendly" : w > 52 ? "Open to you" : w > 40 ? "Cool" : w > 25 ? "Against you" : "Would like you gone"}</span><span className="fig">{b.seats[0]}</span></li>; })}</ul>
      {past.length > 0 && <><h3>Settled</h3><ul className="plain">{[...past].reverse().map((b) => <li key={`${b.measure}${b.since}`}><div><b>{b.title}</b><span>{b.stage === "law" ? "Law" : "Lost"}. {b.votes.map((v) => `${v.chamber ? pack.upper : pack.lower} ${v.ayes} to ${v.noes}`).join(", ")}</span></div></li>)}</ul></>}
    </div>
  );
}
function Bill({ b, pack, act, busy }: Omit<Office, "view"> & { b: BillView; view: Office["view"] }) {
  const p = pack.papers.find((x) => x.id === b.measure)!;
  const give = p.give.filter((g) => !b.given.includes(g.id));
  const close = b.count && Math.abs(b.count.ayes - b.count.noes) < 25;
  return (
    <section className="letter bill"><h3>{b.title}</h3>
      {b.held > 0 ? <p>The {pack.upper} threw it out. It becomes law without them in {plural(b.held, "month")}.</p> : <>
        <div className="benches"><Arc pack={pack} chamber={b.stage === 1 ? 1 : 0} by={b.count?.by} /><p className="count"><b className="fig">{b.count?.ayes}</b> ayes, <b className="fig">{b.count?.noes}</b> noes, by the whips' count</p><p className="caption">{b.house}, at the end of this month. {b.count?.need} {close ? "It's close enough that a bad lunch could settle it." : ""}</p></div>
        {(give.length > 0 || b.given.length > 0) && <div className="gives"><p className="caption">What you could give them for it</p>{b.given.map((g) => <p key={g} className="given">Agreed: {p.give.find((x) => x.id === g)!.text}</p>)}{give.map((g) => <button key={g.id} className="btn line" disabled={busy} onClick={() => void act({ t: "give", measure: b.measure, concession: g.id })}>{g.text}<small>for {pack.blocs.find((x) => x.id === g.to)!.name}</small></button>)}</div>}
      </>}
    </section>
  );
}

/* ---- abroad ---- */
const SIDES = [["trade", "Trade"], ["trust", "Trust"], ["security", "Security"]] as const;
export function World({ pack, view, paper }: Office & { paper: (p: string) => void }) {
  const abroad = pack.papers.filter((p) => [...p.chips, ...p.options.flatMap((o) => o.chips)].some((c) => pack.countries.some((k) => /more (trade|trust|security)/i.test(c.text) && c.text.includes(k.name.replace(/^(United States|Gulf states|The Gulf states)$/, "the")))) || p.dept === "external");
  return (
    <div>
      <h2>Abroad</h2>
      <ul className="nations">{pack.countries.map((c) => { const v = view.countries.find((x) => x.id === c.id)!; return (
        <li key={c.id}><h3>{c.name}</h3><p>{c.about}</p><dl>{SIDES.map(([k, name]) => { const s = v.sides[k]; const d = s.now - s.was; return <div key={k}><dt>{name}</dt><dd><i aria-hidden="true"><u style={{ width: `${s.now}%` }} /><s style={{ left: `${s.was}%` }} /></i><span className={Math.abs(d) < 1.5 ? "" : d > 0 ? "better" : "worse"}>{Math.abs(d) < 1.5 ? "as it was" : d > 0 ? "better" : "worse"}</span></dd></div>; })}</dl>{v.why.length > 0 && SIDES.some(([k]) => Math.abs(v.sides[k].now - v.sides[k].was) >= 1.5) && <p className="caption">Because of: {v.why.join(", ")}.</p>}</li>); })}</ul>
      {abroad.length > 0 && <><h3>Papers that would change this</h3><ul className="paperlist">{abroad.map((p) => <li key={p.id} className={view.papers[p.id]!.no ? "shut" : ""}><button onClick={() => paper(p.id)}><b>{p.title}</b>{view.papers[p.id]!.no && <em>{view.papers[p.id]!.no}</em>}</button></li>)}</ul></>}
    </div>
  );
}
