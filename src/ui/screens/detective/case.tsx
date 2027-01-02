"use client";
/** One investigation, from the folder on the desk to the marked-up board. */
import { useRef, useState } from "react";
import type { Chair, Level } from "../../../content/detective/types";
import type { ProbeListing } from "../../../server/detective";
import { Choice } from "../../parts";
import { useYou } from "../../people/dresser";
import { Person } from "../../people/person";
import { suspect, SUSPECT_IDS } from "../../people/suspects";
import { Go } from "../../platform";
import { play } from "../../sound";
import { closeProbe, useReady } from "../../store";
import { Board } from "./board";
import { CHAIRS, LEVELS, useFiles, useProbe } from "./common";
import { Debrief } from "./debrief";
import { NightRoom } from "./night";
import { Papers, type FolderTab, type Tying } from "./papers";
import { ReportDesk, Timeline } from "./report";

const WEEK = { quiet: <path d="M8 40h64M14 40c0-16 12-26 26-26s26 10 26 26M40 14V6" />, usual: <><path d="M10 36c12-22 48-22 60 0c-12 16-48 16-60 0z" /><circle cx="40" cy="35" r="9" /></>, bad: <path d="M44 4L16 34h18l-8 22l34-34H40z" /> } as const;
function Brief({ c, start, busy, error, hasDesk }: { c: ProbeListing; start: (chair: Chair, level: Level, keep: boolean) => void; busy: boolean; error: string | null; hasDesk: boolean }) {
  const [chair, setChair] = useState<Chair>("reporter");
  const [level, setLevel] = useState<Level>("usual");
  const [keep, setKeep] = useState(false);
  const you = useYou();
  const faces = SUSPECT_IDS.filter((x) => x.startsWith(`${c.id}.`));
  return (
    <div className="briefing">
      <div className="card-big folder-cover"><p className="where">{c.place}. {c.theme}</p><h1>{c.title}</h1>{c.intro.map((p) => <p key={p} className="says">{p}</p>)}
        <div className="mugs" aria-hidden="true">{faces.map((x, i) => <Person key={x} look={suspect(x)} mood={(["wary", "calm", "cross"] as const)[i % 3]} crop="bust" flip={i % 2 === 1} />)}</div>
        <p className="fiction">A fictional case. None of these people exist.</p></div>
      <form onSubmit={(e) => { e.preventDefault(); play("stamp"); start(chair, level, keep); }}>
        <fieldset className="weeks"><legend>What sort of week is it?</legend>{LEVELS.map(([id, name, what, days]) => <label key={id} className={`is-${id}`}><input type="radio" name="level" checked={level === id} onChange={() => { setLevel(id); play("page"); }} /><span><svg viewBox="0 0 80 60" aria-hidden="true">{WEEK[id]}</svg><b>{name}</b><small>{what}</small><i>{days(c.days)}</i></span></label>)}</fieldset>
        <fieldset className="weeks two"><legend>Who are you?</legend>{CHAIRS.map(([id, name, what]) => <label key={id}><input type="radio" name="chair" checked={chair === id} onChange={() => setChair(id)} /><span><Person look={{ ...you, hold: id === "reporter" ? "phone" : "file" }} mood={chair === id ? "calm" : "wary"} crop="bust" /><b>{name}</b><small>{what}</small></span></label>)}</fieldset>
        {hasDesk && <Choice label="Your old board" value={keep} onChange={setKeep} options={[[false, "Clear it"], [true, "Leave it up"]]} />}
        {error && <p className="trouble" role="alert">{error}</p>}
        <button className="chunky wide" disabled={busy}>Open the file</button>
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
  const [folder, setFolder] = useState<FolderTab>("story");
  const [wide, setWide] = useState(false);
  const below = useRef<HTMLDivElement>(null);
  const [leaving, setLeaving] = useState(false);
  const [tying, setTying] = useState<Tying | null>(null);
  const [show, setShow] = useState<{ paper: string; n: number } | null>(null);
  const c = files?.find((x) => x.id === id);

  if (!ready || (!files && !listError)) return <div className="wait"><span className="bone" /><span className="bone short" /></div>;
  if (!c && !open) return <div className="page"><h1>{listError ? "The office is shut" : "No such file"}</h1><p className="lead">{listError ?? "There's nothing in the drawer under that name."}</p><Go to="/detective" className="btn gold">Back to the files</Go></div>;
  if (c && (!open || seat)) return <Brief c={c} busy={busy} error={error} hasDesk={!!open?.desk.pins.length} start={async (chair, level, keep) => { if (await begin(chair, level, keep)) { setSeat(false); setPane("file"); setTab("board"); window.scrollTo(0, 0); } }} />;
  if (!open) return null;
  const night = { id, open, act, busy };
  if (open.view.result) return <Debrief {...night} r={open.view.result} onAgain={() => { setSeat(true); window.scrollTo(0, 0); }} />;
  const { view } = open;
  const go = (to: "papers" | "phone" | "board" | "line" | "report" | "mags") => {
    if (to === "papers" || to === "phone" || to === "mags") { setWide(false); setFolder(to === "papers" ? "papers" : "ask"); setPane("file"); } else { setTab(to); setPane("desk"); }
    setTimeout(() => (to === "mags" ? document.getElementById("mags") : below.current)?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  };
  const last = view.say?.tone === "fine" && view.say.text ? view.say.text : null;
  return (
    <div className="courtroom nightdesk">
      <div className="court-strip"><p><b>{view.title}</b><span>{view.chair === "reporter" ? "Reporter" : "Auditor"}. {LEVELS.find((l) => l[0] === view.level)![1]}</span></p>
        {leaving ? <span className="sure">Throw the whole board away? <button className="btn text" onClick={() => { closeProbe(id); setLeaving(false); }}>Yes, start over</button><button className="btn text" onClick={() => setLeaving(false)}>No</button></span>
          : <span><button className="btn text" onClick={() => setLeaving(true)}>Start over</button><Go to="/detective" className="btn text">Leave it for now</Go></span>}</div>
      {error && <p className="trouble" role="alert">{error}</p>}
      <NightRoom view={view} pins={open.desk.pins.length} onGo={go} busy={busy} last={last} onTurn={(rid) => void act({ t: "reply", id: rid })} />
      <div ref={below} className={`panes${wide ? " wide-board" : ""}`} data-pane={pane}>
        <Papers {...night} tab={folder} setTab={setFolder} tying={tying} setTying={setTying} show={show} setShow={setShow} />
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
