"use client";
/** The situation room: a wall, a folder, some people and a draft. */
import { useEffect, useRef, useState } from "react";
import type { Dossier } from "../../../server/crisis";
import type { Mood } from "../../people/draw";
import { Dresser, useYou } from "../../people/dresser";
import { Person } from "../../people/person";
import { Choice, plural } from "../../parts";
import { Go } from "../../platform";
import { play } from "../../sound";
import { change, closeCrisis, useMemory, useReady } from "../../store";
import { envoyLook, feels, nameOf, seatIn, useCrises, useCrisis, Wall, warmth, type Room, type Taking } from "./common";
import { Draft } from "./draft";
import { Outcome } from "./outcome";
import { Papers } from "./papers";
import { People } from "./people";
import { ItemArt, WarRoom, type Item } from "./scene";

const STAGES = ["Briefing", "First moves", "Talks", "The turn", "The summit"];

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

/** The story so far, and choosing where to sit. */
function Arrive({ d, begin, busy, error }: { d: Dossier; begin: (t: Taking) => void; busy: boolean; error: string | null }) {
  const m = useMemory();
  const [t, set] = useState<Taking>({ seat: "", temper: 0, pace: 4, alone: false, name: m.name });
  const [dress, setDress] = useState(false);
  const you = useYou();
  const seat = t.seat ? seatIn(d, t.seat) : null;
  const tried = new Set(m.settled.filter((s) => s.crisis === d.id).map((s) => s.seat));
  return (
    <div className="arrive">
      <div className="push"><Wall map={d.map} seats={d.seats} me={t.seat || undefined} onPick={(s) => set({ ...t, seat: s })} arriving /></div>
      <div className="says-first"><h1>{d.title}</h1>{d.situation.map((p) => <p key={p} className="says">{p}</p>)}</div>
      <section className="seating"><h2>Who do you speak for?</h2>
        <div className="lineup four"><div>{d.seats.map((s) => <label key={s.id}><input type="radio" name="seat" checked={t.seat === s.id} onChange={() => { set({ ...t, seat: s.id }); play("page"); }} /><span><Person look={envoyLook(d.id, s.id)} mood={t.seat === s.id ? "glad" : "calm"} /><b>{s.name}</b><small>{s.line}</small>{tried.has(s.id) && <em>You&apos;ve done this one</em>}</span></label>)}</div></div>
        <div className="card-big setup">
          <Choice label="The others are" value={t.temper} onChange={(temper) => set({ ...t, temper })} options={[[-1, "Keen to settle"], [0, "Themselves"], [1, "Hard work"]]} />
          <Choice label="Time in each day" value={t.pace} onChange={(pace) => set({ ...t, pace })} options={[[3, "Rushed"], [4, "Enough"], [5, "Plenty"]]} />
          <Choice label="Ideas for what to say" value={t.alone ? 1 : 0} onChange={(x) => set({ ...t, alone: x === 1 })} options={[[0, "Yes please"], [1, "No"]]} />
          <div className="nameplate"><button type="button" className="metoo" aria-expanded={dress} onClick={() => setDress(!dress)}><Person look={you} crop="bust" /><span>Change your look</span></button><label htmlFor="cr-name">Your name</label><input id="cr-name" maxLength={40} value={t.name} onChange={(e) => set({ ...t, name: e.target.value })} placeholder="For the card on the table" /></div>
        </div>
        {dress && <div className="card-big"><Dresser /></div>}
        {error && <p className="trouble" role="alert">{error}</p>}
        <div className="moves"><button className="chunky" disabled={busy || !seat} onClick={() => { play("stamp"); begin(t); }}>{seat ? `Open ${seat.name}'s folder` : "Choose a country"}</button><Go to="/crisis-room" className="btn text">Back</Go></div>
      </section>
    </div>
  );
}
const Background = ({ d }: { d: Dossier }) => (
  <details className="background"><summary>The background</summary>
    <ol className="dates">{d.history.map((h) => <li key={h.when}><b>{h.when}</b><span>{h.text}</span></li>)}</ol>
    <h3>Already agreed</h3><ul className="plainlist">{d.inForce.map((x) => <li key={x.name}><b>{x.name}.</b> {x.says}</li>)}</ul>
    <h3>Said, but not checked</h3><ul className="plainlist">{d.unverified.map((x) => <li key={x}>{x}</li>)}</ul>
    <h3>Who else is here</h3><ul className="plainlist">{d.bodies.map((x) => <li key={x.name}><b>{x.name}.</b> {x.about}</li>)}</ul>
  </details>
);

type At = { on: Item } | { to: string } | null;
const ITEMS: [Item, string][] = [["folder", "Folder"], ["papers", "Papers"], ["letters", "Letters"], ["draft", "Draft"], ["mic", "Microphone"], ["news", "News"]];

function Inside({ d, v, act, busy, id, name, error }: Room & { name: string; error: string | null }) {
  const you = useYou();
  const sound = useMemory().settings.sound;
  const [at, setAt] = useState<At>(v.round === 1 && !v.talks.length ? { on: "folder" } : null);
  const [leaving, setLeaving] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const me = seatIn(d, v.seat);
  const room: Room = { d, v, act, busy, id };
  const open = (x: At) => { setAt(x); play("page"); if (x) requestAnimationFrame(() => panel.current?.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })); };
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === "Escape") setAt(null); }; addEventListener("keydown", k); return () => removeEventListener("keydown", k); }, []);
  const mail = v.letters.length, fresh = v.papers.filter((p) => p.round === v.round && v.round > 1).length;
  useEffect(() => { if (mail) play("ring"); }, [mail, v.round]);
  const end = async () => { const was = v.round; const n = await act({ t: "end" }); if (n && n.round !== was) { setAt({ on: "news" }); window.scrollTo(0, 0); } };
  const hot = v.turn !== null && v.tension >= 48;
  const last = v.tabled.at(-1);
  const reading = at && "on" in at && at.on === "draft" ? last : undefined;
  const moodFor = (s: string): Mood => { const x = reading?.verdicts.find((y) => y.seat === s); return x ? (x.signs ? "glad" : x.near ? "wary" : "cross") : feels(v.mood[s]!.now); };
  const mine: Mood = v.tension > 64 ? "cross" : v.tension > 47 ? "wary" : "calm";
  const rest = d.seats.filter((s) => s.id !== v.seat);
  const step = v.round === 1 ? 1 : v.stage - 1;
  const order = [rest[0]!, rest[1]!, null, rest[2]!];
  const badge = { letters: mail, papers: fresh } as Partial<Record<Item, number>>;
  return (
    <div className={`cab ${at ? "busy" : ""} ${hot ? "is-hot" : ""}`}>
      <div className="stage war">
        <WarRoom map={v.map} seats={d.seats} me={v.seat} mood={v.mood} hot={hot} tension={v.tension} />
        <div className="hud">
          <div className="plaque"><h1>{v.day}</h1><p>{v.summit ? "Nobody leaves without a vote" : `${plural(v.daysLeft, "day")} to the summit`}</p></div>
          <ol className="week" aria-label="Where you are in the week">{STAGES.map((s, i) => <li key={s} className={i < step ? "past" : i === step ? "now" : ""} aria-current={i === step ? "step" : undefined}>{s}</li>)}</ol>
          <div className="turn"><p aria-label={`Time for ${v.moves} more things`}>{Array.from({ length: Math.max(v.summit ? 5 : v.pace, v.moves) }, (_, i) => <i key={i} className={i < v.moves ? "left" : ""} />)}</p>{v.summit ? <button className="chunky go" onClick={() => open({ on: "draft" })}>Go to the table</button> : <button className="chunky go" disabled={busy} onClick={() => void end()}>End the day</button>}</div>
        </div>
        <div className="seats">{order.map((s, i) => s ? (
          <button key={s.id} className={`seat ${moodFor(s.id)} ${at && "to" in at && at.to === s.id ? "on" : ""}`} onClick={() => open({ to: s.id })} aria-label={`${s.envoy.name}, ${s.name}. ${warmth(v.mood[s.id]!.now)}`}>
            <i className="chair" aria-hidden="true" /><Person look={envoyLook(d.id, s.id)} mood={moodFor(s.id)} crop="seated" flip={i > 1} /><span><b>{s.name.replace("The ", "")}</b><small>{s.envoy.name}</small></span></button>
        ) : <div key="you" className="seat you"><i className="chair" aria-hidden="true" /><Person look={you} mood={mine} crop="seated" flip label="You" /><span><b>{name || "You"}</b><small>{me.name}</small></span></div>)}</div>
      </div>
      <nav className="things" aria-label="On the table">{ITEMS.filter(([t]) => t !== "mic" || (!v.summit && v.publics.length)).map(([t, title]) => <button key={t} className={t === "letters" && mail ? "ringing" : ""} aria-pressed={!!at && "on" in at && at.on === t} onClick={() => open(at && "on" in at && at.on === t ? null : { on: t })}><ItemArt of={t} /><span>{title}</span>{!!badge[t] && <b>{badge[t]}</b>}</button>)}</nav>
      {error && <p className="trouble" role="alert">{error}</p>}
      {v.say && <p className="nope" role="status">{v.say}</p>}
      <div ref={panel} className="panel-at">{at && <section className="card-big" key={"on" in at ? at.on : at.to}>
        <button className="shutit" aria-label="Put it down" onClick={() => setAt(null)}>&#10005;</button>
        {"to" in at && <People {...room} who={at.to} />}
        {"on" in at && at.on === "folder" && <Folder {...room} />}
        {"on" in at && at.on === "papers" && <Papers {...room} talk={(s) => open({ to: s })} />}
        {"on" in at && at.on === "draft" && <Draft {...room} />}
        {"on" in at && at.on === "letters" && <Letters {...room} />}
        {"on" in at && at.on === "news" && <News {...room} next={() => open(mail ? { on: "letters" } : null)} />}
        {"on" in at && at.on === "mic" && <><h2>Say it in public</h2><div className="answers">{v.publics.map((p) => <button key={p.id} disabled={busy || v.moves < 1} onClick={() => { void act({ t: "public", id: p.id }); open({ on: "news" }); }}>{p.label}</button>)}</div></>}
      </section>}</div>
      <p className="leave">{leaving ? <>Walk out? You lose all of this if you do. <button className="btn text" onClick={() => closeCrisis(id)}>Yes, walk out</button><button className="btn text" onClick={() => setLeaving(false)}>No</button></> : <><Go to="/crisis-room" className="btn text">Leave it for now</Go><button className="btn text" onClick={() => setLeaving(true)}>Walk out</button><button className="btn text" onClick={() => change((m) => ({ ...m, settings: { ...m.settings, sound: !sound } }))}>{sound ? "Sound off" : "Sound on"}</button></>}</p>
    </div>
  );
}
function Letters({ d, v, act, busy }: Room) {
  const l = v.letters[0], back = v.replies.filter((r) => r.round === v.round).at(-1);
  return (<>
    {back && <div className="said plain">{back.from === "home" ? <span /> : <Person look={envoyLook(d.id, back.from)} mood={feels(v.mood[back.from]!.now)} crop="bust" />}<blockquote><p>{back.back}</p></blockquote></div>}
    {l ? <div className="call" key={l.id}><p className="because">{l.from === "home" ? "Your own office" : `${seatIn(d, l.from).envoy.name}, ${nameOf(d, l.from)}`}</p><p className="brief-text">{l.text}</p><div className="answers">{l.choices.map((c) => <button key={c.id} disabled={busy} onClick={() => { void act({ t: "answer", id: l.id, choice: c.id }); play("stamp"); }}>{c.label}</button>)}</div></div> : <h2>{back ? "That's all the post" : "No post"}</h2>}
  </>);
}
function News({ d, v, next }: Room & { next: () => void }) {
  const today = v.feed.filter((f) => f.round === v.round), older = v.feed.filter((f) => f.round < v.round).reverse();
  return (<>
    {v.turn && v.round === 5 ? <><h2>{v.turn.title}</h2>{v.turn.body.map((p) => <p key={p} className="brief-text">{p}</p>)}</> : <h2>Coming in</h2>}
    <div className="cables"><ul>{today.length ? today.map((f, i) => <li key={i} className={f.tone}><b>{f.from}</b>{f.text}</li>) : <li>Nothing yet today.</li>}</ul>
      {older.length > 0 && <details><summary>Earlier this week</summary><ul>{older.map((f, i) => <li key={i} className={f.tone}><b>{f.from}, {(d.days[Math.min(f.round, 6) - 1] ?? "").split(" ")[0]}</b>{f.text}</li>)}</ul></details>}</div>
    <button className="chunky" onClick={next}>{v.letters.length ? "Open the post" : "Get to work"}</button>
  </>);
}
function Folder({ d, v }: Room) {
  const me = seatIn(d, v.seat);
  const list = (rank: "must" | "want" | "give") => <ul className="promises">{v.aims.filter((a) => a.rank === rank).map((a) => <li key={a.id} className={a.got === null ? "" : a.got ? "g2" : ""}>{a.text}</li>)}</ul>;
  return (
    <article className="folder-paper">
      <p className="because">{me.name}. For you only</p>
      {v.brief.open.map((p) => <p key={p} className="brief-text">{p}</p>)}
      <div className="twocol"><div><h3>You must come home with</h3>{list("must")}</div><div><h3>You&apos;d like</h3>{list("want")}</div></div>
      <div className="keep"><h3>Don&apos;t let them find out</h3><p>{v.brief.secret}</p></div>
      <details className="then"><summary>More in the folder</summary><h3>You could give</h3>{list("give")}<h3>What we care about</h3><ul className="plainlist">{v.brief.interests.map((x) => <li key={x}>{x}</li>)}</ul><h3>Where we&apos;re weak</h3><ul className="plainlist">{v.brief.weak.map((x) => <li key={x}>{x}</li>)}</ul><h3>At home</h3><p>{v.brief.home}</p></details>
      <Background d={d} />
    </article>
  );
}
