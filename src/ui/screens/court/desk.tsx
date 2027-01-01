"use client";
/** The player's own desk: asking, hearing counsel, writing, and answering the bench. */
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import type { Side } from "../../../content/constitution/types";
import { isCounsel, opposite, type Finding, type Memo, type Work } from "../../../engine/court";
import type { Spoken } from "../../../server/court";
import { Choice, plural } from "../../parts";
import { usePlatform } from "../../platform";
import { play } from "../../sound";
import { BLANK_FINDING, onCase } from "../../store";
import { counselName, factTarget, findingTarget, placeOf, spoken, toggleCite, wordCount, workWords, type Desk, type Target } from "./common";

type Props = Desk & { setTarget: (t: Target | null) => void };

export function DeskPane(p: Props) {
  const { file, open } = p;
  const role = open.view.role;
  const steps: [string, string][] = role === "researcher" ? [["memo", "The memo"]]
    : role === "judge" ? [["ask", file.form === "live" ? "Witnesses" : "Questions"], ["hear", "Hearing"], ["write", "Judgment"]]
      : [["ask", file.form === "live" ? "Witnesses" : "Questions"], ["write", "Submissions"], ["stand", "On your feet"]];
  const [step, setStep] = useState(steps[0]![0]);
  const top = useRef<HTMLElement>(null);
  const go = (s: string) => { setStep(s); p.setTarget(null); play("page"); top.current?.scrollTo(0, 0); if (window.scrollY > 200) top.current?.scrollIntoView({ block: "start" }); };
  return (
    <section className="desk" aria-label="Your desk" ref={top}>
      {steps.length > 1 && <div className="steps" role="tablist" aria-label="Your desk">{steps.map(([s, name]) => <button key={s} role="tab" aria-selected={step === s} onClick={() => go(s)}>{name}</button>)}</div>}
      {step === "ask" && <Ask {...p} />}
      {step === "hear" && <Hear {...p} />}
      {step === "stand" && <Stand {...p} onWrite={() => go("write")} />}
      {step === "write" && <Write {...p} onStand={() => go("stand")} />}
      {step === "memo" && <MemoDesk {...p} />}
    </section>
  );
}

/* ---------- asking ---------- */

function QuestionBox({ busy, left, hint, suggestions, onSay, onAsk }: {
  busy: boolean; left: number; hint: string; suggestions: { id: string; ask: string }[] | null; onSay: (t: string) => Promise<boolean>; onAsk: (id: string) => void;
}) {
  const [text, setText] = useState("");
  const [show, setShow] = useState(false);
  const field = useId();
  if (left <= 0) return <p className="done-asking">That was your last question.</p>;
  return (
    <>
      <form className="put" onSubmit={async (e) => { e.preventDefault(); if (text.trim().length > 2 && !busy && await onSay(text)) setText(""); }}>
        <label htmlFor={field}>{hint}</label>
        <div><input id={field} value={text} maxLength={400} onChange={(e) => setText(e.target.value)} autoComplete="off" enterKeyHint="send" placeholder="In your own words" /><button className="btn gold" disabled={busy || text.trim().length < 3}>Ask</button></div>
      </form>
      {suggestions && suggestions.length > 0 && <>
        <button className="btn text" aria-expanded={show} onClick={() => setShow(!show)}>{show ? "Hide the suggestions" : "I'm not sure what to ask"}</button>
        {show && <ul className="asks">{suggestions.map((q) => <li key={q.id}><button disabled={busy} onClick={() => onAsk(q.id)}>{q.ask}</button></li>)}</ul>}
      </>}
    </>
  );
}

const Transcript = ({ items, live, who, say }: { items: Spoken[]; live: boolean; who: (to: string) => string; say: (t: string) => string }) => (
  <ol className={`transcript ${live ? "live" : ""}`}>{items.map((a) => <li key={a.id}><p className="q">{a.said}</p><p className="a"><b>{who(a.to)}</b>{say(a.answer)}</p></li>)}</ol>
);

function Ask({ file, open, act, busy }: Props) {
  const { view } = open;
  const [to, setTo] = useState(file.people[0]!.id);
  const person = file.people.find((p) => p.id === to)!;
  const got = new Set(view.asked.map((a) => a.id));
  return (
    <>
      <h2>{file.form === "live" ? "The witnesses" : "Ask for more evidence"}</h2>
      <p>{file.examination}</p>
      <p className="left">{plural(Math.max(0, view.left), "question")} left.</p>
      <Choice label="Who are you asking?" value={to} onChange={setTo} options={file.people.map((p) => [p.id, p.name] as const)} help={person.who} />
      <QuestionBox key={to} busy={busy} left={view.left} hint={`Your question to ${person.name}`}
        suggestions={view.strict ? null : file.questions.filter((q) => q.to === to && !got.has(q.id))}
        onSay={async (text) => { const v = await act({ t: "say", where: "room", to, text }); play("page"); return !!v && v.say?.tone !== "miss"; }}
        onAsk={(id) => void act({ t: "ask", id })} />
      {view.say?.tone === "miss" && <p className="miss" role="status">{view.say.text}</p>}
      <Transcript items={[...view.asked].reverse()} live={file.form === "live"} who={(t) => file.people.find((p) => p.id === t)!.name} say={(t) => spoken(t, file.jurisdiction, open.lady)} />
      {view.asked.length > 0 && <p className="small">These are in the file under Papers, so you can cite them or set them against something else.</p>}
    </>
  );
}

function Hear({ file, open, act, busy }: Props) {
  const { view } = open;
  const [side, setSide] = useState<Side>("petitioner");
  const all = [...view.heard.petitioner, ...view.heard.respondent];
  const got = new Set(all.map((a) => a.id));
  return (
    <>
      <h2>The hearing</h2>
      <p>You've read both arguments. Now stop them and ask about the part that bothers you.</p>
      <p className="left">{plural(Math.max(0, view.hearingLeft), "question")} left between the two of them.</p>
      <Choice label="Who are you asking?" value={side} onChange={setSide} options={[["petitioner", counselName(file, "petitioner")], ["respondent", counselName(file, "respondent")]]} help={`For ${file.names[side]}.`} />
      <QuestionBox key={side} busy={busy} left={view.hearingLeft} hint={`Your question to ${counselName(file, side)}`}
        suggestions={view.strict ? null : file.hearing[side].filter((q) => !got.has(q.id))}
        onSay={async (text) => { const v = await act({ t: "say", where: side, text }); play("page"); return !!v && v.say?.tone !== "miss"; }}
        onAsk={(id) => void act({ t: "ask", id })} />
      {view.say?.tone === "miss" && <p className="miss" role="status">{view.say.text}</p>}
      <Transcript items={[...view.heard[side]].reverse()} live who={(t) => counselName(file, t as Side)} say={(t) => spoken(t, file.jurisdiction, open.lady)} />
    </>
  );
}

function Stand({ file, open, act, busy, onWrite }: Props & { onWrite: () => void }) {
  const { view } = open;
  const [text, setText] = useState("");
  const now = view.exchanges.at(-1);
  const over = view.exchanges.length === file.grilling && !!now?.over;
  const say = (t: string) => spoken(t, file.jurisdiction, open.lady);
  return (
    <>
      <h2>On your feet</h2>
      <p>The judge has read your file and has {file.grilling} things to ask. Answer the question you were asked. You'll get one more go if you don't.</p>
      <ol className="bench">{view.exchanges.map((e, i) => (
        <li key={i}><p className="from-bench">{say(e.ask)}</p>
          {e.said.map((s, k) => <div key={k}><p className="from-you">{s}</p>{e.back[k] && <p className="from-bench">{say(e.back[k])}</p>}</div>)}</li>))}</ol>
      {over ? <p className="done-asking">That's everything. Finish your submissions and hand them in.<button className="btn gold" onClick={onWrite}>Back to your submissions</button></p> : (
        <form className="put tall" onSubmit={async (e) => { e.preventDefault(); if (text.trim().length > 1 && await act({ t: "answer", text })) { setText(""); play("page"); } }}>
          <label htmlFor="to-bench">Your answer</label>
          <textarea id="to-bench" rows={4} maxLength={1200} value={text} onChange={(e) => setText(e.target.value)} />
          <button className="btn gold" disabled={busy || text.trim().length < 2}>Say it</button>
        </form>)}
    </>
  );
}

/* ---------- writing ---------- */

function Area({ label, value, onChange, rows = 3, max, placeholder }: { label: string; value: string; onChange: (v: string) => void; rows?: number; max: number; placeholder?: string }) {
  const field = useRef<HTMLTextAreaElement>(null);
  const name = useId();
  useEffect(() => { const t = field.current; if (t) { t.style.height = "auto"; t.style.height = `${t.scrollHeight + 2}px`; } }, [value]);
  return <div className="area"><label htmlFor={name}>{label}</label><textarea id={name} ref={field} rows={rows} maxLength={max} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} /></div>;
}

function Cites({ desk, target, setTarget }: { desk: Desk; target: Target; setTarget: (t: Target) => void }) {
  const box = useRef<HTMLDialogElement>(null);
  const [find, setFind] = useState("");
  const { file, open } = desk;
  const ids = target.get(open.work);
  const toggle = (id: string) => toggleCite(file.id, target, id);
  const all = [...file.documents.flatMap((d) => d.body.map((_, i) => `${d.id}.${i + 1}`)), ...open.view.asked.map((a) => a.id)]
    .map((id) => ({ id, ...placeOf(file, open.view, id)! }));
  const q = find.trim().toLowerCase();
  const list = all.filter((p) => !q || `${p.where} ${p.text}`.toLowerCase().includes(q)).sort((a, b) => Number(open.pins.includes(b.id)) - Number(open.pins.includes(a.id)));
  return (
    <div className="cites">
      {ids.map((id) => { const p = placeOf(file, open.view, id); return p && <span key={id} className="cite" title={p.text}>{p.where}<button aria-label={`Remove ${p.where}`} onClick={() => toggle(id)}>×</button></span>; })}
      <button className="add" onClick={() => { setTarget(target); box.current?.showModal(); }}>{ids.length ? "Add more from the file" : "Point to the file"}</button>
      <dialog ref={box} className="picker" aria-label="Choose passages" onClick={(e) => { if (e.target === box.current) box.current.close(); }}>
        <header><input type="search" value={find} onChange={(e) => setFind(e.target.value)} placeholder="Search the papers" aria-label="Search the papers" /><button className="btn gold" onClick={() => box.current?.close()}>Done</button></header>
        <ul>{list.map((p) => <li key={p.id}><label><input type="checkbox" checked={ids.includes(p.id)} onChange={() => toggle(p.id)} /><span><b>{p.where}{open.pins.includes(p.id) && <em>pinned</em>}</b>{spoken(p.text, file.jurisdiction, open.lady)}</span></label></li>)}</ul>
      </dialog>
    </div>
  );
}

function ReadBack({ caseId, f }: { caseId: string; f: Finding }) {
  const { question, text } = f;
  const law = f.provisions.join(",");
  const cited = f.cites.join(",");
  const { court } = usePlatform();
  const [label, setLabel] = useState<string | null | undefined>(undefined);
  useEffect(() => {
    if (wordCount(question) < 3) { setLabel(undefined); return; }
    let live = true;
    const id = setTimeout(() => { court({ op: "read", caseId, question, text, provisions: law ? law.split(",") : [], cites: cited ? cited.split(",") : [] }).then((r) => live && setLabel(r.label)).catch(() => live && setLabel(undefined)); }, 600);
    return () => { live = false; clearTimeout(id); };
  }, [court, caseId, question, text, law, cited]);
  if (label === undefined) return null;
  return <p className="read-back" role="status">{label ? <>The court reads that as: <em>{label}</em></> : "That doesn't match anything this court has been asked to decide. Try putting it another way."}</p>;
}

function FindingCard({ desk, f, n, change, remove, setTarget }: { desk: Desk; f: Finding; n: number; change: (f: Finding) => void; remove: (() => void) | null; setTarget: (t: Target) => void }) {
  const { file, open } = desk;
  const counsel = isCounsel(open.view.role) ? open.view.role : null;
  const set = <K extends keyof Finding>(k: K, v: Finding[K]) => change({ ...f, [k]: v });
  const flip = (id: string) => set("provisions", f.provisions.includes(id) ? f.provisions.filter((x) => x !== id) : [...f.provisions, id]);
  const spare = file.precedents.filter((p) => !f.precedents.some((x) => x.id === p.id));
  return (
    <section className="finding" onFocusCapture={() => setTarget(findingTarget(n - 1))}>
      <header><h4>Question {n}</h4>{remove && <button className="btn text" onClick={remove}>Take it out</button>}</header>
      <Area label={counsel ? "The question, as you'd put it to the court" : "What does the court have to decide?"} rows={2} max={300} value={f.question} onChange={(v) => set("question", v)} placeholder="Put it as a question" />
      {!open.view.strict && <ReadBack caseId={file.id} f={f} />}
      <Area label={counsel ? "Your submission" : "Your answer, and why"} rows={5} max={5000} value={f.text} onChange={(v) => set("text", v)} />
      {!counsel && <Choice label="On this question you find for" value={f.holds ?? "none"} onChange={(v) => set("holds", v === "none" ? null : v)} options={[["petitioner", capital(file.names.petitioner)], ["respondent", capital(file.names.respondent)], ["split", "A bit of each"]]} />}
      <fieldset className="law-chips"><legend>The texts you rest on</legend><div>{file.provisions.map((p) => <label key={p.id} title={p.says}><input type="checkbox" checked={f.provisions.includes(p.id)} onChange={() => flip(p.id)} /><span>{p.name}</span></label>)}</div></fieldset>
      <div className="uses">
        {f.precedents.map((p, i) => { const r = file.precedents.find((x) => x.id === p.id)!; return (
          <div key={p.id} className="use"><Area label={`${r.name}. What did it decide that helps here?`} rows={2} max={500} value={p.why} onChange={(why) => set("precedents", f.precedents.map((x, k) => (k === i ? { ...x, why } : x)))} /><button className="btn text" onClick={() => set("precedents", f.precedents.filter((x) => x.id !== p.id))}>Take it out</button></div>); })}
        {spare.length > 0 && <label className="pick-case">Judgments you rely on<select value="" onChange={(e) => e.target.value && set("precedents", [...f.precedents, { id: e.target.value, why: "" }])}><option value="">Choose a judgment</option>{spare.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>}
      </div>
      <div className="evidence"><span>Evidence</span><Cites desk={desk} target={findingTarget(n - 1)} setTarget={setTarget} /></div>
    </section>
  );
}

const capital = (s: string) => s[0]!.toUpperCase() + s.slice(1);

/** What a careful clerk would point out before the thing is signed. */
function gaps(w: Work, counsel: boolean, left: number, unheard: number): string[] {
  const out: string[] = [];
  const facts = w.facts.filter((f) => f.text.trim());
  const findings = w.findings.filter((f) => f.text.trim());
  if (!facts.length) out.push("You haven't set out any facts.");
  else if (facts.some((f) => !f.cites.length)) out.push("Some of your facts don't point to anything in the file.");
  if (!findings.length) out.push("You haven't answered a question yet.");
  if (findings.some((f) => !f.provisions.length)) out.push("One of your answers doesn't rest on any text.");
  if (findings.some((f) => !f.cites.length)) out.push("One of your answers doesn't point to any evidence.");
  if (!findings.some((f) => f.precedents.length)) out.push("You haven't used a single judgment.");
  if (w.findings.some((f) => f.precedents.some((p) => !p.why.trim()))) out.push("You've cited a judgment without saying what it decided.");
  if (!counsel && findings.some((f) => !f.holds)) out.push("You haven't said which way one of the questions goes.");
  if (!Object.values(w.replies).some((r) => r.trim())) out.push(counsel ? "You haven't answered any of the other side's points." : "You haven't dealt with the losing side's points.");
  if (!counsel && !w.outcome) out.push("You haven't said who wins.");
  if (!w.remedies.length) out.push(counsel ? "You haven't told the court what you want." : "You've made no order.");
  if (wordCount(w.reflection) < 40) out.push("The last part is very short.");
  if (left > 0) out.push(`You still have ${plural(left, "question")} you could ask.`);
  if (unheard > 0) out.push(counsel ? "You haven't finished answering the judge." : `You could still ask counsel ${plural(unheard, "question")}.`);
  return out;
}

function Part({ title, help, children }: { title: string; help: string; children: ReactNode }) {
  return <section className="part"><h3>{title}</h3><p className="help">{help}</p>{children}</section>;
}

function Write(p: Props & { onStand: () => void }) {
  const { file, open, act, busy, setTarget, onStand } = p;
  const { view, work } = open;
  const role = view.role;
  const counsel = isCounsel(role) ? role : null;
  const [sure, setSure] = useState(false);
  const save = (fn: (w: Work) => Work) => onCase(file.id, (c) => ({ ...c, work: fn(c.work) }));
  const set = <K extends keyof Work>(k: K, v: Work[K]) => save((w) => ({ ...w, [k]: v }));
  const fact = (i: number, f: Partial<Work["facts"][number]>) => save((w) => ({ ...w, facts: w.facts.map((x, k) => (k === i ? { ...x, ...f } : x)) }));
  const others: Side[] = counsel ? [opposite(counsel)] : view.strict || work.outcome === "part" ? ["petitioner", "respondent"] : work.outcome === "allow" ? ["respondent"] : work.outcome === "dismiss" ? ["petitioner"] : [];
  const owed = counsel ? (view.exchanges.length === file.grilling && view.exchanges.at(-1)?.over ? 0 : 1) : view.hearingLeft;
  const missing = gaps(work, !!counsel, view.left, owed);
  const submit = async () => { const clean: Work = { ...work, facts: work.facts.filter((f) => f.text.trim()), findings: work.findings.filter((f) => f.text.trim() || f.question.trim()) }; if (await act({ t: "submit", work: clean })) { play("right"); window.scrollTo(0, 0); } else setSure(false); };

  return (
    <div className="writing">
      <header className="caption-block"><p>{file.court}</p><p>{file.number}</p><h2>{file.title}</h2><p>{counsel ? `Submissions for ${file.names[counsel]}` : file.calls.judgment}</p></header>

      {!counsel && <Part title="Who wins" help="You can change your mind as you write. Nothing is scored for picking a side.">
        <Choice label="The result" value={work.outcome ?? "none"} onChange={(v) => set("outcome", v === "none" ? null : v)} options={(["allow", "part", "dismiss"] as const).map((o) => [o, file.calls[o]] as const)} />
      </Part>}

      <Part title="The facts" help="One fact to a line, and where in the file it comes from. Five or so is plenty.">
        {work.facts.map((f, i) => (
          <div key={i} className="fact" onFocusCapture={() => setTarget(factTarget(i))}><Area label={`Fact ${i + 1}`} rows={1} max={600} value={f.text} onChange={(text) => fact(i, { text })} />
            <Cites desk={p} target={factTarget(i)} setTarget={setTarget} />
            {work.facts.length > 1 && <button className="btn text" onClick={() => set("facts", work.facts.filter((_, k) => k !== i))}>Take it out</button>}</div>))}
        {work.facts.length < 12 && <button className="btn line" onClick={() => set("facts", [...work.facts, { text: "", cites: [] }])}>Another fact</button>}
      </Part>

      <Part title={counsel ? "The questions, and your case on each" : "The questions, and your answers"} help="Most cases come down to two or three questions. One of them is usually what to do about it all.">
        {work.findings.map((f, i) => <FindingCard key={i} desk={p} f={f} n={i + 1} setTarget={setTarget} change={(x) => save((w) => ({ ...w, findings: w.findings.map((y, k) => (k === i ? x : y)) }))}
          remove={work.findings.length > 1 ? () => set("findings", work.findings.filter((_, k) => k !== i)) : null} />)}
        {work.findings.length < 5 && <button className="btn line" onClick={() => set("findings", [...work.findings, BLANK_FINDING])}>Another question</button>}
      </Part>

      <Part title={counsel ? "The other side's points" : "What the losing side said"} help={counsel ? "The judge has read these too. Leaving one alone looks like agreeing with it." : "They're entitled to know why they lost. Take their points at their strongest."}>
        {!others.length && <p className="empty">Say who wins first, at the top, and the points you need to answer will be listed here.</p>}
        {others.flatMap((s) => file.arguments[s].map((a) => <div key={a.id} className="reply"><p><b>{a.head}</b> {spoken(a.body, file.jurisdiction, open.lady)}</p><Area label={`Your answer to "${a.head}"`} rows={2} max={1200} value={work.replies[a.id] ?? ""} onChange={(v) => save((w) => ({ ...w, replies: { ...w.replies, [a.id]: v } }))} /></div>))}
      </Part>

      <Part title={counsel ? "What you want the court to do" : "The order"} help={counsel ? "Ask for what you can get." : "Make sure it follows from what you've found, and that it's something this court can do."}>
        <fieldset className="orders"><legend className="sr">Orders</legend>{file.remedies.map((r) => <label key={r.id}><input type="checkbox" checked={work.remedies.includes(r.id)} onChange={() => set("remedies", work.remedies.includes(r.id) ? work.remedies.filter((x) => x !== r.id) : [...work.remedies, r.id])} /><span>{r.text}</span></label>)}</fieldset>
        <Area label="In your own words, if you want to add anything" rows={2} max={3000} value={work.order} onChange={(v) => set("order", v)} />
      </Part>

      <Part title="What was really at stake" help="Leave the cases alone for a minute. What is each side trying to protect, and why did you come down where you did?">
        <Area label="A paragraph or two" rows={5} max={4000} value={work.reflection} onChange={(v) => set("reflection", v)} />
      </Part>

      <footer className="hand-in">
        {!view.strict && missing.length > 0 && <details className="gaps"><summary>{plural(missing.length, "thing")} to look at before you sign</summary><ul>{missing.map((g) => <li key={g}>{g}</li>)}</ul></details>}
        <p className="fig">{plural(workWords(work), "word")}</p>
        {counsel && owed > 0 && <button className="btn line" onClick={onStand}>Face the judge</button>}
        {sure ? <span className="sure">Once it's in you can't change it. <button className="btn gold" disabled={busy} onClick={() => void submit()}>{counsel ? "Hand it in" : "Sign it"}</button><button className="btn text" onClick={() => setSure(false)}>Keep writing</button></span>
          : <button className="btn gold" onClick={() => setSure(true)}>{counsel ? "Hand in your submissions" : "Hand down the judgment"}</button>}
      </footer>
    </div>
  );
}

function MemoDesk({ file, open, act, busy }: Props) {
  const { memo } = open;
  const [sure, setSure] = useState(false);
  const set = (m: Partial<Memo>) => onCase(file.id, (c) => ({ ...c, memo: { ...c.memo, ...m } }));
  const all = [...file.provisions.map((p) => ({ id: p.id, name: p.name, sub: "Text" })), ...file.precedents.map((p) => ({ id: p.id, name: p.name, sub: p.cite }))];
  const has = (id: string) => memo.picks.some((p) => p.id === id);
  return (
    <div className="writing">
      <h2>A memo for the judge</h2>
      <p>The judge sits at half past ten and has time for one page. Tick what matters, and for each say in a line what it decides or why it bears on this case. Padding costs you.</p>
      <ul className="memo">{all.map((a) => { const at = memo.picks.find((p) => p.id === a.id); return (
        <li key={a.id}><label><input type="checkbox" checked={has(a.id)} onChange={() => set({ picks: at ? memo.picks.filter((p) => p.id !== a.id) : [...memo.picks, { id: a.id, why: "" }] })} /><span><b>{a.name}</b><small>{a.sub}</small></span></label>
          {at && <Area label={`Why ${a.name} matters`} rows={1} max={500} value={at.why} onChange={(why) => set({ picks: memo.picks.map((p) => (p.id === a.id ? { ...p, why } : p)) })} />}</li>); })}</ul>
      <Area label="Anything else the judge should know (not marked)" rows={2} max={3000} value={memo.advice} onChange={(advice) => set({ advice })} />
      <footer className="hand-in"><p>{plural(memo.picks.length, "authority", "authorities")} picked</p>
        {sure ? <span className="sure">Once it's in you can't change it. <button className="btn gold" disabled={busy} onClick={async () => { if (await act({ t: "memo", memo })) { play("right"); window.scrollTo(0, 0); } else setSure(false); }}>Send it up</button><button className="btn text" onClick={() => setSure(false)}>Keep working</button></span>
          : <button className="btn gold" disabled={!memo.picks.length} onClick={() => setSure(true)}>Send it to the judge</button>}</footer>
    </div>
  );
}
