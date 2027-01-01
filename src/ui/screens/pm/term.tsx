"use client";
/** The office. A desk, the numbers, and the people who want something. */
import { useEffect, useRef, useState } from "react";
import type { Ind } from "../../../content/pm/types";
import { plural } from "../../parts";
import { Go } from "../../platform";
import { play } from "../../sound";
import { closeTerm, useReady } from "../../store";
import { Chart, dateOf, mood, num, signed, Spark, unitOf, usePacks, useTerm, type Office } from "./common";
import { Form } from "./form";
import { Report } from "./report";
import { Cabinet, Desk, House, Papers, World, type Look } from "./rooms";

const ROOMS = [["desk", "The desk"], ["papers", "Papers"], ["cabinet", "Cabinet"], ["house", "Parliament"], ["world", "Abroad"]] as const;
type Room = (typeof ROOMS)[number][0];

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
  return <InOffice pack={pack} view={open.view} act={act} busy={busy} error={error} name={open.name} id={id} />;
}

function InOffice({ pack, view, act, busy, error, name, id }: Office & { error: string | null; name: string; id: string }) {
  const [room, setRoom] = useState<Room>("desk");
  const [paper, setPaper] = useState<string | null>(null);
  const [gauge, setGauge] = useState<Ind | null>(null);
  const [leaving, setLeaving] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const go = (r: Room) => { setRoom(r); setPaper(null); play("page"); top.current?.scrollIntoView({ block: "start" }); };
  const look: Look = { paper: (p) => { setPaper(p); setRoom("papers"); play("page"); top.current?.scrollIntoView({ block: "start" }); }, gauge: setGauge, room: go };
  const waiting = view.events.length;
  const end = async () => { const v = await act({ t: "month" }); if (v) { play("page"); setRoom("desk"); setPaper(null); window.scrollTo(0, 0); } };
  const office = { pack, view, act, busy };
  return (
    <div className="inoffice">
      <div className="datebar" ref={top}>
        <div><h1>{dateOf(pack, view.month)}</h1><p>{name ? `${name}, ` : ""}{pack.office}. {plural(view.length - view.month, "month")} to go.</p></div>
        <div className="endmonth"><p className="acts" aria-label={`${view.acts} big decisions left this month`}><span aria-hidden="true">{[0, 1, 2].map((i) => <i key={i} className={i < view.acts ? "left" : ""} />)}</span>{view.acts ? `${view.acts} big ${view.acts === 1 ? "thing" : "things"} left` : "Nothing more this month"}</p>
          <button className="btn gold" disabled={busy} onClick={() => void end()}>{waiting ? `End the month with ${plural(waiting, "letter")} unanswered` : "End the month"}</button></div>
      </div>
      {error && <p className="trouble" role="alert">{error}</p>}
      {view.say && <p className="nope" role="status">{view.say}</p>}
      <nav className="rooms" aria-label="Rooms">{ROOMS.map(([r, title]) => <button key={r} aria-current={room === r ? "page" : undefined} onClick={() => go(r)}>{title}{r === "desk" && waiting > 0 && <b>{waiting}</b>}</button>)}</nav>
      <div className="office-grid">
        <div className="room-body">
          {room === "desk" && <Desk {...office} look={look} />}
          {room === "papers" && <Papers {...office} look={look} open={paper} setOpen={setPaper} />}
          {room === "cabinet" && <Cabinet {...office} look={look} />}
          {room === "house" && <House {...office} look={look} />}
          {room === "world" && <World {...office} look={look} />}
        </div>
        <aside className="numbers" aria-label="The numbers">
          {(["economy", "politics", "people"] as const).map((k) => <section key={k}><h2>{k === "economy" ? "The economy" : k === "politics" ? "Politics" : "People"}</h2><ul>{pack.gauges.filter((g) => g.group === k).map((g) => { const v = view.gauges.find((x) => x.id === g.id)!; const d = v.now - v.was; return (
            <li key={g.id}><button onClick={() => setGauge(g.id)} aria-label={`${g.name}, ${num(g, v.now)} ${unitOf(g)}. Open`}><span>{g.name}</span><Spark path={v.path} good={g.good} /><b className="fig">{num(g, v.now)}</b><small className={mood(g, d)}>{Math.abs(d) < 0.5 * 10 ** -g.digits ? "" : signed(d, g.digits)}</small></button></li>); })}</ul></section>)}
          <p className="small">Tap a number to see what's pushing it.</p>
        </aside>
      </div>
      <p className="leave">{leaving ? <>Resign and throw this government away? <button className="btn text" onClick={() => closeTerm(id)}>Yes, resign</button><button className="btn text" onClick={() => setLeaving(false)}>No</button></> : <><Go to="/prime-minister" className="btn text">Leave it for now</Go><button className="btn text" onClick={() => setLeaving(true)}>Resign</button></>}<span>From your first decision, this is a simulation and not a history.</span></p>
      {gauge && <GaugeBox pack={pack} view={view} id={gauge} close={() => setGauge(null)} />}
    </div>
  );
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
