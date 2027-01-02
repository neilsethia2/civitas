"use client";
/** Governing. The table, the people, the phone, and whatever you've picked up. */
import { useEffect, useRef, useState } from "react";
import type { Ind } from "../../../content/pm/types";
import type { EventView } from "../../../server/pm";
import type { Mood } from "../../people/draw";
import { useYou } from "../../people/dresser";
import { LOOKS, YOU } from "../../people/looks";
import { moodOf, Person } from "../../people/person";
import { plural } from "../../parts";
import { Go } from "../../platform";
import { play } from "../../sound";
import { change, closeTerm, useMemory } from "../../store";
import { Chips, dateOf, mood as shade, num, signed, type Office } from "./common";
import { drawnHere, suspect } from "../../people/suspects";
import { Street, Threads } from "./street";
import { Backdrop, DialArt, TableTop, ThingArt, type Dial, type Thing } from "./scene";
import { GaugeBox } from "./term";
import { House, Table, World } from "./rooms";

type At = { on: Thing } | { paper: string } | { post: string } | { letter: string } | { talks: string } | null;
const PAPER: Record<string, string> = { india: "The Morning Ledger", uk: "The Evening Ledger", ambara: "The Vesper Tide" };
const WAY = { order: "Your signature", cabinet: "Cabinet agrees it", money: "Money bill. Lose it and you're out", bill: "Needs a vote", amend: "Changes the Constitution" } as const;
const THINGS: [Thing, string][] = [["papers", "Papers"], ["phone", "Phone"], ["house", "Parliament"], ["world", "Abroad"], ["news", "Newspaper"], ["street", "The street"], ["thread", "Threads"], ["aims", "Promises"]];
export const lookOf = (id: string) => LOOKS[id] ?? (drawnHere(id) ? suspect(id) : YOU);

/** Something said, over somebody's head. */
function Said({ who, name, text, tone, mood, flip }: { who: string; name: string; text: string; tone: "for" | "against" | "plain"; mood: Mood; flip?: boolean }) {
  return <div className={`said ${tone}`}><Person look={lookOf(who)} mood={mood} crop="bust" flip={flip} /><blockquote><p>{text}</p><footer>{name}</footer></blockquote></div>;
}

export function InCabinet({ pack, view, act, busy, error, name, id }: Office & { error: string | null; name: string; id: string }) {
  const you = useYou();
  const sound = useMemory().settings.sound;
  const [at, setAt] = useState<At>(view.month === 0 ? { on: "news" } : null);
  const [gauge, setGauge] = useState<Ind | null>(null);
  const [all, setAll] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [stamp, setStamp] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const ringing = view.events.length + view.talks.filter((t) => t.state === "open" && !t.said).length;
  const open = (x: At) => { setAt(x); play("page"); if (x) requestAnimationFrame(() => panel.current?.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })); };
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === "Escape" && !document.querySelector("dialog[open]")) setAt(null); }; addEventListener("keydown", k); return () => removeEventListener("keydown", k); }, []);
  useEffect(() => { if (ringing) play("ring"); }, [ringing, view.month]);

  const paper = at && "paper" in at ? pack.papers.find((p) => p.id === at.paper) : undefined;
  const pv = paper ? view.papers[paper.id]! : null;
  const seats = pack.posts.map((p) => { const c = view.cabinet[p.id]!; const who = p.people.find((x) => x.id === c.person)!; return { post: p, who, loyal: c.loyal }; });
  const moodAt = (s: (typeof seats)[number]): Mood => (pv?.yes === s.who.id ? "glad" : pv?.against === s.who.id ? (s.loyal < 40 ? "furious" : "cross") : moodOf(s.loyal));
  const g = (i: Ind) => view.gauges.find((x) => x.id === i)!;
  const approval = g("approval").now;
  const mine: Mood = approval > 50 ? "glad" : approval > 36 ? "calm" : approval > 26 ? "wary" : "cross";
  const dials: Dial[] = pack.id !== "uk" ? ["approval", "prices", "reserves", "allies"] : ["approval", "deficit", "jobs", "allies"];
  const end = async () => { const v = await act({ t: "month" }); if (v) { play("page"); setAt({ on: "news" }); window.scrollTo(0, 0); } };
  const sign = async (option?: string) => { const r = await act({ t: "do", measure: paper!.id, option }); if (r && !r.say) { play("stamp"); setStamp((n) => n + 1); setAt(paper!.way === "order" || paper!.way === "cabinet" ? null : { on: "house" }); } };
  const order = [seats[0]!, seats[1]!, null, seats[2]!, seats[3]!, seats[4]!];

  return (
    <div className={`cab ${at ? "busy" : ""}`}>
      <div className="stage">
        <Backdrop country={pack.id} approval={approval} />
        <div className="hud">
          <div className="plaque"><h1>{dateOf(pack, view.month)}</h1><p>{plural(view.length - view.month, "month")} left</p></div>
          <div className="dials">{dials.map((i) => { const d = pack.gauges.find((x) => x.id === i)!, v = g(i), by = v.now - v.was; return <button key={i} onClick={() => setGauge(i)} aria-label={`${d.name}, ${num(d, v.now)}. Open`} className={shade(d, by)}><DialArt of={i} /><b>{num(d, v.now)}</b>{Math.abs(by) >= 0.5 * 10 ** -d.digits && <small>{by > 0 ? "\u25B2" : "\u25BC"}</small>}<span>{d.name}</span></button>; })}<button className="more" onClick={() => setAll(!all)} aria-expanded={all}>{all ? "Less" : "All"}</button></div>
          <div className="turn"><p aria-label={`${view.acts} big decisions left this month`}>{Array.from({ length: { kind: 4, fair: 3, unkind: 2 }[view.level ?? "fair"] }, (_, i) => <i key={i} className={i < view.acts ? "left" : ""} />)}</p><button className="chunky go" disabled={busy} onClick={() => void end()}>End the month</button></div>
        </div>
        <div className="seats">{order.map((s, i) => s ? (
          <button key={s.post.id} className={`seat ${moodAt(s)} ${at && "post" in at && at.post === s.post.id ? "on" : ""} ${pv && (pv.yes === s.who.id || pv.against === s.who.id) ? "speaks" : ""}`} onClick={() => open({ post: s.post.id })}>
            <i className="chair" aria-hidden="true" /><Person look={lookOf(s.who.id)} mood={moodAt(s)} crop="seated" flip={i > 2} /><span><b>{s.who.name.replace(/^(Dr\.|Sir|Ambassador|Brigadier|Maj\. Gen\. \(Retd\.\)) /, "").split(" ").at(-1)}</b><small>{s.post.name}</small></span></button>
        ) : <div key="you" className="seat you"><i className="chair" aria-hidden="true" /><Person look={you} mood={mine} crop="seated" label="You" /><span><b>{name || "You"}</b></span></div>)}</div>
        <TableTop country={pack.id} />
        {stamp > 0 && <span key={stamp} className="stamped" aria-hidden="true">Signed</span>}
      </div>
      <nav className="things" aria-label="On the table">{THINGS.map(([t, title]) => <button key={t} className={t === "phone" && ringing ? "ringing" : ""} aria-pressed={!!at && "on" in at && at.on === t} onClick={() => open(at && "on" in at && at.on === t ? null : { on: t })}><ThingArt of={t} /><span>{title}</span>{t === "phone" && ringing > 0 && <b>{ringing}</b>}</button>)}</nav>
      {error && <p className="trouble" role="alert">{error}</p>}
      {view.say && <p className="nope" role="status">{view.say}</p>}
      {all && <ul className="allnums">{pack.gauges.map((d) => { const v = g(d.id), by = v.now - v.was; return <li key={d.id}><button onClick={() => setGauge(d.id)}><span>{d.name}</span><b>{num(d, v.now)}</b><small className={shade(d, by)}>{Math.abs(by) < 0.5 * 10 ** -d.digits ? "" : signed(by, d.digits)}</small></button></li>; })}</ul>}
      <div ref={panel} className="panel-at">{at && <section className="card-big" key={JSON.stringify(at)}>
        <button className="shutit" aria-label="Put it down" onClick={() => setAt(null)}>&#10005;</button>
        {"on" in at && at.on === "papers" && <Stack {...{ pack, view, act, busy }} pick={(p) => open({ paper: p })} />}
        {paper && <Brief key={paper.id} {...{ pack, view, act, busy }} id={paper.id} sign={sign} back={() => open({ on: "papers" })} other={(p) => open({ paper: p })} />}
        {"on" in at && at.on === "phone" && <Calls {...{ pack, view, act, busy }} />}
        {"on" in at && at.on === "house" && <House {...{ pack, view, act, busy }} find={() => open({ on: "papers" })} />}
        {"on" in at && at.on === "world" && <World {...{ pack, view, act, busy }} paper={(p) => open({ paper: p })} />}
        {"on" in at && at.on === "news" && <FrontPage {...{ pack, view, act, busy }} done={() => open(view.month === 0 ? { on: "papers" } : ringing ? { on: "phone" } : null)} gauge={setGauge} ringing={ringing} />}
        {"on" in at && at.on === "street" && <Street view={view} />}
        {"on" in at && at.on === "thread" && <Threads pack={pack} view={view} />}
        {"on" in at && at.on === "aims" && <><h2>You promised</h2><ul className="promises">{view.aims.map((a) => <li key={a.id} className={`g${a.got}`}>{a.text}</li>)}</ul></>}
        {"post" in at && <Minister {...{ pack, view, act, busy }} post={at.post} papers={(p) => open({ paper: p })} />}
      </section>}</div>
      <p className="leave">{leaving ? <>Resign? This government&apos;s gone if you do. <button className="btn text" onClick={() => closeTerm(id)}>Yes, resign</button><button className="btn text" onClick={() => setLeaving(false)}>No</button></> : <><Go to="/prime-minister" className="btn text">Leave it for now</Go><button className="btn text" onClick={() => setLeaving(true)}>Resign</button><button className="btn text" onClick={() => change((m) => ({ ...m, settings: { ...m.settings, sound: !sound } }))}>{sound ? "Sound off" : "Sound on"}</button></>}</p>
      {gauge && <GaugeBox pack={pack} view={view} id={gauge} close={() => setGauge(null)} />}
    </div>
  );
}

/** The pile, sorted by whose job it is. */
function Stack({ pack, view, pick }: Office & { pick: (p: string) => void }) {
  const [dept, setDept] = useState<string | null>(null);
  const list = pack.papers.filter((p) => !dept || p.dept === dept).map((p) => ({ p, v: view.papers[p.id]! })).sort((a, b) => Number(!!a.v.no) - Number(!!b.v.no));
  return (<>
    <h2>Papers</h2>
    <div className="whose">{pack.posts.map((d) => { const c = view.cabinet[d.id]!; return <button key={d.id} aria-label={d.name} aria-pressed={dept === d.id} onClick={() => setDept(dept === d.id ? null : d.id)}><Person look={lookOf(c.person)} mood={moodOf(c.loyal)} crop="bust" /><span>{d.name}</span></button>; })}</div>
    <ul className="pile">{list.map(({ p, v }) => { const done = view.done.some((x) => x.measure === p.id); return <li key={p.id} className={v.no ? "shut" : ""}><button onClick={() => pick(p.id)}><Person look={lookOf(view.cabinet[p.dept]!.person)} crop="bust" /><span><b>{p.title}</b><small>{done && v.no ? "Done" : v.no ?? (p.minor ? "Small. Doesn't use up a turn" : WAY[p.way])}</small></span>{v.count && !v.no && <em className={v.count.ayes > v.count.noes ? "ok" : "bad"}>{v.count.ayes} to {v.count.noes}</em>}</button></li>; })}</ul>
  </>);
}
function Brief({ pack, view, busy, id, sign, back, other }: Office & { id: string; sign: (o?: string) => void; back: () => void; other: (p: string) => void }) {
  const p = pack.papers.find((x) => x.id === id)!, v = view.papers[id]!;
  const [opt, setOpt] = useState(p.options[0]?.id);
  const o = p.options.find((x) => x.id === opt);
  const person = (who: string) => pack.posts.flatMap((x) => x.people).find((x) => x.id === who)!;
  const swap = p.instead && pack.papers.find((x) => x.id === p.instead);
  const none = !p.minor && view.acts < 1;
  return (
    <div className="brief">
      <button className="btn text" onClick={back}>Back to the pile</button>
      <h2>{p.title}</h2><p className="brief-text">{p.brief}</p>
      {p.options.length > 0 && <div className="howfar" role="radiogroup" aria-label="How far">{p.options.map((x) => <button key={x.id} role="radio" aria-checked={x.id === opt} onClick={() => { setOpt(x.id); play("page"); }}>{x.label}</button>)}</div>}
      {o?.why && <p className="caption">{o.why}</p>}
      {view.level === "unkind" ? <p className="caption">Nobody will tell you what this does. They've all got an opinion.</p> : <Chips chips={o ? o.chips : p.chips} />}
      <div className="bothsides"><Said who={v.yes} name={person(v.yes).name} text={v.yesLine} tone="for" mood="glad" /><Said who={v.against} name={person(v.against).name} text={v.noLine} tone="against" mood="cross" flip /></div>
      {v.count && !v.no && <div className="tally" aria-label={`The whips expect ${v.count.ayes} for and ${v.count.noes} against`}><b>{v.count.ayes}</b><i><u style={{ width: `${(v.count.ayes / (v.count.ayes + v.count.noes)) * 100}%` }} /></i><b>{v.count.noes}</b></div>}
      <div className="moves">{v.no ? <p className="nope">{v.no}</p> : <button className="chunky sign" disabled={busy || none} onClick={() => sign(opt)}>{none ? "Nothing more this month" : p.way === "order" ? "Sign it" : p.way === "cabinet" ? "Put it through cabinet" : `Take it to the ${pack.lower}`}</button>}{swap && <button className="btn text" onClick={() => other(swap.id)}>Or: {swap.title.charAt(0).toLowerCase() + swap.title.slice(1)}</button>}</div>
      <details className="then"><summary>Ask the Cabinet Secretary</summary><p>{p.more}</p><p>{p.assume}</p></details>
      {p.then && <details className="then"><summary>What was really done</summary><p>{p.then.text}{p.then.source && <> <a href={p.then.source.url} target="_blank" rel="noreferrer">{p.then.source.title}</a></>}</p></details>}
    </div>
  );
}
function Calls({ view, act, busy }: Office) {
  const e: EventView | undefined = view.events[0];
  const talks = view.talks.filter((t) => t.state === "open");
  if (!e && !talks.length) return <><h2>Nobody on the line</h2><p>Enjoy it.</p></>;
  return (<>
    {e && <div className="call" key={e.id}><p className="because">{e.because}</p><h2>{e.title}</h2><p className="brief-text">{e.body}</p><div className="answers">{e.choices.filter((c) => c.open).map((c) => <button key={c.id} disabled={busy} onClick={() => { void act({ t: "answer", event: e.id, choice: c.id }); play("stamp"); }}>{c.label}</button>)}</div>{view.events.length > 1 && <p className="caption">{plural(view.events.length - 1, "more call")} waiting</p>}</div>}
    {!e && talks.map((t) => <Table key={t.id} t={t} busy={busy} offer={(terms) => act({ t: "offer", talks: t.id, terms })} />)}
  </>);
}
/** What last month did, the way the papers would have it. */
function FrontPage({ pack, view, done, gauge, ringing }: Office & { done: () => void; gauge: (i: Ind) => void; ringing: number }) {
  const first = view.month === 0;
  const notes = view.notes.filter((n) => n.month >= view.month - 1);
  const [lead, ...rest] = notes;
  const moved = view.gauges.map((v) => ({ v, d: pack.gauges.find((x) => x.id === v.id)!, by: v.now - v.was })).map((x) => ({ ...x, size: Math.abs(x.by) / (0.25 + Math.abs(x.d.start) * 0.03) })).filter((x) => x.size > 0.45).sort((a, b) => b.size - a.size).slice(0, 3);
  return (
    <article className="frontpage">
      <header><b>{PAPER[pack.id]}</b><span>{dateOf(pack, Math.max(0, view.month - (first ? 0 : 1)))}</span></header>
      {first ? <><h2>{pack.title}</h2><div className="cols">{pack.situation.map((p) => <p key={p}>{p}</p>)}</div></> : <><h2>{lead?.text ?? "A quiet month"}</h2>{!lead && <p>Nothing that anyone will write about.</p>}<div className="cols">{rest.map((n, i) => <p key={i} className={n.tone}>{n.text}</p>)}</div></>}
      {!first && moved.length > 0 && <ul className="shifted">{moved.map(({ v, d, by }) => <li key={v.id}><button onClick={() => gauge(v.id)}><span>{d.name}</span><b>{num(d, v.now)}</b><small className={shade(d, by)}>{signed(by, Math.max(1, d.digits))}</small></button></li>)}</ul>}
      <button className="chunky" onClick={done}>{first ? "Open the papers" : ringing ? "Answer the phone" : "Get to work"}</button>
    </article>
  );
}
const TEMPER: Record<Mood, string> = { glad: "Right behind you", calm: "Content", wary: "Has started taking notes", cross: "Unhappy, and telling people", furious: "Close to going" };
function Minister({ pack, view, act, busy, post, papers }: Office & { post: string; papers: (p: string) => void }) {
  const [swap, setSwap] = useState(false);
  const p = pack.posts.find((x) => x.id === post)!, c = view.cabinet[post]!, who = p.people.find((x) => x.id === c.person)!;
  const gone = view.left.filter((l) => l.post === post);
  const others = p.people.filter((x) => x.id !== c.person && !gone.some((l) => l.person === x.id));
  const m = moodOf(c.loyal);
  const wants = pack.papers.filter((x) => !view.papers[x.id]!.no && view.papers[x.id]!.yes === who.id)[0];
  return (
    <div className="minister">
      <Person look={lookOf(who.id)} mood={m} label={who.name} />
      <div><p className="because">{p.name}</p><h2>{who.name}</h2><p>{who.about}</p><p>{who.note}</p>
        <div className={`temper-bar ${m}`}><i><u style={{ width: `${c.loyal}%` }} /></i><b>{TEMPER[m]}</b></div>
        {gone.length > 0 && <p className="caption">{gone.map((l) => `${p.people.find((x) => x.id === l.person)!.name} ${l.how === "sacked" ? "was moved on" : "resigned"}, ${dateOf(pack, l.month, true)}`).join(". ")}.</p>}
        <div className="moves">{wants && <button className="chunky" onClick={() => papers(wants.id)}>{`Wants you to: ${wants.title.charAt(0).toLowerCase()}${wants.title.slice(1)}`}</button>}{others.length > 0 && !swap && <button className="btn text" onClick={() => setSwap(true)}>Replace them</button>}</div>
        {swap && <div className="bench">{others.map((x) => <button key={x.id} disabled={busy || view.acts < 1} onClick={() => { void act({ t: "sack", post, person: x.id }); play("stamp"); setSwap(false); }}><Person look={lookOf(x.id)} /><b>{x.name}</b><small>{x.note}</small></button>)}</div>}
      </div>
    </div>
  );
}
