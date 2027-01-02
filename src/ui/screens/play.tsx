"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { CATEGORIES, FORMATS } from "../../content/types";
import { streak } from "../../engine/progress";
import type { Action, Mark } from "../../engine/session";
import type { PracticeOptions, QuestionView, Reveal, View } from "../../server/service";
import { Plinth } from "../things";
import { Countdown, longDate, MARK_WORDS, MarkIcon, Marks, plural, Quote, useToday } from "../parts";
import { Go, usePlatform } from "../platform";
import { play } from "../sound";
import { drop, keep, useMemory, useReady } from "../store";

const ease = [0.2, 0, 0, 1] as const;
const ISSUES = "https://github.com/neilsethia2/civitas/issues/new";

/** Runs one saved game: starts it, sends moves, and writes every reply down before showing it. */
function useGame(key: string, begin: (() => Parameters<ReturnType<typeof usePlatform>["api"]>[0]) | null, today: string) {
  const { api } = usePlatform();
  const memory = useMemory();
  const saved = memory.active[key] ?? null;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const sending = useRef(false);

  const send = useCallback(async (request: Parameters<typeof api>[0]) => {
    if (sending.current) return null;
    sending.current = true;
    setBusy(true);
    setError(null);
    try {
      const reply = (await api(request as Extract<typeof request, { op: "act" }>));
      keep(key, reply, today);
      return reply.view;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
      return null;
    } finally {
      sending.current = false;
      setBusy(false);
    }
  }, [api, key, today]);

  const start = useCallback(() => { if (begin) { drop(key); void send(begin()); } }, [begin, key, send]);
  const act = useCallback((action: Action) => (saved ? send({ op: "act", token: saved.token, action }) : Promise.resolve(null)), [saved, send]);
  return { view: saved?.view ?? null, busy, error, start, act };
}

/* ---------- one question ---------- */

const FIELD: Record<QuestionView["format"], string> = {
  speaker: "A name", event: "The occasion", institution: "The body", context: "In a few words", attribution: "A name, or unknown",
};

function Ask({ view, busy, act }: { view: View; busy: boolean; act: (a: Action) => Promise<View | null> }) {
  const q = view.question;
  const [text, setText] = useState("");
  const [sure, setSure] = useState(false);
  const field = useRef<HTMLInputElement>(null);
  useEffect(() => { if (window.matchMedia("(pointer: fine)").matches) field.current?.focus(); }, []);

  const submit = async () => {
    if (!text.trim() || busy) return;
    const next = await act({ t: "guess", text });
    if (!next) return;
    play(next.feedback?.tone === "right" ? "right" : next.feedback?.tone === "wrong" ? "wrong" : "page");
    if (next.question.status === "open") { field.current?.focus(); field.current?.select(); }
  };
  const said = view.feedback;

  return (
    <>
      <form className="sign" onSubmit={(e) => { e.preventDefault(); void submit(); }}>
        <label htmlFor="answer">{q.prompt}</label>
        <div className="sign-line">
          <span className="rule" aria-hidden="true" />
          <input ref={field} id="answer" value={text} onChange={(e) => setText(e.target.value)} placeholder={FIELD[q.format]}
            autoComplete="off" autoCorrect="off" autoCapitalize="words" spellCheck={false} maxLength={120} enterKeyHint="go" />
          <button className="btn gold" disabled={busy || !text.trim()}>Answer</button>
        </div>
      </form>

      <div className="said" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {said && (
            <motion.p key={`${q.log.length}-${said.say}`} className={said.tone} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18, ease }}>
              {said.say}{said.tone === "nudge" && q.log.some((l) => l.say === said.say) && <span> That one was free.</span>}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <ol className="hints">
        <AnimatePresence initial={false}>
          {q.hints.map((h, i) => (
            <motion.li key={i} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} transition={{ duration: 0.28, ease }}><p>{h}</p></motion.li>
          ))}
        </AnimatePresence>
      </ol>

      <div className="moves">
        {q.hintsAllowed && q.hints.length < 3 && (
          <button className="btn line" disabled={busy} onClick={() => { play("page"); void act({ t: "hint" }); }}>
            {q.hints.length ? "Another hint" : "Give me a hint"}<small>costs 20</small>
          </button>
        )}
        {sure
          ? <span className="sure">Show the answer and score nothing? <button className="btn text" onClick={() => void act({ t: "giveUp" })}>Yes, show me</button><button className="btn text" onClick={() => { setSure(false); field.current?.focus(); }}>Keep trying</button></span>
          : <button className="btn text" onClick={() => setSure(true)}>I don't know</button>}
        <span className="tries">{plural(q.attemptsLeft, "try", "tries")} left</span>
      </div>
      {q.log.some((l) => l.tone === "wrong") && <p className="tried">Tried so far: {q.log.filter((l) => l.tone === "wrong").map((l) => l.text).join(", ")}</p>}
    </>
  );
}

/* ---------- the answer ---------- */

function disputeLink(r: Reveal, tried: string[]) {
  const body = `Question ${r.id}\n"${r.quote}"\n\nThe game's answer: ${r.answer}\nWhat I typed: ${tried.join(", ") || "(nothing)"}\n\nWhy I think it should count:\n`;
  return `${ISSUES}?title=${encodeURIComponent(`Who Said It? answer check, ${r.id}`)}&body=${encodeURIComponent(body)}`;
}

export function About({ r }: { r: Reveal }) {
  return (
    <div className="about">
      <dl>
        <div><dt>When</dt><dd>{r.date}</dd></div>
        {r.place && <div><dt>Where</dt><dd>{r.place}</dd></div>}
        <div><dt>What it was</dt><dd>{r.occasion}</dd></div>
      </dl>
      <div>
        <p>{r.context}</p>
        {r.note && <p className="aside">{r.note}</p>}
        <p className="from">Checked against {r.sources.map((s, i) => <span key={s.url}>{i > 0 && ", and "}<a href={s.url} target="_blank" rel="noreferrer">{s.title}</a></span>)}.</p>
      </div>
    </div>
  );
}

function Stamp({ r }: { r: Reveal }) {
  return (
    <motion.div className={`stamp ${r.mark}`} initial={{ opacity: 0, scale: 1.5, rotate: -14 }} animate={{ opacity: 1, scale: 1, rotate: -5 }} transition={{ duration: 0.28, ease, delay: 0.22 }}>
      <b>{r.score}</b><span>{r.mark === "missed" ? "Missed" : r.mark === "helped" ? "With hints" : "Unaided"}</span>
    </motion.div>
  );
}

function Answered({ view, busy, act }: { view: View; busy: boolean; act: (a: Action) => Promise<View | null> }) {
  const q = view.question;
  const r = q.reveal!;
  const last = view.index + 1 === view.total;
  const next = useRef<HTMLButtonElement>(null);
  useEffect(() => { const id = setTimeout(() => next.current?.focus({ preventScroll: true }), 350); return () => clearTimeout(id); }, []);
  const tried = q.log.filter((l) => l.tone === "wrong").map((l) => l.text);
  return (
    <>
      <div className="signed">
        <div>
          <p className="verdict" role="status">{view.feedback?.say ?? (r.mark === "missed" ? "Here's who it was." : "")}{r.mark === "missed" && view.feedback && " That was your last try."}</p>
          <div className="sign-line"><span className="rule" aria-hidden="true" />
            <motion.p className="name" initial={{ clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 -5% 0 0)" }} transition={{ duration: 0.6, ease }}>{r.answer}</motion.p>
          </div>
        </div>
        <Stamp r={r} />
      </div>
      <About r={r} />
      <div className="moves">
        <button ref={next} className="btn gold" disabled={busy} onClick={() => { play("page"); void act({ t: "next" }); window.scrollTo({ top: 0 }); }}>{last ? "See how you did" : "Next question"}</button>
        {tried.length > 0 && <a className="btn text" href={disputeLink(r, tried)} target="_blank" rel="noreferrer">I think I was right</a>}
      </div>
    </>
  );
}

/* ---------- the result ---------- */

const GLYPH: Record<Mark, string> = { clean: "\u25C6", helped: "\u25C7", missed: "\u00D7" };
function remark(v: View): string {
  const clean = v.marks.filter((m) => m === "clean").length;
  const missed = v.marks.filter((m) => m === "missed").length;
  if (v.score === v.max) return "Nothing dropped. Not one hint, not one wrong guess.";
  if (clean === v.total) return "All of them without a hint. A wrong guess or two, but who's counting.";
  if (missed === 0) return "You got there every time.";
  if (missed === v.total) return "A rough one. They're all in your notebook now, and they come round again.";
  if (missed === 1) return "One got away.";
  return `${plural(v.total - missed, "right answer")} out of ${v.total}.`;
}

function Result({ view, again }: { view: View; again?: () => void }) {
  const m = useMemory();
  const today = useToday();
  const [copied, setCopied] = useState<"no" | "yes" | "failed">("no");
  const daily = view.kind === "daily";
  const isToday = daily && view.date === today;
  const days = today ? streak(m.played.filter((p) => p.kind === "daily").map((p) => p.date), today) : 0;
  const best = Math.max(0, ...m.played.filter((p) => p.kind === "daily").map((p) => p.score));
  const share = `Civitas, Who Said It? no. ${view.number}\n${(view.marks as Mark[]).map((x) => GLYPH[x]).join(" ")}  ${view.score}/${view.max}${isToday && days > 1 ? `\n${days} days running` : ""}`;
  return (
    <section className="result">
      <p className="which">{daily ? `Daily five, no. ${view.number}` : "Practice"}</p>
      <h1><span className="fig">{view.score}</span><small>out of {view.max}</small></h1>
      <div className="big-marks"><Marks marks={view.marks} /></div>
      <p className="remark">{remark(view)}</p>
      <div className="moves">
        {daily && <button className="btn gold" onClick={async () => { try { await navigator.clipboard.writeText(share); setCopied("yes"); } catch { setCopied("failed"); } }}>{copied === "yes" ? "Copied" : "Copy result to share"}</button>}
        {again && <button className="btn gold" onClick={again}>Play another round</button>}
        {daily ? <Go className="btn line" to="/practice">Practise</Go> : <Go className="btn line" to="/practice" onClick={() => drop("practice")}>Change the settings</Go>}
      </div>
      {copied === "failed" && <pre className="share">{share}</pre>}
      {daily && (
        <dl className="tally">
          <div><dt>Days running</dt><dd className="fig">{days}</dd></div>
          <div><dt>Best day</dt><dd className="fig">{best}</dd></div>
          <div><dt>Next five in</dt><dd><Countdown /></dd></div>
        </dl>
      )}
      <ol className="recap">
        {view.reveals.map((r) => (
          <li key={r.id}>
            <MarkIcon mark={r.mark} />
            <details><summary><span className="recap-quote">{r.opens && "\u2026"}{r.quote}{r.ends && "\u2026"}</span><span className="recap-who">{r.answer}</span></summary><About r={r} /></details>
            <span className="fig" aria-label={`${r.score} points, ${MARK_WORDS[r.mark]}`}>{r.score}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------- the table they all sit at ---------- */

export function Table({ gameKey, begin, title, onAgain }: {
  gameKey: string; begin: (() => Parameters<ReturnType<typeof usePlatform>["api"]>[0]) | null; title: string; onAgain?: () => void;
}) {
  const today = useToday();
  const ready = useReady();
  const { settings } = useMemory();
  const { view, busy, error, start, act } = useGame(gameKey, begin, today);
  const asked = useRef("");
  useEffect(() => {
    if (ready && today && !view && begin && asked.current !== gameKey) { asked.current = gameKey; start(); }
  }, [ready, today, view, begin, start, gameKey]);

  if (!view) {
    return (
      <div className="wait">
        {error ? <><h1>That didn't start</h1><p>{error}</p><button className="btn gold" onClick={start}>Try again</button></>
          : <><span className="bone" /><span className="bone short" /><p className="sr">Getting the questions</p></>}
      </div>
    );
  }
  if (view.done) return <Result view={view} again={onAgain} />;
  const q = view.question;
  return (
    <MotionConfig reducedMotion={settings.motion === "still" ? "always" : "user"}>
      <div className="strip">
        <span>{title}</span>
        <Marks marks={view.marks} index={view.index} />
        <span>{q.status === "open" ? <>Worth <b className="fig">{q.points}</b></> : <>Total <b className="fig">{view.score}</b></>}</span>
      </div>
      <AnimatePresence mode="wait">
        <motion.section key={view.index} className="question" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3, ease }}>
          <Plinth thing={q.reveal ? q.reveal.thing ?? "scroll" : undefined} name={q.reveal?.thingName} />
          <p className="kind">{FORMATS[q.format]} <span>{CATEGORIES[q.category]}</span></p>
          <Quote text={q.quote} opens={q.opens} ends={q.ends} />
          {q.claimed && <p className="claimed">Usually credited to <s>{q.claimed}</s></p>}
          {q.status === "open" ? <Ask key={view.index} view={view} busy={busy} act={act} /> : <Answered view={view} busy={busy} act={act} />}
          {error && <p className="trouble" role="alert">{error}</p>}
        </motion.section>
      </AnimatePresence>
    </MotionConfig>
  );
}

export function Daily({ date }: { date?: string }) {
  const today = useToday();
  const day = date ?? today;
  const begin = useCallback(() => ({ op: "start", kind: "daily", date: day, today }) as const, [day, today]);
  if (!day) return <div className="wait"><span className="bone" /><span className="bone short" /></div>;
  return <Table key={day} gameKey={`daily:${day}`} begin={begin} title={day === today ? "Today's five" : longDate(day)} />;
}

export function PracticeTable({ options, onAgain }: { options: PracticeOptions; onAgain: () => void }) {
  const today = useToday();
  const { notebook } = useMemory();
  const seen = useRef<string[]>([]);
  seen.current = Object.keys(notebook);
  const begin = useCallback(() => ({ op: "start", kind: "practice", today, options, seen: seen.current }) as const, [today, options]);
  return <Table gameKey="practice" begin={begin} title="Practice" onAgain={onAgain} />;
}
