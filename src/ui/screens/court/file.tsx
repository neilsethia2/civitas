"use client";
/** The case file: a buff folder with tabs, and the papers inside it. */
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Side } from "../../../content/constitution/types";
import type { CaseFile } from "../../../server/court";
import { plural } from "../../parts";
import { play } from "../../sound";
import { onCase } from "../../store";
import { counselName, placeOf, spoken, toggleCite, type Desk, type Target } from "./common";

const TABS = [["story", "The story"], ["papers", "Papers"], ["sides", "Arguments"], ["law", "Law"], ["notes", "Notes"]] as const;
type Tab = (typeof TABS)[number][0];

export function FilePane({ file, open, act, busy, target }: Desk & { target: Target | null }) {
  const [tab, setTab] = useState<Tab>("story");
  const [doc, setDoc] = useState<string | null>(null);
  const [picked, pick] = useState<string | null>(null);
  const [first, setFirst] = useState<string | null>(null);
  const [news, setNews] = useState<{ tone: string; text: string } | null>(null);
  const { view, pins } = open;
  const sheet = useRef<HTMLDivElement>(null);
  useEffect(() => { sheet.current?.scrollTo(0, 0); }, [tab, doc]);
  const menu = useRef<HTMLDivElement>(null);
  useEffect(() => { if (picked) menu.current?.scrollIntoView({ block: "nearest" }); }, [picked]);
  const pinned = (id: string) => pins.includes(id);
  const pin = (id: string) => onCase(file.id, (c) => ({ ...c, pins: pinned(id) ? c.pins.filter((p) => p !== id) : [...c.pins, id] }));

  const choose = async (id: string) => {
    setNews(null);
    if (!first) { pick(picked === id ? null : id); return; }
    if (first === id) { setFirst(null); return; }
    const next = await act({ t: "flag", a: first, b: id });
    setFirst(null);
    pick(null);
    if (next?.say) { setNews(next.say); play(next.say.tone === "fine" ? "right" : "page"); }
  };
  const para = (id: string, text: string, n: ReactNode) => (
    <div key={id} className={`para${pinned(id) ? " pinned" : ""}${picked === id || first === id ? " on" : ""}`}>
      <button className="num" aria-expanded={picked === id} aria-label={`Paragraph ${n}. ${pinned(id) ? "Pinned. " : ""}Options`} disabled={busy} onClick={() => void choose(id)}>{n}</button>
      <p onClick={() => { if (window.getSelection()?.isCollapsed) void choose(id); }}>{text}</p>
      {picked === id && !first && (
        <div className="para-menu" ref={menu}>
          {target && <button onClick={() => { toggleCite(file.id, target, id); play("page"); pick(null); }}>{target.get(open.work).includes(id) ? `Take out of ${target.label}` : `Cite in ${target.label}`}</button>}
          <button onClick={() => { pin(id); pick(null); }}>{pinned(id) ? "Unpin" : "Pin it"}</button>
          {view.role !== "researcher" && <button onClick={() => { setFirst(id); pick(null); setNews(null); }}>This doesn't fit with another passage</button>}
        </div>
      )}
    </div>
  );
  const go = (t: Tab) => { setTab(t); pick(null); play("page"); };
  const paper = file.documents.find((d) => d.id === doc);
  const at = file.documents.findIndex((d) => d.id === doc);
  const side = (s: Side) => (
    <section key={s} className="side">
      <h3>{counselName(file, s)}<small>for {file.names[s]}</small></h3>
      {file.arguments[s].map((a) => <div key={a.id} className="point"><h4>{a.head}</h4><p>{spoken(a.body, file.jurisdiction, open.lady)}</p></div>)}
    </section>
  );

  return (
    <section className="folder" aria-label="The case file">
      <div className="tabs" role="tablist" aria-label="Case file">{TABS.map(([t, name]) => (
        <button key={t} role="tab" id={`tab-${t}`} aria-selected={tab === t} aria-controls="file-sheet" onClick={() => go(t)}>{name}{t === "notes" && pins.length > 0 && <b>{pins.length}</b>}</button>))}</div>
      <div className="sheet" ref={sheet} role="tabpanel" id="file-sheet" aria-labelledby={`tab-${tab}`}>
        {first && <p className="clash" role="status">Now tap the passage it clashes with. It can be in another paper or in an answer.<button onClick={() => setFirst(null)}>Never mind</button></p>}
        {news && <p className={`clash ${news.tone}`} role="status"><span>{news.text}</span><button onClick={() => setNews(null)}>Close</button></p>}

        {tab === "story" && <>
          <h2>{file.short}</h2>
          <p className="caption">{file.title}. {file.number}</p>
          {file.intro.map((p) => <p key={p}>{p}</p>)}
          <h3>Who's who</h3>
          <dl className="people">{file.parties.map((p) => <div key={p.name}><dt>{p.name}</dt><dd>{p.about}</dd></div>)}</dl>
          <h3>What happened when</h3>
          <ol className="dates">{file.chronology.map((c) => <li key={c.when + c.what}><b>{c.when}</b><span>{c.what}</span></li>)}</ol>
        </>}

        {tab === "papers" && !paper && <>
          <h2>Papers on file</h2>
          <p className="caption">Tap any paragraph to pin it, cite it, or set it against another.</p>
          <ol className="index">{file.documents.map((d) => <li key={d.id}><button onClick={() => { setDoc(d.id); play("page"); }}><b>{d.name}</b><span>{d.from}</span><em>{d.date}</em></button></li>)}
            {view.role !== "researcher" && <li><button disabled={!view.asked.length} onClick={() => setDoc("answers")}><b>{file.form === "live" ? "Evidence given in court" : "Answers to the court's questions"}</b><span>{view.asked.length ? plural(view.asked.length, "answer") : "Nothing yet. Ask something at your desk."}</span></button></li>}</ol>
          {doc === "answers" && <div className="doc typed"><h2>{file.form === "live" ? "Transcript" : "Answers"}</h2>{view.asked.map((a) => (
            <div key={a.id}><p className="q">{a.said}</p>{para(a.id, spoken(a.answer, file.jurisdiction, open.lady), file.people.find((p) => p.id === a.to)!.name.split(" ").at(-1)!.replace(",", ""))}</div>))}</div>}
        </>}
        {tab === "papers" && paper && <>
          <div className="leaf"><button onClick={() => setDoc(null)}>All papers</button><span><button disabled={at === 0} onClick={() => setDoc(file.documents[at - 1]!.id)}>Previous</button><button disabled={at === file.documents.length - 1} onClick={() => setDoc(file.documents[at + 1]!.id)}>Next</button></span></div>
          <article className={`doc ${paper.look ?? ""}`}>
            <header><h2>{paper.name}</h2><p>{paper.from}</p><p>{paper.date}</p>{paper.note && <p className="note">{paper.note}</p>}</header>
            {paper.body.map((t, i) => para(`${paper.id}.${i + 1}`, t, i + 1))}
          </article>
        </>}

        {tab === "sides" && <>{side("petitioner")}{side("respondent")}</>}
        {tab === "law" && <LawBook file={file} />}

        {tab === "notes" && <>
          <h2>Your notes</h2>
          {!pins.length && <p>Nothing pinned. Open a paper and tap a paragraph to keep it here.</p>}
          {pins.map((id) => { const p = placeOf(file, view, id); return p && <div key={id} className="pin-note"><p>{spoken(p.text, file.jurisdiction, open.lady)}</p><footer><span>{p.where}</span><button onClick={() => pin(id)}>Unpin</button></footer></div>; })}
          {view.flags.length > 0 && <><h3>Things you've set side by side</h3>{view.flags.map((f) => { const a = placeOf(file, view, f.a); const b = placeOf(file, view, f.b); return a && b && (
            <div key={f.a + f.b} className={`pair ${f.why ? "hit" : ""}`}><p><b>{a.where}</b> and <b>{b.where}</b></p><p>{f.why ?? "Both of these can be true."}</p></div>); })}</>}
        </>}
      </div>
    </section>
  );
}

export function LawBook({ file }: { file: CaseFile }) {
  return <>
    <h2>The texts</h2>
    <dl className="texts">{file.provisions.map((p) => <div key={p.id}><dt>{p.name}{p.reality === "fictional" && <small>invented for this case</small>}</dt><dd>{p.says}{p.source && <a href={p.source.url} target="_blank" rel="noreferrer">{p.source.title}</a>}</dd></div>)}</dl>
    <h2>Judgments</h2>
    <p className="caption">All of these are real. Not all of them help.</p>
    {file.precedents.map((p) => (
      <details key={p.id} className="report"><summary><b>{p.name}</b><span>{p.cite}. {p.court}, {p.year}</span></summary>
        <p>{p.facts}</p><p><b>Held.</b> {p.held}</p><p className="src"><a href={p.source.url} target="_blank" rel="noreferrer">{p.source.title}</a></p></details>))}
  </>;
}
