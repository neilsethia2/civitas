"use client";
import { useEffect, useMemo, useState } from "react";
import { GAMES } from "../../content/games";
import { CATEGORIES, FORMATS, type Category, type Format } from "../../content/types";
import { achievements, addDays, dayNumber, levelFor, longestStreak, streak } from "../../engine/progress";
import type { PracticeOptions, Today } from "../../server/service";
import {
  Choice, Countdown, GameEmblem, longDate, MARK_WORDS, MarkIcon, Marks, plural, Quote, Seal, shortDate, useToday, WorldMap,
} from "../parts";
import { Go, usePlatform } from "../platform";
import { play } from "../sound";
import { BLANK, canSave, change, drop, EMBLEMS, INKS, setSetting, totalXp, useMemory, useReady, type Ink } from "../store";
import { About, PracticeTable } from "./play";

const LAUNCH = "2027-01-01";

function useTodaysCard() {
  const { api } = usePlatform();
  const today = useToday();
  const [card, setCard] = useState<Today | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    if (!today) return;
    let live = true;
    api({ op: "today", today }).then((t) => live && (setCard(t), setError(null))).catch((e: Error) => live && setError(e.message));
    return () => { live = false; };
  }, [api, today]);
  return { today, card, error };
}

/* ---------- home ---------- */

const BLANKS: Record<Format, string> = { speaker: "who?", event: "on what occasion?", institution: "which body?", context: "what had happened?", attribution: "who, really?" };

function TodaySlip() {
  const { today, card, error } = useTodaysCard();
  const m = useMemory();
  const saved = today ? m.active[`daily:${today}`]?.view : undefined;
  const finished = saved?.marks.every((x) => x !== null);
  const begun = saved && !finished;
  return (
    <section className="slip" aria-labelledby="slip-title">
      <div className="slip-top"><h2 id="slip-title">Today's five</h2><span>{card && `No. ${card.number}`}{today && `, ${shortDate(today)}`}</span></div>
      {finished && saved ? (
        <>
          <p className="slip-score"><b className="fig">{saved.score}</b> out of {saved.max}</p>
          <Marks marks={saved.marks} />
          <p className="slip-next">Next five in <Countdown /></p>
          <Go to="/daily" className="btn ink">See your answers</Go>
        </>
      ) : error ? <p>{error}</p> : (
        <>
          {card ? <Quote as="p" text={card.quote} opens={card.opens} ends={card.ends} /> : <><span className="bone" /><span className="bone short" /></>}
          <div className="slip-sign" aria-hidden="true"><i /><em>{card ? BLANKS[card.format] : "who?"}</em></div>
          {begun && <Marks marks={saved.marks} index={saved.index} />}
          <Go to="/daily" className="btn ink">{begun ? `Carry on from question ${saved.index + 1}` : "Play today's five"}</Go>
        </>
      )}
    </section>
  );
}

export function Home() {
  const m = useMemory();
  const ready = useReady();
  const entries = useMemo(() => Object.values(m.notebook), [m.notebook]);
  const placed = entries.filter((e) => e.reveal.at).length;
  return (
    <>
      <section className="hero">
        <WorldMap entries={entries} />
        <div className="hero-words">
          <h1>Five games about how power works</h1>
          <p>Govern a country, argue a case, settle a crisis, follow the paper trail. All five are open.</p>
          <p className="map-key">{ready && placed > 0
            ? `${placed === 1 ? "One quotation, pinned where it was" : `${placed} quotations, each pinned where it was`} first said. Tap a pin. The shading is where it's night right now.`
            : "Every quotation you meet gets pinned here, where it was first said. The shading is where it's night right now."}</p>
        </div>
        <TodaySlip />
      </section>
      <section className="games" aria-labelledby="games-title">
        <h2 id="games-title">The games</h2>
        <ul>
          {GAMES.map((g) => {
            const body = <><GameEmblem name={g.emblem} /><div><h3>{g.name}</h3><p>{g.line}</p></div><span className="state">{g.open ? "Play" : g.state}</span></>;
            return <li key={g.id} className={g.open ? "open" : ""}>{g.open ? <Go to={g.to}>{body}</Go> : <div>{body}</div>}</li>;
          })}
        </ul>
      </section>
    </>
  );
}

/* ---------- Who Said It? ---------- */

export function WhoSaidIt() {
  const { today, card } = useTodaysCard();
  const m = useMemory();
  const past = useMemo(() => {
    if (!today) return [];
    const n = Math.min(30, dayNumber(today) - dayNumber(LAUNCH));
    return Array.from({ length: Math.max(0, n) }, (_, i) => addDays(today, -i - 1));
  }, [today]);
  return (
    <div className="page">
      <div className="landing">
        <div>
          <h1>Who Said It?</h1>
          <p className="lead">Five quotations every day, and a blank line under each one. Nobody gives you four options. You type the answer.</p>
          <div className="moves"><Go to="/daily" className="btn gold">Today's five</Go><Go to="/practice" className="btn line">Practise</Go></div>
        </div>
        <TodaySlip />
      </div>

      <h2>How it's scored</h2>
      <ul className="rules">
        <li><b className="fig">100</b><p>for a right answer first time. There's no clock.</p></li>
        <li><b className="fig">-10</b><p>for each wrong answer. You get four tries.</p></li>
        <li><b className="fig">-20</b><p>for each hint. There are three, and each says more than the last.</p></li>
        <li><b className="fig">0</b><p>for anything half right. You'll be asked for the other half instead.</p></li>
      </ul>
      <p className="small">Surnames are fine when there's only one person you could mean. So are small spelling slips.</p>

      <h2>Past days</h2>
      {past.length ? (
        <ul className="past">{past.map((d) => {
          const p = m.played.find((x) => x.key === `daily:${d}`);
          return <li key={d}><Go to={`/daily/${d}`}><span>{shortDate(d)}</span>{p ? <><Marks marks={p.marks} /><b className="fig">{p.score}</b></> : <em>Not played</em>}</Go></li>;
        })}</ul>
      ) : <p>Today's set is the first one. It'll be here tomorrow, along with any day you miss. Old days don't count towards your run.</p>}
      {card && <p className="small">There are {card.poolSize} questions so far. Thirty make up the daily rotation, so the sets start again every six days until more are added.</p>}
    </div>
  );
}

/* ---------- practice ---------- */

const DEFAULTS: PracticeOptions = { categories: [], formats: [], region: "all", level: "all", length: 5, attempts: 4, hints: true };
const PRESETS: [string, string, Partial<PracticeOptions>][] = [
  ["Anything", "Five from the whole pool", {}],
  ["India only", "Ten, from 1906 to the 1990s", { region: "india", length: 10 }],
  ["Viva", "One try, no hints", { attempts: 1, hints: false, length: 10 }],
  ["Spot the fake", "Misquotations", { formats: ["attribution"] }],
];
const fits = (o: PracticeOptions, c: Today["catalogue"][number]) =>
  (!o.categories.length || o.categories.includes(c.category as Category)) &&
  (!o.formats.length || o.formats.includes(c.format as Format)) &&
  (o.region === "all" || c.region === o.region) &&
  (o.level === "all" || (c.difficulty <= 1 ? "easy" : c.difficulty <= 2 ? "medium" : "hard") === o.level);

export function Practice() {
  const { card, error } = useTodaysCard();
  const m = useMemory();
  const ready = useReady();
  const [o, set] = useState<PracticeOptions>(DEFAULTS);
  const [playing, setPlaying] = useState(false);
  const [round, setRound] = useState(0);
  const saved = m.active.practice?.view;
  const unfinished = saved && !saved.done;
  if (!ready) return <div className="wait"><span className="bone" /></div>;
  if (playing || saved?.done) return <PracticeTable key={round} options={o} onAgain={() => { drop("practice"); setPlaying(true); setRound((r) => r + 1); }} />;

  const n = card ? card.catalogue.filter((c) => fits(o, c)).length : 0;
  const has = (k: "category" | "format", v: string) => card?.catalogue.some((c) => c[k] === v) ?? true;
  const toggle = <K extends "categories" | "formats">(k: K, v: PracticeOptions[K][number]) =>
    set((p) => ({ ...p, [k]: (p[k] as string[]).includes(v) ? (p[k] as string[]).filter((x) => x !== v) : [...p[k], v] }));
  return (
    <div className="page">
      <h1>Practise</h1>
      <p className="lead">Set it up how you like. Today's five are kept out so nothing is spoiled.</p>
      {unfinished && (
        <div className="resume"><p>You left a round at question {saved.index + 1} of {saved.total}.</p><button className="btn gold" onClick={() => setPlaying(true)}>Carry on</button><button className="btn text" onClick={() => drop("practice")}>Drop it</button></div>
      )}
      <div className="presets">{PRESETS.map(([name, what, p]) => (
        <button key={name} type="button" onClick={() => set({ ...DEFAULTS, ...p })} aria-pressed={JSON.stringify(o) === JSON.stringify({ ...DEFAULTS, ...p })}><b>{name}</b><span>{what}</span></button>
      ))}</div>
      <div className="setup">
        <Choice label="From" value={o.region} onChange={(region) => set({ ...o, region })} options={[["all", "Everywhere"], ["india", "India"], ["world", "The rest of the world"]]} />
        <Choice label="How hard" value={o.level} onChange={(level) => set({ ...o, level })} options={[["all", "A mix"], ["easy", "Well known"], ["medium", "Fair"], ["hard", "Hard"]]} />
        <Choice label="How many" value={o.length} onChange={(length) => set({ ...o, length })} options={[[5, "5"], [10, "10"], [20, "20"]]} />
        <Choice label="Tries each" value={o.attempts} onChange={(attempts) => set({ ...o, attempts })} options={[[4, "4"], [2, "2"], [1, "1"]]} />
        <Choice label="Hints" value={o.hints} onChange={(hints) => set({ ...o, hints })} options={[[true, "Allowed"], [false, "None"]]} />
        <fieldset className="choice wide"><legend>Kind of question</legend><div>{(Object.keys(FORMATS) as Format[]).map((f) => (
          <label key={f}><input type="checkbox" disabled={!has("format", f)} checked={o.formats.includes(f)} onChange={() => toggle("formats", f)} /><span>{FORMATS[f]}</span></label>))}</div></fieldset>
        <fieldset className="choice wide"><legend>Subject</legend><div>{(Object.keys(CATEGORIES) as Category[]).map((c) => (
          <label key={c}><input type="checkbox" disabled={!has("category", c)} checked={o.categories.includes(c)} onChange={() => toggle("categories", c)} /><span>{CATEGORIES[c]}</span></label>))}</div>
          <p>Pick none to get all of them.</p></fieldset>
      </div>
      <div className="go-bar">
        <p aria-live="polite">{error ?? (!card ? "Counting" : n === 0 ? "Nothing fits all of that. Loosen something." : n < o.length ? `Only ${plural(n, "question")} ${n === 1 ? "fits" : "fit"}, so it'll be a short round.` : `${n} questions fit.`)}</p>
        <button className="btn gold" disabled={n === 0} onClick={() => { drop("practice"); play("page"); setRound((r) => r + 1); setPlaying(true); }}>Start</button>
      </div>
    </div>
  );
}

/* ---------- notebook ---------- */

export function Notebook() {
  const { notebook } = useMemory();
  const ready = useReady();
  const [show, setShow] = useState<"all" | "missed" | "helped" | "clean">("all");
  const [find, setFind] = useState("");
  const all = Object.values(notebook).sort((a, b) => b.first.localeCompare(a.first));
  const q = find.trim().toLowerCase();
  const list = all.filter((e) => (show === "all" || e.best === show) &&
    (!q || [e.reveal.quote, e.reveal.answer, e.reveal.occasion, e.reveal.place ?? "", e.reveal.context].some((t) => t.toLowerCase().includes(q))));
  if (!ready) return <div className="wait"><span className="bone" /></div>;
  return (
    <div className="page">
      <h1>Notebook</h1>
      {!all.length ? <><p className="lead">Every quotation you meet is written down here with its date, its occasion and where it was checked.</p><Go to="/daily" className="btn gold">Play today's five</Go></> : (
        <>
          <p className="lead">{plural(all.length, "quotation")} so far.</p>
          <div className="filters">
            <input type="search" id="find" value={find} onChange={(e) => setFind(e.target.value)} placeholder="Search words, people or places" aria-label="Search your notebook" />
            <Choice label="Show" value={show} onChange={setShow} options={[["all", "All"], ["clean", "Unaided"], ["helped", "With hints"], ["missed", "Missed"]]} />
          </div>
          {!list.length && <p>Nothing here matches that.</p>}
          <ol className="notes">{list.map((e) => (
            <li key={e.reveal.id}>
              <Quote text={e.reveal.quote} opens={e.reveal.opens} ends={e.reveal.ends} />
              <p className="note-who"><MarkIcon mark={e.best} /><b>{e.reveal.answer}</b></p>
              <details><summary>The story behind it</summary><About r={e.reveal} /></details>
            </li>))}</ol>
        </>
      )}
    </div>
  );
}

/* ---------- profile ---------- */

export function Profile() {
  const m = useMemory();
  const ready = useReady();
  const today = useToday();
  if (!ready) return <div className="wait"><span className="bone" /></div>;
  const xp = totalXp(m);
  const lv = levelFor(xp);
  const daily = m.played.filter((p) => p.kind === "daily");
  const dates = daily.map((p) => p.date);
  const met = Object.values(m.notebook).map((e) => ({ format: e.reveal.format, region: e.reveal.region, best: e.best }));
  const right = met.filter((x) => x.best !== "missed").length;
  const subjects = (Object.keys(CATEGORIES) as Category[]).map((c) => {
    const es = Object.values(m.notebook).filter((e) => e.reveal.category === c);
    return { c, met: es.length, right: es.filter((e) => e.best !== "missed").length };
  }).filter((s) => s.met > 0).sort((a, b) => b.right / b.met - a.right / a.met || b.met - a.met);
  return (
    <div className="page">
      <div className="who">
        <Seal emblem={m.emblem} ink={m.ink} size={96} />
        <div>
          <label htmlFor="name">Your name here</label>
          <input id="name" maxLength={24} value={m.name} placeholder="Guest" onChange={(e) => change((x) => ({ ...x, name: e.target.value }))} />
          <div className="level"><p>Level {lv.level}</p><div role="progressbar" aria-valuenow={lv.into} aria-valuemin={0} aria-valuemax={lv.needs} aria-label="Progress to the next level"><i style={{ width: `${(lv.into / lv.needs) * 100}%` }} /></div><p className="fig">{lv.into} / {lv.needs} XP</p></div>
        </div>
      </div>
      <div className="seals">
        <fieldset><legend>Seal</legend>{EMBLEMS.map((e) => <label key={e} title={e}><input type="radio" name="emblem" checked={m.emblem === e} onChange={() => change((x) => ({ ...x, emblem: e }))} aria-label={e} /><Seal emblem={e} ink={m.ink} size={44} /></label>)}</fieldset>
        <fieldset><legend>Ink</legend>{(Object.keys(INKS) as Ink[]).map((i) => <label key={i} title={i}><input type="radio" name="ink" checked={m.ink === i} onChange={() => change((x) => ({ ...x, ink: i }))} aria-label={i} /><span className="ink-dot" style={{ background: INKS[i] }} /></label>)}</fieldset>
      </div>

      <h2>Record</h2>
      <dl className="tally">
        <div><dt>Days running</dt><dd className="fig">{today ? streak(dates, today) : 0}</dd></div>
        <div><dt>Longest run</dt><dd className="fig">{longestStreak(dates)}</dd></div>
        <div><dt>Dailies finished</dt><dd className="fig">{daily.length}</dd></div>
        <div><dt>Best day</dt><dd className="fig">{Math.max(0, ...daily.map((p) => p.score))}</dd></div>
        <div><dt>Quotations got right</dt><dd className="fig">{right}<small> of {met.length}</small></dd></div>
      </dl>

      {subjects.length > 0 && <><h2>By subject</h2><ul className="bars">{subjects.map((s) => (
        <li key={s.c}><span>{CATEGORIES[s.c]}</span><div><i style={{ width: `${(s.right / s.met) * 100}%` }} /></div><b className="fig">{s.right}/{s.met}</b></li>))}</ul></>}

      <h2>Achievements</h2>
      <ul className="badges">{achievements(m.played, met, m.sittings, m).map((a) => (
        <li key={a.id} className={a.have >= a.need ? "won" : ""}><MarkIcon mark={a.have >= a.need ? "clean" : null} /><div><b>{a.name}</b><p>{a.how}</p></div><span className="fig">{a.have}/{a.need}</span></li>))}</ul>

      {m.played.length > 0 && <><h2>Lately</h2><ul className="past">{[...m.played].reverse().slice(0, 10).map((p, i) => (
        <li key={i}><div><span>{p.kind === "practice" ? "Practice" : `Daily no. ${p.number}`}, {shortDate(p.date)}</span><Marks marks={p.marks} /><b className="fig">{p.score}</b></div></li>))}</ul></>}
    </div>
  );
}

/* ---------- preferences ---------- */

export function Preferences() {
  const m = useMemory();
  const s = m.settings;
  const [asking, ask] = useState(false);
  const [copied, setCopied] = useState("");
  return (
    <div className="page">
      <h1>Preferences</h1>
      <div className="setup">
        <Choice label="Reading room" value={s.look} onChange={(v) => setSetting("look", v)} options={[["auto", "Match my device"], ["light", "Daylight"], ["dark", "After dark"]]} />
        <Choice label="Text size" value={s.size} onChange={(v) => setSetting("size", v)} options={[["small", "Smaller"], ["normal", "Normal"], ["large", "Larger"]]} />
        <Choice label="Lettering for quotations" value={s.lettering} onChange={(v) => setSetting("lettering", v)} options={[["book", "Book"], ["plain", "Plain"], ["typescript", "Typewriter"]]} />
        <Choice label="Movement" value={s.motion} onChange={(v) => setSetting("motion", v)} options={[["auto", "Match my device"], ["still", "Keep it still"]]} />
        <Choice label="Sound" value={s.sound} onChange={(v) => { setSetting("sound", v); if (v) play("right"); }} options={[[false, "Off"], [true, "On"]]} />
        {s.sound && <div className="choice"><label htmlFor="volume">Volume</label><input id="volume" type="range" min={0} max={1} step={0.1} value={s.volume} onChange={(e) => setSetting("volume", Number(e.target.value))} onPointerUp={() => play("right")} /></div>}
      </div>
      <div className="sample"><Quote text="Power tends to corrupt and absolute power corrupts absolutely." opens={false} ends={false} /><p>A quotation will look like this.</p></div>

      <h2>Your data</h2>
      <p>There's no account yet, so nobody else has any of this. It's in this browser and it goes if you clear it.</p>
      {!canSave() && <p className="trouble">This browser isn't letting the game save anything, so your progress will go when you close the tab.</p>}
      <div className="moves">
        <button className="btn line" onClick={async () => { try { await navigator.clipboard.writeText(JSON.stringify(m, null, 2)); setCopied("Copied. Paste it somewhere safe."); } catch { setCopied("Your browser wouldn't allow the copy."); } }}>Copy everything you have on me</button>
        {asking ? <span className="sure">This wipes your scores, notebook and run. <button className="btn text danger" onClick={() => { change(() => BLANK); ask(false); }}>Erase it all</button><button className="btn text" onClick={() => ask(false)}>Leave it</button></span>
          : <button className="btn text" onClick={() => ask(true)}>Erase my progress</button>}
      </div>
      {copied && <p role="status">{copied}</p>}
    </div>
  );
}

/* ---------- sources ---------- */

export function Sources() {
  const { card } = useTodaysCard();
  const { notebook } = useMemory();
  const met = Object.values(notebook).sort((a, b) => a.reveal.answer.localeCompare(b.reveal.answer));
  return (
    <div className="page prose">
      <h1>Where it all comes from</h1>
      <h2>The Constitution Challenge</h2>
      <p>The people, places and papers in each case are invented, and so are a few of the Acts and by-laws. Those are marked as invented in the case file. The constitutions, the other statutes and every judgment in the library are real. Each one links to where it was looked up, under Law in the case file.</p>
      <p>They were checked against published judgments, official texts and reliable reports of them. Several were read in extract and not from first page to last, and no lawyer has gone through them yet. That has to happen before this opens to the public.</p>
      <p>Your writing is marked by fixed rules that look for particular points. No AI reads it.</p>
      <h2>The Prime Minister Simulator</h2>
      <p>India in June 1991 and the United Kingdom in May 2010 begin with the real figures, and with what was really done afterwards. Each one links to where it was looked up. A few couldn't be traced, and those say so when you open the number. The ministers and everyone else who speaks are invented.</p>
      <p>What each decision does to each number is our own judgement. To keep it honest we ran the real decisions through the model, and the page before you take office prints what it got next to what happened. It's for seeing how things pull on each other. It can't tell you what would really have happened.</p>
      <h2>Political Detective and Crisis Room</h2>
      <p>All of it is invented: the countries, the towns, the people, the companies and every document. If a name belongs to somebody real, that's an accident. The studies and statistics in the papers are invented too, so please don't quote them.</p>
      <h2>Who Said It?</h2>
      <p className="lead">Every quotation in Who Said It? is real, or is labelled as one people get wrong.</p>
      <p>Each was looked up in a source before it went in: a transcript, a debate record, a treaty text or the printed book where one could be found, and a reliable account of it where one couldn't. The source is printed with the answer so you can check it yourself.</p>
      <p>{card ? `There are ${card.poolSize} questions. ${card.approved === 0 ? "None has been signed off by a second person yet, which has to happen before this opens to the public." : `${card.approved} ${card.approved === 1 ? "has" : "have"} been signed off by a second person.`}` : ""}</p>
      <p>Where a line was translated, or versions differ, the answer says so. Excerpts are short on purpose.</p>
      <p>Your answers are checked by fixed rules, the same for everybody. No AI decides whether you were right.</p>
      {met.length > 0 && <><h2>Sources for the ones you've met</h2><ul className="source-list">{met.map((e) => (
        <li key={e.reveal.id}><b>{e.reveal.answer}</b>{e.reveal.sources.map((s) => <a key={s.url} href={s.url} target="_blank" rel="noreferrer">{s.title}</a>)}</li>))}</ul></>}
      <p className="small">Checked on {longDate("2027-01-01")}. The map is drawn from Natural Earth, which is in the public domain.</p>
    </div>
  );
}
export { MARK_WORDS };
