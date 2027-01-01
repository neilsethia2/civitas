"use client";
/** The situation room: a wall, a folder, some people and a draft. */
import { useRef, useState } from "react";
import { Choice, plural } from "../../parts";
import { Go } from "../../platform";
import { play } from "../../sound";
import { closeCrisis, useMemory, useReady } from "../../store";
import { heat, nameOf, seatIn, useCrises, useCrisis, Wall, warmth, type Room, type Taking } from "./common";
import { Draft } from "./draft";
import { Outcome } from "./outcome";
import { Papers } from "./papers";
import { People } from "./people";
import type { Dossier } from "../../../server/crisis";

const STAGES = ["Briefing", "First moves", "Talks", "The turn", "The summit"];
const TABS = [["wall", "The wall"], ["brief", "Your folder"], ["papers", "Papers"], ["people", "People"], ["draft", "The draft"]] as const;
export type Tab = (typeof TABS)[number][0];

export function CrisisPage({ id }: { id: string }) {
  const { crises, error: listError } = useCrises();
  const { open, busy, error, begin, act } = useCrisis(id);
  const ready = useReady();
  const [again, setAgain] = useState(false);
  const d = crises?.find((c) => c.id === id);
  if (!ready || (!d && !listError)) return <div className="wait"><span className="bone" /><span className="bone short" /></div>;
  if (!d) return <div className="page"><h1>Nobody's picking up</h1><p className="lead">{listError}</p><Go to="/crisis-room" className="btn gold">Back</Go></div>;
  if (!open || again) return <Arrive d={d} busy={busy} error={error} begin={async (t) => { if (await begin(t)) { setAgain(false); window.scrollTo(0, 0); } }} />;
  if (open.view.result) return <Outcome d={d} v={open.view} r={open.view.result} name={open.name} onAgain={() => { setAgain(true); window.scrollTo(0, 0); }} />;
  return <Inside d={d} v={open.view} act={act} busy={busy} id={id} name={open.name} error={error} />;
}

/** The public dossier, and choosing where to sit. */
function Arrive({ d, begin, busy, error }: { d: Dossier; begin: (t: Taking) => void; busy: boolean; error: string | null }) {
  const m = useMemory();
  const [t, set] = useState<Taking>({ seat: "", temper: 0, pace: 4, alone: false, name: m.name });
  const seat = t.seat ? seatIn(d, t.seat) : null;
  const tried = new Set(m.settled.filter((s) => s.crisis === d.id).map((s) => s.seat));
  return (
    <div className="arrive">
      <div className="push"><Wall map={d.map} seats={d.seats} me={t.seat || undefined} onPick={(s) => set({ ...t, seat: s })} arriving /></div>
      <div className="says-first"><p className="where">{d.kind}. {d.place}</p><h1>{d.title}</h1>{d.situation.map((p) => <p key={p} className="says">{p}</p>)}</div>
      <section className="threecols"><div><h3>Known</h3><ul>{d.known.map((x) => <li key={x}>{x}</li>)}</ul></div><div><h3>Said, but not checked</h3><ul>{d.unverified.map((x) => <li key={x}>{x}</li>)}</ul></div><div><h3>Not known</h3><ul>{d.unknown.map((x) => <li key={x}>{x}</li>)}</ul></div></section>
      <section><Background d={d} /></section>
      <section className="seating"><h2>Where will you sit?</h2>
        <div className="seats4">{d.seats.map((s) => <label key={s.id}><input type="radio" name="seat" checked={t.seat === s.id} onChange={() => set({ ...t, seat: s.id })} /><span><b>{s.name}</b>{s.line}{s.about.map((a) => <small key={a}>{a}</small>)}{tried.has(s.id) && <em>You've sat here before</em>}</span></label>)}</div>
        <div className="setup">
          <div className="choice"><label htmlFor="cr-name">Your name</label><input id="cr-name" maxLength={40} value={t.name} onChange={(e) => set({ ...t, name: e.target.value })} placeholder="For the card on the table" /></div>
          <Choice label="The others are" value={t.temper} onChange={(temper) => set({ ...t, temper })} options={[[-1, "Keen to settle"], [0, "As they come"], [1, "Hard work"]]} />
          <Choice label="Time in each day" value={t.pace} onChange={(pace) => set({ ...t, pace })} options={[[3, "Rushed"], [4, "Enough"], [5, "Plenty"]]} help={`${t.pace} things a day. A meeting's one, however much you say in it.`} />
          <Choice label="Help" value={t.alone ? 1 : 0} onChange={(x) => set({ ...t, alone: x === 1 })} options={[[0, "Suggest things I could ask"], [1, "Leave me to it"]]} />
        </div>
        {error && <p className="trouble" role="alert">{error}</p>}
        <div className="moves"><button className="btn gold" disabled={busy || !seat} onClick={() => { play("right"); begin(t); }}>{seat ? `Open ${seat.name}'s folder` : "Choose a seat"}</button><Go to="/crisis-room" className="btn text">Back</Go></div>
      </section>
    </div>
  );
}
const Background = ({ d }: { d: Dossier }) => (
  <details className="background"><summary>History, agreements and who runs what</summary>
    <ol className="dates">{d.history.map((h) => <li key={h.when}><b>{h.when}</b><span>{h.text}</span></li>)}</ol>
    <h3>Already agreed</h3><ul className="plainlist">{d.inForce.map((x) => <li key={x.name}><b>{x.name}.</b> {x.says}</li>)}</ul>
    <h3>Who else is here</h3><ul className="plainlist">{d.bodies.map((x) => <li key={x.name}><b>{x.name}.</b> {x.about}</li>)}</ul>
  </details>
);

function Inside({ d, v, act, busy, id, name, error }: Room & { name: string; error: string | null }) {
  const [tab, setTab] = useState<Tab>(v.round === 1 && !v.talks.length ? "brief" : "wall");
  const [who, setWho] = useState<string>(d.seats.find((s) => s.id !== v.seat)!.id);
  const [leaving, setLeaving] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const me = seatIn(d, v.seat);
  const room: Room = { d, v, act, busy, id };
  const go = (t: Tab) => { setTab(t); play("page"); top.current?.scrollIntoView({ block: "start" }); };
  const talk = (s: string) => { setWho(s); go("people"); };
  const end = async () => { const was = v.round; const n = await act({ t: "end" }); if (n && n.round !== was) { play("page"); setTab("wall"); window.scrollTo(0, 0); } };
  const hot = v.turn !== null && v.clauses.some((k) => k.id === "lift" || k.fresh) && v.tension >= 48;
  const fresh = v.papers.filter((p) => p.round === v.round && v.round > 1).length;
  return (
    <div className={`inside ${hot ? "is-hot" : ""}`}>
      <div className="datebar" ref={top}>
        <div><h1>{v.day}</h1><p>{name ? `${name}, for ${me.name}` : `You're here for ${me.name}`}. {v.summit ? "Nobody leaves until there's a vote." : `${plural(v.daysLeft, "day")} to the summit.`}</p></div>
        <div className="endmonth"><p className="acts" aria-label={`${v.moves} things left`}><span aria-hidden="true">{Array.from({ length: Math.max(v.summit ? 5 : v.pace, v.moves) }, (_, i) => <i key={i} className={i < v.moves ? "left" : ""} />)}</span>{v.moves ? `Time for ${v.moves === 1 ? "one more thing" : `${v.moves} more things`}` : "Out of time"}</p>
          {v.summit ? <button className="btn gold" onClick={() => go("draft")}>Go to the table</button> : <button className="btn gold" disabled={busy} onClick={() => void end()}>{v.letters.length ? `End the day with ${plural(v.letters.length, "letter")} unanswered` : "End the day"}</button>}</div>
      </div>
      <ol className="stages" aria-label="Where you are in the week">{STAGES.map((s, i) => { const at = v.round === 1 && i === 1 ? 1 : v.stage - 1; return <li key={s} className={i < at ? "past" : i === at ? "now" : ""} aria-current={i === at ? "step" : undefined}>{s}</li>; })}</ol>
      {error && <p className="trouble" role="alert">{error}</p>}
      {v.say && <p className="nope" role="status">{v.say}</p>}
      <nav className="rooms" aria-label="Rooms">{TABS.map(([t, title]) => <button key={t} aria-current={tab === t ? "page" : undefined} onClick={() => go(t)}>{title}{t === "wall" && v.letters.length > 0 && <b>{v.letters.length}</b>}{t === "papers" && fresh > 0 && <b>{fresh} new</b>}</button>)}</nav>
      <div className="office-grid">
        <div className="room-body">
          {tab === "wall" && <OnTheWall {...room} talk={talk} hot={hot} />}
          {tab === "brief" && <Folder {...room} go={go} />}
          {tab === "papers" && <Papers {...room} talk={talk} />}
          {tab === "people" && <People {...room} who={who} setWho={setWho} />}
          {tab === "draft" && <Draft {...room} />}
        </div>
        <aside className="numbers others" aria-label="The other delegations">
          <section><h2>In the building</h2><ul>{d.seats.filter((s) => s.id !== v.seat).map((s) => { const x = v.mood[s.id]!; return <li key={s.id}><button onClick={() => talk(s.id)}><b>{s.name}</b><i aria-hidden="true"><u style={{ width: `${x.now}%` }} /></i><small>{warmth(x.now)}</small></button></li>; })}</ul></section>
          <section className="temper"><h2>The mood</h2><i className={v.tension >= 48 ? "high" : ""} aria-hidden="true"><u style={{ width: `${v.tension}%` }} /></i><p>{heat(v.tension)}</p></section>
          <section className="youraims"><h2>What you need to come home with</h2><ul>{v.aims.filter((a) => a.rank !== "give").map((a) => <li key={a.id} className={a.got === null ? "" : a.got ? "yes" : "no"}>{a.text}{a.rank === "must" && <em>must</em>}</li>)}</ul>{v.tabled.length > 0 && <p className="small">Marked against the last draft you sent.</p>}</section>
        </aside>
      </div>
      <p className="leave">{leaving ? <>Walk out and throw this away? <button className="btn text" onClick={() => closeCrisis(id)}>Yes, walk out</button><button className="btn text" onClick={() => setLeaving(false)}>No</button></> : <><Go to="/crisis-room" className="btn text">Leave it for now</Go><button className="btn text" onClick={() => setLeaving(true)}>Walk out</button></>}<span>Every country, person and paper here is invented.</span></p>
    </div>
  );
}

function OnTheWall({ d, v, act, busy, talk, hot }: Room & { talk: (s: string) => void; hot: boolean }) {
  const today = v.feed.filter((f) => f.round === v.round), older = v.feed.filter((f) => f.round < v.round).reverse();
  const back = v.replies.filter((r) => r.round === v.round);
  const dayOf = (n: number) => d.days[Math.min(n, 6) - 1] ?? "";
  return (
    <div className="onwall">
      {v.turn && v.round === 5 && <section className="sheetlet turned"><h2>{v.turn.title}</h2>{v.turn.body.map((p) => <p key={p}>{p}</p>)}</section>}
      {v.letters.map((l) => <section key={l.id} className="letter" aria-label={`From ${nameOf(d, l.from)}`}><p className="because">{l.from === "home" ? "From your own office" : `${seatIn(d, l.from).envoy.name}, ${l.from ? nameOf(d, l.from) : ""}`}</p><p>{l.text}</p><div className="answers">{l.choices.map((c) => <button key={c.id} disabled={busy} onClick={() => { void act({ t: "answer", id: l.id, choice: c.id }); play("page"); }}>{c.label}</button>)}</div></section>)}
      {back.map((r) => <div key={r.asked} className="said-back"><p className="caption">You said: {r.said}</p><p>{r.back}</p></div>)}
      <div className="wallrow">
        <Wall map={v.map} seats={d.seats} me={v.seat} mood={v.mood} onPick={(s) => s !== v.seat && talk(s)} hot={hot} />
        <section className="cables"><h2>Coming in</h2>
          <ul>{today.length ? today.map((f, i) => <li key={i} className={f.tone}><b>{f.from}</b>{f.text}</li>) : <li>Nothing yet today.</li>}</ul>
          {older.length > 0 && <details><summary>Earlier this week</summary><ul>{older.map((f, i) => <li key={i} className={f.tone}><b>{f.from}, {dayOf(f.round).split(" ")[0]}</b>{f.text}</li>)}</ul></details>}
        </section>
      </div>
      {!v.summit && v.publics.length > 0 && <section className="sheetlet quiet"><h2>Say something in public</h2><p>It takes up some of your day, and everyone hears it.</p><div className="gives">{v.publics.map((p) => <button key={p.id} className="btn line" disabled={busy || v.moves < 1} onClick={() => void act({ t: "public", id: p.id })}>{p.label}</button>)}</div></section>}
    </div>
  );
}
function Folder({ d, v, go }: Room & { go: (t: Tab) => void }) {
  const me = seatIn(d, v.seat);
  const list = (rank: "must" | "want" | "give") => <ul className="plainlist">{v.aims.filter((a) => a.rank === rank).map((a) => <li key={a.id}>{a.text}</li>)}</ul>;
  return (
    <article className="sheetlet folder-paper">
      <p className="because">{me.name}. For you only</p>
      {v.brief.open.map((p) => <p key={p} className="brief-text">{p}</p>)}
      <h3>You must come home with</h3>{list("must")}
      <h3>You'd like</h3>{list("want")}
      <h3>You could give</h3>{list("give")}
      <h3>What we care about</h3><ul className="plainlist">{v.brief.interests.map((x) => <li key={x}>{x}</li>)}</ul>
      <h3>Where we're weak</h3><ul className="plainlist">{v.brief.weak.map((x) => <li key={x}>{x}</li>)}</ul>
      <h3>At home</h3><p>{v.brief.home}</p>
      <div className="keep"><h3>What we'd rather they didn't know</h3><p>{v.brief.secret}</p></div>
      <Background d={d} />
      <div className="moves"><button className="btn gold" onClick={() => go("papers")}>Read the papers</button><button className="btn text" onClick={() => go("wall")}>Go to the wall</button></div>
    </article>
  );
}
