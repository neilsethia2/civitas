"use client";
/** The folder: the story, the papers, and the telephone. */
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { LinkKind } from "../../../content/detective/types";
import type { PaperView } from "../../../server/detective";
import { plural } from "../../parts";
import { play } from "../../sound";
import type { Mood } from "../../people/draw";
import { useYou } from "../../people/dresser";
import { Person } from "../../people/person";
import { suspect } from "../../people/suspects";
import { join, onDesk, passageOf, pin, TIES, tie, unpin, type Night } from "./common";
import { Eyes } from "./night";

export interface Tying { from: string; as: LinkKind }
type Props = Night & { tying: Tying | null; setTying: (t: Tying | null) => void; show: { paper: string; n: number } | null; setShow: (s: null) => void; tab: FolderTab; setTab: (t: FolderTab) => void };
export type FolderTab = "story" | "papers" | "ask";
const TABS = [["story", "The story"], ["papers", "Papers"], ["ask", "Ask around"]] as const;

export function Papers({ id, open, act, busy, tying, setTying, show, setShow, tab, setTab }: Props) {
  const { view, desk } = open;
  const [doc, setDoc] = useState<string | null>(null);
  const [picked, pick] = useState<string | null>(null);
  const [news, setNews] = useState<string | null>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  useEffect(() => { sheet.current?.scrollTo(0, 0); }, [tab, doc]);
  useEffect(() => { if (picked) menu.current?.scrollIntoView({ block: "nearest" }); }, [picked]);
  useEffect(() => {
    if (!show) return;
    if (show.paper) { setTab("papers"); setDoc(show.paper); pick(`${show.paper}.${show.n}`); } else { setTab("ask"); }
    setShow(null);
  }, [show, setShow, setTab]);

  const choose = (at: string) => {
    setNews(null);
    if (!tying) { pick(picked === at ? null : at); return; }
    if (tying.from !== at) { join(id, tying.from, at, tying.as); play("page"); setNews("Tied together. It's on the board."); }
    setTying(null);
    pick(null);
  };
  const para = (at: string, text: string, n: ReactNode) => {
    const up = desk.pins.includes(at);
    return (
      <div key={at} className={`para${up ? " pinned" : ""}${picked === at || tying?.from === at ? " on" : ""}`}>
        <button className="num" aria-expanded={picked === at} aria-label={`Paragraph ${n}. ${up ? "Pinned. " : ""}Options`} onClick={() => choose(at)}>{n}</button>
        <p onClick={() => { if (window.getSelection()?.isCollapsed) choose(at); }}>{text}</p>
        {picked === at && !tying && <div className="para-menu" ref={menu}>
          <button onClick={() => { if (up) unpin(id, at); else { pin(id, at); play("page"); } pick(null); }}>{up ? "Take it down" : "Pin it up"}</button>
          {TIES.slice(0, 2).map(([k, , words]) => <button key={k} onClick={() => { setTying({ from: at, as: k }); pick(null); }}>This {words}...</button>)}
        </div>}
      </div>
    );
  };
  const paper = view.papers.find((p) => p.id === doc);
  const i = view.papers.findIndex((p) => p.id === doc);
  const untagged = view.papers.filter((p) => { const t = desk.tags[p.id]; return !t || t.firsthand === null || t.official === null; }).length;
  const go = (t: typeof tab) => { setTab(t); pick(null); setNews(null); play("page"); };
  return (
    <section className="folder" aria-label="The folder">
      <div className="tabs" role="tablist" aria-label="Folder">{TABS.map(([t, name]) => <button key={t} role="tab" id={`tab-${t}`} aria-selected={tab === t} aria-controls="file-sheet" onClick={() => go(t)}>{name}{t === "papers" && <b>{view.papers.length}</b>}</button>)}</div>
      <div className="sheet" ref={sheet} role="tabpanel" id="file-sheet" aria-labelledby={`tab-${tab}`}>
        {tying && <p className="clash" role="status">Now tap the passage that it {tie(tying.as)}. It can be in another paper, in an answer or on the board.<button onClick={() => setTying(null)}>Never mind</button></p>}
        {news && <p className="clash fine" role="status"><span>{news}</span><button onClick={() => setNews(null)}>Close</button></p>}
        {tab === "story" && <>
          <h2>{view.title}</h2>{view.intro.map((p) => <p key={p}>{p}</p>)}
          <h3>What's being alleged</h3>
          <ol className="alleged">{view.allegations.map((a) => <li key={a.id}><b>{a.text}.</b><span>{a.by}</span></li>)}</ol>
          <h3>Who's who</h3>
          <dl className="people">{view.people.map((p) => <div key={p.name}><dt>{p.name}</dt><dd>{p.about}</dd></div>)}</dl>
        </>}
        {tab === "papers" && (paper ? <>
          <div className="leaf"><button onClick={() => { setDoc(null); pick(null); }}>All papers</button><span><button disabled={i <= 0} onClick={() => { setDoc(view.papers[i - 1]!.id); pick(null); }}>Previous</button><button disabled={i >= view.papers.length - 1} onClick={() => { setDoc(view.papers[i + 1]!.id); pick(null); }}>Next</button></span></div>
          <article className={`doc ${paper.look ?? ""}`}><header><h2>{paper.name}</h2><p>{paper.from}</p><p>{paper.date}</p><p className="note">{paper.got}.</p></header>{paper.body.map((t, n) => para(`${paper.id}.${n + 1}`, t, n + 1))}</article>
          <Tags paper={paper} id={id} tag={desk.tags[paper.id]} />
        </> : <>
          <h2>Papers</h2>
          <p className="caption">Tap a paragraph to pin it up or tie it to another one.{untagged > 0 && ` You haven't said what sort of source ${untagged === 1 ? "one of them is" : `${untagged} of them are`}.`}</p>
          <ul className="index">{view.papers.map((p) => { const t = desk.tags[p.id]; const n = desk.pins.filter((x) => x.startsWith(`${p.id}.`)).length; return (
            <li key={p.id}><button onClick={() => setDoc(p.id)}><b>{p.name}</b><span>{p.from}</span><em>{p.date}{n > 0 && <><br />{n} pinned</>}{t && t.firsthand !== null && t.official !== null && <><br />sorted</>}</em></button></li>); })}</ul>
        </>)}
        {tab === "ask" && <Ask id={id} open={open} act={act} busy={busy} para={para} openPaper={(p) => { setTab("papers"); setDoc(p); }} />}
      </div>
    </section>
  );
}

function Tags({ paper, id, tag }: { paper: PaperView; id: string; tag?: { firsthand: boolean | null; official: boolean | null } }) {
  const set = (k: "firsthand" | "official", v: boolean) => onDesk(id, (d) => ({ ...d, tags: { ...d.tags, [paper.id]: { ...(d.tags[paper.id] ?? { firsthand: null, official: null }), [k]: v } } }));
  const row = (k: "firsthand" | "official", q: string, yes: string, no: string) => (
    <fieldset className="choice"><legend>{q}</legend><div>{([[true, yes], [false, no]] as const).map(([v, name]) => <label key={name}><input type="radio" name={`${k}-${paper.id}`} checked={tag?.[k] === v} onChange={() => set(k, v)} /><span>{name}</span></label>)}</div></fieldset>
  );
  return <div className="tagging">
    {row("firsthand", "Did whoever made this see it, do it or record it at the time?", "First hand", "Repeating somebody else")}
    {row("official", "Were they speaking for a public body?", "Official", "Not official")}
  </div>;
}

function Ask({ id, open, act, busy, para, openPaper }: Night & { para: (at: string, text: string, n: ReactNode) => ReactNode; openPaper: (p: string) => void }) {
  const { view, desk } = open;
  const [to, setTo] = useState(view.contacts[0]!.id);
  const [text, setText] = useState("");
  const [help, setHelp] = useState(false);
  const [facing, setFacing] = useState(false);
  const you = useYou();
  const who = view.contacts.find((c) => c.id === to)!;
  const gone = view.closed.includes(to);
  const heard = view.answers.filter((a) => a.to === to);
  const prompts = view.prompts.filter((p) => p.to === to);
  const mood = (k: string): Mood => (view.closed.includes(k) ? "furious" : view.answers.some((a) => a.to === k && a.faced) ? "cross" : view.answers.some((a) => a.to === k) ? "calm" : "wary");
  const send = async (say?: string) => { const v = await act(say ? { t: "lead", id: say } : { t: "ask", to, text }); if (v?.say?.tone === "fine") { setText(""); setHelp(false); play(v.turn ? "ring" : "right"); } };
  const face = async (at: string) => { const v = await act({ t: "face", to, with: at }); setFacing(false); play(v?.say?.tone === "fine" ? "stamp" : "wrong"); };
  const out = view.daysLeft < who.days;
  const stuck = !!view.turn;
  const cards = desk.pins.filter((p) => passageOf(view, desk, p));
  return <>
    <h2>Ask around</h2>
    <div className="line-up" role="radiogroup" aria-label="Who to ask">{view.contacts.map((c, i) => <label key={c.id} className={view.closed.includes(c.id) ? "gone" : ""}><input type="radio" name="contact" checked={to === c.id} onChange={() => { setTo(c.id); setHelp(false); setFacing(false); play("page"); }} /><span><Person look={suspect(`${view.caseId}.${c.id}`)} mood={mood(c.id)} crop="bust" flip={i % 2 === 1} /><b>{c.name}</b></span></label>)}</div>
    <div className="parley">
      <div className="them"><Person look={suspect(`${view.caseId}.${to}`)} mood={mood(to)} crop="seated" /><p><b>{who.name}</b>{who.who}</p></div>
      {heard.length > 0 && <ol className="transcript">{heard.map((a) => <li key={a.id}>
        <div className="mine"><p>{a.faced ? <>You put this in front of them. <em>{passageOf(view, desk, a.faced)?.text}</em></> : a.said}</p><Person look={you} crop="bust" flip /></div>
        {a.shut ? <p className="a">{a.text}</p> : para(a.id, a.text, "\u201C")}
        {a.paper && <button className="chunky small" onClick={() => openPaper(a.paper!)}>Read what they sent</button>}
      </li>)}</ol>}
      {gone ? <p className="miss" role="status">They aren't speaking to you any more.</p> : <form className="put" onSubmit={(e) => { e.preventDefault(); if (text.trim().length > 2) void send(); }}>
        <label htmlFor="ask-what">What do you want to know from {who.name}?</label>
        <div><input id="ask-what" value={text} maxLength={400} onChange={(e) => setText(e.target.value)} placeholder="In your own words" autoComplete="off" /><button className="chunky" disabled={busy || out || stuck || text.trim().length < 3}>Ask</button></div>
        <p className="caption">{out ? `This would take ${plural(who.days, "day")} and you haven't got ${who.days === 1 ? "one" : "them"}.` : `Takes ${plural(who.days, "day")}.`}</p>
      </form>}
      {view.say?.tone === "miss" && <p className="miss" role="status">{view.say.text}</p>}
      {!gone && <div className="tactics">
        {view.level !== "bad" && prompts.length > 0 && <button className="chunky small" aria-expanded={help} onClick={() => { setHelp(!help); setFacing(false); }}>What could I ask?</button>}
        <button className="chunky small red" aria-expanded={facing} disabled={view.daysLeft < 1 || stuck} onClick={() => { setFacing(!facing); setHelp(false); }}>Put something in front of them</button>
      </div>}
      {help && !gone && <div className="asks">{prompts.map((p) => <button key={p.id} disabled={busy || out || stuck} onClick={() => void send(p.id)}>{p.what}</button>)}</div>}
      {facing && !gone && <div className="facing"><p>{cards.length ? "Which one? It takes a day, and then they know that you've got it." : "Pin something up first. Then you can put it on the table."}</p>{cards.map((at) => { const p = passageOf(view, desk, at)!; return <button key={at} disabled={busy} onClick={() => void face(at)}><span>{p.text}</span><small>{p.where}</small></button>; })}</div>}
    </div>
    {view.level !== "quiet" && view.heat > 0 && <div className="liehow"><Eyes heat={view.heat} /><button className="chunky small" disabled={busy || !view.daysLeft || stuck} onClick={() => void act({ t: "wait" })}>Keep your head down for a day</button></div>}
    {view.happened.length > 0 && <details className="doorbook"><summary>Who's been to the door</summary><ol>{view.happened.map((h) => <li key={h.title}><b>{h.title}</b><p>{h.label} {h.after}</p></li>)}</ol></details>}
    {view.level !== "bad" && <div id="mags" className="magsbox"><Person look={suspect("mags")} crop="bust" /><div><h3>Mags, at the next desk</h3>
      {view.nudges.length ? <ul className="mags">{view.nudges.map((n) => <li key={n}>{n}</li>)}</ul> : <p>Thirty years of this. She'll tell you where she'd look.</p>}
      {view.nudgesLeft > 0 ? <button className="chunky small" disabled={busy || stuck} onClick={() => void act({ t: "nudge" })}>{view.nudges.length ? "Ask her again" : "Ask Mags"}</button> : <p className="caption">"That's all I've got. Go home and sleep on it."</p>}</div></div>}
  </>;
}
