"use client";
/** The office. A desk, the numbers, and the people who want something. */
import { useEffect, useRef, useState } from "react";
import type { Ind } from "../../../content/pm/types";
import { Go } from "../../platform";
import { useReady } from "../../store";
import { Chart, dateOf, mood, num, signed, usePacks, useTerm, type Office } from "./common";
import { Form } from "./form";
import { Report } from "./report";
import { InCabinet } from "./cabinet";

export function TermPage({ id }: { id: string }) {
  const { packs, error: listError } = usePacks();
  const { open, busy, error, begin, act } = useTerm(id);
  const ready = useReady();
  const [again, setAgain] = useState(false);
  const pack = packs?.find((p) => p.id === id);
  if (!ready || (!pack && !listError)) return <div className="wait"><span className="bone" /><span className="bone short" /></div>;
  if (!pack) return <div className="page"><h1>The office is shut</h1><p className="lead">{listError}</p><Go to="/prime-minister" className="btn gold">Back</Go></div>;
  if (!open || again) return <Form pack={pack} busy={busy} error={error} begin={async (f) => { if (await begin(f)) { setAgain(false); window.scrollTo(0, 0); } }} />;
  if (open.view.report) return <Report pack={pack} view={open.view} name={open.name} r={open.view.report} onAgain={() => { setAgain(true); window.scrollTo(0, 0); }} />;
  return <InCabinet pack={pack} view={open.view} act={act} busy={busy} error={error} name={open.name} id={id} />;
}

export function GaugeBox({ pack, view, id, close }: { pack: Office["pack"]; view: Office["view"]; id: Ind; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { const d = ref.current; if (d && !d.open) d.showModal(); }, []);
  const g = pack.gauges.find((x) => x.id === id)!;
  const v = view.gauges.find((x) => x.id === id)!;
  const big = Math.max(...v.made.map((m) => Math.abs(m.by)), 0.01);
  const flow = g.id === "reserves" || g.id === "debt" || g.id === "rupee";
  return (
    <dialog ref={ref} className="gaugebox" onClose={close} onClick={(e) => { if (e.target === ref.current) ref.current.close(); }} aria-label={g.name}>
      <header><h2>{g.name}</h2><button className="btn text" onClick={() => ref.current?.close()}>Close</button></header>
      <p>{g.about}</p>
      <Chart pack={pack} g={g} path={v.path} />
      <h3>{flow ? "How it got here" : `Why it's ${num(g, v.now)}`}</h3>
      <ul className="causes">{v.made.filter((m) => Math.abs(m.by) >= 0.05).map((m) => <li key={m.cause}><span>{m.cause}</span><i aria-hidden="true"><u className={m.by > 0 ? "up" : "down"} style={{ width: `${(Math.abs(m.by) / big) * 50}%` }} /></i><b className="fig">{signed(m.by, g.digits === 0 ? 1 : g.digits)}</b></li>)}</ul>
      {v.moved.length > 0 && view.month > 1 && <><h3>What's moved it in the last {view.month >= 12 ? "year" : `${view.month} months`}</h3><ul className="movers">{v.moved.map((m) => <li key={m.cause} className={mood(g, m.by)}><b className="fig">{signed(m.by, g.digits === 0 ? 1 : g.digits)}</b><span>{m.cause}</span></li>)}</ul></>}
      <p className="small">{g.assumed}{g.source && <> <a href={g.source.url} target="_blank" rel="noreferrer">{g.source.title}</a></>}</p>
    </dialog>
  );
}
