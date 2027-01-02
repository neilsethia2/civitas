"use client";
/** Two things to look at between decisions: the people it's happening to, and how one thing led to another. */
import type { Pack, Step, TermView } from "../../../server/pm";
import { INK } from "../../people/draw";
import { Person } from "../../people/person";
import { lookOf } from "./cabinet";
import { dateOf } from "./common";

const AWNING = ["#D94F3D", "#4470C4", "#FFCB57", "#4E9168", "#8C6BAA"];
export function Street({ view }: { view: TermView }) {
  return (<>
    <h2>The street</h2>
    <ul className="stalls">{view.street.map((p, i) => <li key={p.id}>
      <div className="stall"><svg viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true"><path d="M4 6H196V34a16 14 0 0 1 -32 0a16 14 0 0 1 -32 0a16 14 0 0 1 -32 0a16 14 0 0 1 -32 0a16 14 0 0 1 -32 0a16 14 0 0 1 -32 0Z" fill={AWNING[i % 5]} stroke={INK} strokeWidth="5" strokeLinejoin="round" /><path d="M36 6V34M100 6V34M164 6V34" stroke="#FFFBEF" strokeWidth="26" opacity=".9" /><path d="M4 6H196V34a16 14 0 0 1 -32 0a16 14 0 0 1 -32 0a16 14 0 0 1 -32 0a16 14 0 0 1 -32 0a16 14 0 0 1 -32 0a16 14 0 0 1 -32 0Z" fill="none" stroke={INK} strokeWidth="5" strokeLinejoin="round" /></svg><Person look={lookOf(p.id)} mood={p.mood} crop="seated" flip={i % 2 === 1} /></div>
      <div className={`tells ${p.mood}`}><p>{p.line}</p><footer><b>{p.name}</b> {p.does}</footer></div>
    </li>)}</ul>
  </>);
}

/** The steps in columns: a thing stands to the right of whatever brought it on. */
export function Threads({ pack, view, heading = true }: { pack: Pack; view: TermView; heading?: boolean }) {
  const steps = view.chain;
  const byId = new Map(steps.map((s) => [s.id, s]));
  const depth = (s: Step, seen: string[] = []): number => (s.from.length && !seen.includes(s.id) ? 1 + Math.max(...s.from.map((f) => (byId.has(f) ? depth(byId.get(f)!, [...seen, s.id]) : 0))) : 0);
  const kids = (id: string) => steps.filter((s) => s.from[0] === id);
  const branch = (s: Step) => (
    <li key={s.id}>
      <div className={`link is-${s.kind}`}><small>{dateOf(pack, s.month, true)}</small><b>{s.title}</b>{s.chose && <span>{s.chose}</span>}{s.from.length > 1 && <em>and {s.from.slice(1).map((f) => byId.get(f)?.title.toLowerCase()).join(", ")}</em>}</div>
      {kids(s.id).length > 0 && <ol>{kids(s.id).map(branch)}</ol>}
    </li>);
  const roots = steps.filter((s) => depth(s) === 0);
  return (<>
    {heading && <h2>What led to what</h2>}
    {roots.length ? <ol className="threads">{roots.map(branch)}</ol> : <p>{heading ? "Nothing's come back to you yet. Give it time." : "Nothing came back to you. That's either luck or skill."}</p>}
  </>);
}
