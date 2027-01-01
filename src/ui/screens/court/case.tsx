"use client";
/** One case, from the tied folder to the signed judgment. */
import { useState } from "react";
import type { Role } from "../../../content/constitution/types";
import type { Listing } from "../../../server/court";
import { Choice } from "../../parts";
import { Go } from "../../platform";
import { play } from "../../sound";
import { closeCase, useMemory, useReady } from "../../store";
import { PLACES, ROLE_NAMES, ROLES, useCase, useListings, type Begin, type Target } from "./common";
import { DeskPane } from "./desk";
import { FilePane } from "./file";
import { Result } from "./result";

/** The red tape that Indian and British case papers are tied with. */
export const Tape = () => (
  <div className="tape" aria-hidden="true"><i className="across" /><i className="down" />
    <svg viewBox="0 0 120 110"><path d="M60 42C38 8 6 12 10 30c4 15 32 16 50 12M60 42c22-34 54-30 50-12-4 15-32 16-50 12M60 42C54 66 42 86 26 100M60 42c8 22 20 38 38 52" /></svg></div>
);

function Front({ c, begin, busy, error, hasDraft }: { c: Listing; begin: (b: Begin) => Promise<unknown>; busy: boolean; error: string | null; hasDraft: boolean }) {
  const m = useMemory();
  const [role, setRole] = useState<Role>("judge");
  const [strict, setStrict] = useState(false);
  const [lady, setLady] = useState(c.jurisdiction === "uk");
  const [name, setName] = useState(m.name);
  const [keep, setKeep] = useState(hasDraft);
  const [opening, setOpening] = useState(false);
  const start = async () => {
    setOpening(true);
    play("page");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches || m.settings.motion === "still";
    await new Promise((r) => setTimeout(r, still ? 0 : 750));
    if (!(await begin({ role, strict, name: name.trim(), lady, keep }))) setOpening(false);
    window.scrollTo(0, 0);
  };
  const judge = role === "judge";
  return (
    <div className="front">
      <div className={`cover ${opening ? "opening" : ""}`}><div className="flap"><p>{c.court}</p><h1>{c.short}</h1><p className="versus">{c.title}</p><p>{c.number}</p></div><Tape /></div>
      <div className="brief">
        <p className="fiction">A fictional case built on real law</p>
        {c.intro.map((p) => <p key={p}>{p}</p>)}
      </div>
      <form className="seat" onSubmit={(e) => { e.preventDefault(); void start(); }}>
        <fieldset className="roles"><legend>Where are you sitting?</legend>{ROLES.map(([id, title, what]) => (
          <label key={id}><input type="radio" name="role" checked={role === id} onChange={() => setRole(id)} /><span><b>{title}{(id === "petitioner" || id === "respondent") && <small>for {c.names[id]}</small>}</b>{what}</span></label>))}</fieldset>
        <div className="seat-options">
          {role !== "researcher" && <div className="choice"><label htmlFor="bench-name">{judge ? "Name on the judgment" : "Name on the submissions"}</label><input id="bench-name" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} placeholder={judge ? "Justice..." : "Your name"} /></div>}
          {role !== "researcher" && c.jurisdiction !== "us" && <Choice label={judge ? "Counsel should call you" : "You'll be appearing before"} value={lady} onChange={setLady} options={judge ? [[false, "My Lord"], [true, "My Lady"]] : [[false, "a man"], [true, "a woman"]]} />}
          {role !== "researcher" && <Choice label="How much help" value={strict} onChange={setStrict} options={[[false, "Some"], [true, "None"]]} help={strict ? "Fewer questions, no suggestions, no list of what you've missed. Worth more." : "Suggested questions if you want them, and a check before you sign."} />}
          {hasDraft && <Choice label="What you wrote last time" value={keep} onChange={setKeep} options={[[true, "Keep it"], [false, "Start clean"]]} />}
        </div>
        {error && <p className="trouble" role="alert">{error}</p>}
        <button className="btn gold" disabled={busy || opening}>{opening ? "Opening" : "Open the file"}</button>
        <p className="small">{role === "researcher" ? "About 15 minutes." : judge ? `About ${c.minutes} minutes, and it saves as you go.` : "About 40 minutes, and it saves as you go."}</p>
      </form>
    </div>
  );
}

export function CasePage({ id }: { id: string }) {
  const { cases, error: listError } = useListings();
  const { open, file, busy, error, begin, act } = useCase(id);
  const ready = useReady();
  const [target, setTarget] = useState<Target | null>(null);
  const [pane, setPane] = useState<"file" | "desk">("file");
  const [seat, setSeat] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const c = cases?.find((x) => x.id === id);

  if (!ready || (!cases && !listError)) return <div className="wait"><span className="bone" /><span className="bone short" /></div>;
  if (!c && !open) return <div className="page"><h1>{listError ? "The court is shut" : "No such case"}</h1><p className="lead">{listError ?? "There's nothing in the library under that name."}</p><Go to="/constitution" className="btn gold">Back to the cases</Go></div>;
  if (c && (!open || seat)) return <Front key={id} c={c} busy={busy} error={error} hasDraft={!!open?.work.findings.some((f) => f.text.trim())} begin={async (b) => { const v = await begin(b); if (v) { setSeat(false); setPane("file"); setTarget(null); } return v; }} />;
  if (!open || !file) return <div className="wait">{error ? <><h1>This case won't open</h1><p>{error}</p><div className="moves"><button className="btn gold" onClick={() => setSeat(true)}>Start it again</button></div></> : <><span className="bone" /><span className="bone short" /></>}</div>;
  if (open.view.result) return <Result file={file} open={open} r={open.view.result} onAgain={() => { setSeat(true); window.scrollTo(0, 0); }} />;

  const desk = { file, open, act, busy };
  return (
    <div className="courtroom">
      <div className="court-strip"><p><b>{file.short}</b><span>{PLACES[file.jurisdiction]}. {ROLE_NAMES[open.view.role]}{open.view.strict ? ", no help" : ""}</span></p>
        {leaving ? <span className="sure">Throw away everything on your desk? <button className="btn text" onClick={() => { closeCase(id); setLeaving(false); }}>Yes, start over</button><button className="btn text" onClick={() => setLeaving(false)}>No</button></span>
          : <span><button className="btn text" onClick={() => setLeaving(true)}>Start over</button><Go to="/constitution" className="btn text">Leave it for now</Go></span>}</div>
      {error && <p className="trouble" role="alert">{error}</p>}
      <div className="panes" data-pane={pane}>
        <FilePane {...desk} target={target} />
        <DeskPane {...desk} setTarget={setTarget} />
      </div>
      <div className="switch" role="group" aria-label="Switch between the file and your desk">{(["file", "desk"] as const).map((p) => <button key={p} aria-pressed={pane === p} onClick={() => { setPane(p); window.scrollTo(0, 0); }}>{p === "file" ? "The file" : "Your desk"}</button>)}</div>
    </div>
  );
}
