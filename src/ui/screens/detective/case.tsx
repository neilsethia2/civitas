"use client";
/** One investigation, from the folder on the desk to the marked-up board. */
import { useState } from "react";
import type { Chair } from "../../../content/detective/types";
import type { ProbeListing } from "../../../server/detective";
import { Choice } from "../../parts";
import { Go } from "../../platform";
import { play } from "../../sound";
import { closeProbe, useReady } from "../../store";
import { Board } from "./board";
import { CHAIRS, useFiles, useProbe } from "./common";
import { Debrief } from "./debrief";
import { Papers, type Tying } from "./papers";
import { ReportDesk, Timeline } from "./report";

function Brief({ c, start, busy, error, hasDesk }: { c: ProbeListing; start: (chair: Chair, strict: boolean, keep: boolean) => void; busy: boolean; error: string | null; hasDesk: boolean }) {
  const [chair, setChair] = useState<Chair>("reporter");
  const [strict, setStrict] = useState(false);
  const [keep, setKeep] = useState(false);
  return (
    <div className="briefing">
      <div><p className="where">{c.place}. {c.theme}</p><h1>{c.title}</h1>{c.intro.map((p) => <p key={p} className="says">{p}</p>)}<p className="fiction">A fictional case. None of these people exist.</p></div>
      <form onSubmit={(e) => { e.preventDefault(); play("page"); start(chair, strict, keep); }}>
        <fieldset className="roles"><legend>Who are you?</legend>{CHAIRS.map(([id, name, what]) => <label key={id}><input type="radio" name="chair" checked={chair === id} onChange={() => setChair(id)} /><span><b>{name}</b>{what}</span></label>)}</fieldset>
        <Choice label="How much help" value={strict} onChange={setStrict} options={[[false, "Some"], [true, "None"]]} help={strict ? `${Math.round(c.days * 0.75)} days, no suggestions, and nobody to talk it over with. Worth more.` : `${c.days} days, a list of things you could ask, and a colleague at the next desk.`} />
        {hasDesk && <Choice label="Your old board" value={keep} onChange={setKeep} options={[[false, "Clear it"], [true, "Leave it up"]]} />}
        {error && <p className="trouble" role="alert">{error}</p>}
        <button className="btn gold" disabled={busy}>Open the file</button>
        <p className="small">About {c.minutes} minutes, and it saves as you go.</p>
      </form>
    </div>
  );
}

const DESK = [["board", "Board"], ["line", "Timeline"], ["report", "Report"]] as const;
export function ProbePage({ id }: { id: string }) {
  const { files, error: listError } = useFiles();
  const { open, busy, error, begin, act } = useProbe(id);
  const ready = useReady();
  const [seat, setSeat] = useState(false);
  const [pane, setPane] = useState<"file" | "desk">("file");
  const [tab, setTab] = useState<(typeof DESK)[number][0]>("board");
  const [wide, setWide] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [tying, setTying] = useState<Tying | null>(null);
  const [show, setShow] = useState<{ paper: string; n: number } | null>(null);
  const c = files?.find((x) => x.id === id);

  if (!ready || (!files && !listError)) return <div className="wait"><span className="bone" /><span className="bone short" /></div>;
  if (!c && !open) return <div className="page"><h1>{listError ? "The office is shut" : "No such file"}</h1><p className="lead">{listError ?? "There's nothing in the drawer under that name."}</p><Go to="/detective" className="btn gold">Back to the files</Go></div>;
  if (c && (!open || seat)) return <Brief c={c} busy={busy} error={error} hasDesk={!!open?.desk.pins.length} start={async (chair, strict, keep) => { if (await begin(chair, strict, keep)) { setSeat(false); setPane("file"); setTab("board"); window.scrollTo(0, 0); } }} />;
  if (!open) return null;
  const night = { id, open, act, busy };
  if (open.view.result) return <Debrief {...night} r={open.view.result} onAgain={() => { setSeat(true); window.scrollTo(0, 0); }} />;
  const { view } = open;
  return (
    <div className="courtroom nightdesk">
      <div className="court-strip"><p><b>{view.title}</b><span>{view.chair === "reporter" ? "Reporter" : "Auditor"}{view.strict ? ", no help" : ""}. {view.daysLeft === 1 ? "One day left" : view.daysLeft ? `${view.daysLeft} days left` : "Out of time. File what you've got"}</span></p>
        {leaving ? <span className="sure">Throw the whole board away? <button className="btn text" onClick={() => { closeProbe(id); setLeaving(false); }}>Yes, start over</button><button className="btn text" onClick={() => setLeaving(false)}>No</button></span>
          : <span><button className="btn text" onClick={() => setLeaving(true)}>Start over</button><Go to="/detective" className="btn text">Leave it for now</Go></span>}</div>
      {error && <p className="trouble" role="alert">{error}</p>}
      <div className={`panes${wide ? " wide-board" : ""}`} data-pane={pane}>
        <Papers {...night} tying={tying} setTying={setTying} show={show} setShow={setShow} />
        <section className={`desk on-${tab}`} aria-label="Your desk">
          <div className="steps" role="tablist" aria-label="Your desk">{DESK.map(([t, name]) => <button key={t} role="tab" aria-selected={tab === t} onClick={() => { setTab(t); play("page"); }}>{name}</button>)}
            {tab === "board" && <button className="widen" onClick={() => setWide(!wide)}>{wide ? "Bring the papers back" : "Just the board"}</button>}</div>
          {tab === "board" && <Board {...night} tying={tying} setTying={setTying} onOpen={(paper, n) => { setWide(false); setShow({ paper, n }); setPane("file"); }} />}
          {tab === "line" && <Timeline {...night} />}
          {tab === "report" && <ReportDesk {...night} />}
        </section>
      </div>
      <div className="switch" role="group" aria-label="Switch between the papers and your desk">{(["file", "desk"] as const).map((p) => <button key={p} aria-pressed={pane === p} onClick={() => { setPane(p); window.scrollTo(0, 0); }}>{p === "file" ? "The papers" : "Your desk"}</button>)}</div>
    </div>
  );
}
