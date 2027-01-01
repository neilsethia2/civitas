"use client";
import { useState } from "react";
import type { Ind } from "../../../content/pm/types";
import type { BillView, EventView, TalksView } from "../../../server/pm";
import { Choice, plural } from "../../parts";
import { play } from "../../sound";
import { Chips, dateOf, mood, num, personOf, signed, type Office } from "./common";

export interface Look { paper: (id: string) => void; gauge: (id: Ind) => void; room: (r: "desk" | "papers" | "cabinet" | "house" | "world") => void }
type Room = Office & { look: Look };
const WAYS = { order: "You can sign it yourself", cabinet: "Cabinet can agree it", money: "A money bill. If you lose it, you're out", bill: "A bill, through both Houses", amend: "It changes the Constitution. Two thirds of both Houses" } as const;

/* ---- the desk ---- */
export function Desk({ pack, view, act, busy, look }: Room) {
  const last = view.notes.filter((n) => n.month >= view.month - 1);
  const moved = view.gauges.map((v) => ({ v, g: pack.gauges.find((g) => g.id === v.id)!, by: v.now - v.was })).map((x) => ({ ...x, size: Math.abs(x.by) / (0.25 + Math.abs(x.g.start) * 0.03) })).filter((x) => x.size > 0.45).sort((a, b) => b.size - a.size).slice(0, 4);
  const table = view.talks.filter((t) => t.state === "open");
  const live = view.bills.filter((b) => typeof b.stage === "number");
  return (
    <div className="desk-room">
      {view.month === 0 && <section className="sheetlet first"><h2>Your first morning</h2><p>There are papers from every department under Papers. Each one says what it'd do and who'd fight it. You can do three big things a month. Small ones don't count. Nothing happens until you end the month.</p><div className="moves"><button className="btn gold" onClick={() => look.room("papers")}>Look at the papers</button></div></section>}
      {view.events.map((e) => <Letter key={e.id} e={e} onPick={(c) => { void act({ t: "answer", event: e.id, choice: c }); play("page"); }} busy={busy} />)}
      {table.map((t) => <Table key={t.id} t={t} busy={busy} offer={(terms) => act({ t: "offer", talks: t.id, terms })} />)}
      {view.month > 0 && <section className="sheetlet"><h2>What happened in {dateOf(pack, view.month - 1).split(" ")[0]}</h2>
        {last.length ? <ul className="happened">{last.map((n, i) => <li key={i} className={n.tone}>{n.text}</li>)}</ul> : <p>Nothing that anyone will write about.</p>}
        {moved.length > 0 && <ul className="shifted">{moved.map(({ v, g, by }) => <li key={v.id}><button onClick={() => look.gauge(v.id)}><span>{g.name}</span><b className="fig">{num(g, v.now)}</b><small className={mood(g, by)}>{signed(by, Math.max(1, g.digits))}</small></button></li>)}</ul>}</section>}
      {live.length > 0 && <section className="sheetlet"><h2>Before the House this month</h2><ul className="plain">{live.map((b) => <li key={b.measure}><button onClick={() => look.room("house")}><b>{b.title}</b><span>{b.held ? `Held up. Law in ${plural(b.held, "month")}` : b.count ? `${b.house}. The whips say ${b.count.ayes} to ${b.count.noes}` : ""}</span></button></li>)}</ul></section>}
      <section className="sheetlet"><h2>What you said you'd do</h2><ul className="mandate">{view.aims.map((a) => <li key={a.id} className={`g${a.got}`}>{a.text}<span>{["not yet", "partly", "yes, as things stand"][a.got]}</span></li>)}</ul></section>
      {view.coming.length > 0 && <section className="sheetlet quiet"><h2>Later, perhaps</h2>{view.coming.map((c) => <p key={c}>{c}</p>)}</section>}
    </div>
  );
}
function Letter({ e, onPick, busy }: { e: EventView; onPick: (c: string) => void; busy: boolean }) {
  return (
    <section className="letter" aria-label={e.title}>
      <h2>{e.title}</h2><p>{e.body}</p>
      <p className="because">{e.because}{e.source && <> <a href={e.source.url} target="_blank" rel="noreferrer">The record</a></>}</p>
      <div className="answers">{e.choices.filter((c) => c.open).map((c) => <button key={c.id} disabled={busy} onClick={() => onPick(c.id)}>{c.label}</button>)}</div>
    </section>
  );
}
function Table({ t, offer, busy }: { t: TalksView; offer: (terms: Record<string, string>) => Promise<unknown>; busy: boolean }) {
  const [terms, set] = useState<Record<string, string>>(() => Object.fromEntries(t.terms.map((k) => [k.id, t.chosen[k.id] ?? k.options[0]!.id])));
  const [open, setOpen] = useState(!!t.said);
  return (
    <section className="letter table" aria-label={t.title}>
      <h2>{t.title}</h2><p>{t.intro}</p>
      {t.said && <p className="reply" role="status">{t.said}</p>}
      {open ? <>
        {t.terms.map((k) => { const o = k.options.find((x) => x.id === terms[k.id])!; return <div key={k.id} className="term"><Choice label={k.label} value={terms[k.id]!} onChange={(v) => set({ ...terms, [k.id]: v })} options={k.options.map((x) => [x.id, x.label] as const)} />{o.chips.length > 0 && <Chips chips={o.chips} />}</div>; })}
        <div className="moves"><button className="btn gold" disabled={busy} onClick={() => { void offer(terms); play("page"); }}>Put it to them</button><p className="small">{t.rounds === 1 ? "This is the last time that they'll listen." : `They'll listen ${plural(t.rounds, "more time")}.`} It doesn't use up one of your three.</p></div>
      </> : <div className="answers"><button onClick={() => setOpen(true)}>Sit down with them</button></div>}
    </section>
  );
}

/* ---- papers ---- */
export function Papers({ pack, view, act, busy, look, open, setOpen }: Room & { open: string | null; setOpen: (p: string | null) => void }) {
  const [dept, setDept] = useState<string>("all");
  const [ready, setReady] = useState(false);
  const p = pack.papers.find((x) => x.id === open);
  if (p) return <PaperPage key={p.id} {...{ pack, view, act, busy, look }} id={p.id} back={() => setOpen(null)} />;
  const list = pack.papers.filter((x) => (dept === "all" || x.dept === dept) && (!ready || !view.papers[x.id]!.no));
  return (
    <div>
      <div className="find"><Choice label="Department" value={dept} onChange={setDept} options={[["all", "All"], ...pack.posts.map((d) => [d.id, d.name] as const)]} /><label className="fresh"><input type="checkbox" checked={ready} onChange={(e) => setReady(e.target.checked)} /> Only what I can do now</label></div>
      <ul className="paperlist">{list.map((x) => { const v = view.papers[x.id]!; const done = view.done.filter((d) => d.measure === x.id).at(-1); return (
        <li key={x.id} className={v.no ? "shut" : ""}><button onClick={() => setOpen(x.id)}><b>{x.title}</b><span>{x.minor ? "A small thing" : WAYS[x.way]}{v.count && !v.no ? `. The whips say ${v.count.ayes} to ${v.count.noes}` : ""}</span>{(done || v.no) && <em>{done && (!v.no || v.no.startsWith("You've")) ? `Done, ${dateOf(pack, done.month, true)}` : v.no}</em>}</button></li>); })}</ul>
      {!list.length && <p>Nothing that you can do at the moment.</p>}
    </div>
  );
}
function PaperPage({ id, back, pack, view, act, busy, look }: Room & { id: string; back: () => void }) {
  const p = pack.papers.find((x) => x.id === id)!;
  const v = view.papers[id]!;
  const [opt, setOpt] = useState(p.options[0]?.id);
  const [asked, ask] = useState<string[]>([]);
  const o = p.options.find((x) => x.id === opt);
  const yes = personOf(pack, v.yes)!, no = personOf(pack, v.against)!;
  const other = p.instead ? (pack.papers.find((x) => x.id === p.instead)?.title ?? view.talks.find((t) => t.id === p.instead)?.title) : null;
  const go = async () => { const r = await act({ t: "do", measure: id, option: opt }); if (r && !r.say) { play("right"); if (p.way === "order" || p.way === "cabinet") back(); else look.room("house"); } };
  const q = (k: string, label: string, text: string) => asked.includes(k) ? <div className="asked-q"><p className="you">{label}</p><p>{text}</p></div> : <button className="btn line" onClick={() => ask([...asked, k])}>{label}</button>;
  return (
    <article className="paperpage">
      <button className="btn text" onClick={back}>All papers</button>
      <h2>{p.title}</h2><p className="caption">{p.minor ? "A small thing. It doesn't use up one of your three." : `${WAYS[p.way]}.`}</p>
      <p className="brief-text">{p.brief}</p>
      {p.options.length > 0 && <Choice label="How far" value={opt!} onChange={setOpt} options={p.options.map((x) => [x.id, x.label] as const)} help={o?.why} />}
      <h3>What your officials expect</h3><Chips chips={o ? o.chips : p.chips} />
      <h3>Round the table</h3>
      <div className="voices"><blockquote className="for"><p>{v.yesLine}</p><footer>{yes.name}, {yes.post}</footer></blockquote><blockquote className="against"><p>{v.noLine}</p><footer>{no.name}, {no.post}</footer></blockquote></div>
      <div className="askbox"><p className="caption">Ask the Cabinet Secretary</p>{q("more", "Tell me more", p.more)}{q("assume", "What are we assuming?", p.assume)}{other && q("else", "What else could we do?", `There's another paper that gets at the same thing: ${other}.`)}</div>
      {v.count && !v.no && <p className="whip">If you brought it in today, the whips think that it'd be <b className="fig">{v.count.ayes}</b> to <b className="fig">{v.count.noes}</b> in the {pack.lower}.</p>}
      {p.then && <details className="then"><summary>What was really done</summary><p>{p.then.text}{p.then.source && <> <a href={p.then.source.url} target="_blank" rel="noreferrer">{p.then.source.title}</a></>}</p></details>}
      <div className="moves">{v.no ? <p className="nope">{v.no}</p> : <button className="btn gold" disabled={busy || (!p.minor && view.acts < 1)} onClick={() => void go()}>{p.way === "order" ? "Sign it" : p.way === "cabinet" ? "Put it through cabinet" : `Take it to the ${pack.lower}`}</button>}{!v.no && !p.minor && view.acts < 1 && <p className="small">You've done three big things this month.</p>}</div>
    </article>
  );
}

/* ---- cabinet ---- */
const temper = (x: number) => (x > 75 ? "Would walk through a wall for you" : x > 55 ? "Content" : x > 40 ? "Has started taking notes" : x > 27 ? "Unhappy, and telling people" : "Close to going");
export function Cabinet({ pack, view, act, busy }: Room) {
  const [change, setChange] = useState<string | null>(null);
  return (
    <div>
      <h2 className="room-title">Cabinet</h2><p className="caption">Each time you go against what one of them believes, they mind. It's worse if it's their own department. Changing a minister uses one of your three.</p>
      <ul className="ministers">{pack.posts.map((p) => { const c = view.cabinet[p.id]!; const who = p.people.find((x) => x.id === c.person)!; const gone = view.left.filter((l) => l.post === p.id); return (
        <li key={p.id}><p className="caption">{p.name}</p><h3>{who.name}</h3><p>{who.about} {who.note}</p>
          <div className="loyal"><i aria-hidden="true"><u style={{ width: `${c.loyal}%` }} /></i><span>{temper(c.loyal)}</span></div>
          {gone.length > 0 && <p className="caption">{gone.map((l) => `${p.people.find((x) => x.id === l.person)!.name} ${l.how === "sacked" ? "was moved on" : "resigned"}, ${dateOf(pack, l.month, true)}`).join(". ")}.</p>}
          {change === p.id ? <div className="swap">{p.people.filter((x) => x.id !== c.person && !gone.some((l) => l.person === x.id)).map((x) => <button key={x.id} disabled={busy || view.acts < 1} onClick={() => { void act({ t: "sack", post: p.id, person: x.id }); setChange(null); }}><b>{x.name}</b>{x.about} {x.note}</button>)}<button className="btn text" onClick={() => setChange(null)}>Leave it</button></div>
            : p.people.some((x) => x.id !== c.person && !gone.some((l) => l.person === x.id)) && <button className="btn text" onClick={() => setChange(p.id)}>Replace them</button>}</li>); })}</ul>
    </div>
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
export function House({ pack, view, act, busy, look }: Room) {
  const live = view.bills.filter((b) => typeof b.stage === "number"), past = view.bills.filter((b) => typeof b.stage !== "number");
  return (
    <div>
      <h2 className="room-title">Parliament</h2>
      {live.length === 0 && <><div className="chamber"><Arc pack={pack} chamber={0} /><p className="caption">The {pack.lower}. Your side is filled in. Nothing of yours is before it.</p></div><button className="btn line" onClick={() => look.room("papers")}>Find something to bring in</button></>}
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
        <div className="chamber"><Arc pack={pack} chamber={b.stage === 1 ? 1 : 0} by={b.count?.by} /><p className="count"><b className="fig">{b.count?.ayes}</b> ayes, <b className="fig">{b.count?.noes}</b> noes, by the whips' count</p><p className="caption">{b.house}, at the end of this month. {b.count?.need} {close ? "It's close enough that a bad lunch could settle it." : ""}</p></div>
        {(give.length > 0 || b.given.length > 0) && <div className="gives"><p className="caption">What you could give them for it</p>{b.given.map((g) => <p key={g} className="given">Agreed: {p.give.find((x) => x.id === g)!.text}</p>)}{give.map((g) => <button key={g.id} className="btn line" disabled={busy} onClick={() => void act({ t: "give", measure: b.measure, concession: g.id })}>{g.text}<small>for {pack.blocs.find((x) => x.id === g.to)!.name}</small></button>)}</div>}
      </>}
    </section>
  );
}

/* ---- abroad ---- */
const SIDES = [["trade", "Trade"], ["trust", "Trust"], ["security", "Security"]] as const;
export function World({ pack, view, look }: Room) {
  const abroad = pack.papers.filter((p) => [...p.chips, ...p.options.flatMap((o) => o.chips)].some((c) => pack.countries.some((k) => /more (trade|trust|security)/i.test(c.text) && c.text.includes(k.name.replace(/^(United States|Gulf states|The Gulf states)$/, "the")))) || p.dept === "external");
  return (
    <div>
      <h2 className="room-title">Abroad</h2><p className="caption">There's no single score for a friendship. Somebody can buy everything that you make and not believe a word you say.</p>
      <ul className="nations">{pack.countries.map((c) => { const v = view.countries.find((x) => x.id === c.id)!; return (
        <li key={c.id}><h3>{c.name}</h3><p>{c.about}</p><dl>{SIDES.map(([k, name]) => { const s = v.sides[k]; const d = s.now - s.was; return <div key={k}><dt>{name}</dt><dd><i aria-hidden="true"><u style={{ width: `${s.now}%` }} /><s style={{ left: `${s.was}%` }} /></i><span className={Math.abs(d) < 1.5 ? "" : d > 0 ? "better" : "worse"}>{Math.abs(d) < 1.5 ? "as it was" : d > 0 ? "better" : "worse"}</span></dd></div>; })}</dl>{v.why.length > 0 && SIDES.some(([k]) => Math.abs(v.sides[k].now - v.sides[k].was) >= 1.5) && <p className="caption">Because of: {v.why.join(", ")}.</p>}</li>); })}</ul>
      {abroad.length > 0 && <><h3>Papers that would change this</h3><ul className="paperlist">{abroad.map((p) => <li key={p.id} className={view.papers[p.id]!.no ? "shut" : ""}><button onClick={() => look.paper(p.id)}><b>{p.title}</b><span>{p.minor ? "A small thing" : WAYS[p.way]}</span>{view.papers[p.id]!.no && <em>{view.papers[p.id]!.no}</em>}</button></li>)}</ul></>}
    </div>
  );
}
