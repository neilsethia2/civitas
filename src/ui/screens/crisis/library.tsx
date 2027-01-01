"use client";
import { Go } from "../../platform";
import { useMemory, useReady } from "../../store";
import { nameOf, useCrises, Wall } from "./common";

export function Crises() {
  const { crises, error } = useCrises();
  const m = useMemory();
  const ready = useReady();
  return (
    <div className="crises">
      <header><h1>Crisis Room</h1><p className="lead">You've got one country, a folder that nobody else has seen, and about a week. Everyone in the building wants something. Most of them are leaving something out, and so are you.</p></header>
      {error && <p className="trouble" role="alert">{error}</p>}
      <ul className="screens">{crises ? crises.map((c) => {
        const open = ready ? m.crises[c.id] : undefined;
        const going = open && !open.view.result;
        const done = ready ? m.settled.filter((s) => s.crisis === c.id) : [];
        const best = done.slice().sort((a, b) => b.score - a.score)[0];
        return (
          <li key={c.id}><Go to={`/crisis-room/${c.id}`}>
            <Wall map={c.map} seats={c.seats} />
            <div><p className="where">{c.kind}. {c.place}</p><h2>{c.title}</h2><p className="line">{c.line}</p>
              <p className="meta">{going ? <b>Carry on for {nameOf(c, open.view.seat)}. {open.view.day}</b> : best ? <b>Best so far {best.score}, for {nameOf(c, best.seat)}. {new Set(done.map((s) => s.seat)).size} of {c.seats.length} seats tried</b> : <span>{c.seats.length} seats</span>}<span>{c.difficulty}. About {c.minutes} minutes</span></p></div>
          </Go></li>);
      }) : [0, 1].map((i) => <li key={i}><span className="bone" /></li>)}</ul>
      <section className="explain">
        <h2>How it works</h2>
        <p>Read your own brief first. It tells you what you have to come home with, and what your government would rather that nobody found out. Then talk to people. You write to them in your own words, and what they say back depends on what it's worth to them, how much they trust you, and what you've shown them.</p>
        <p>Some of the papers are wrong. Nobody will point that out. If two of them can't both be true, put them side by side, and you may find that there's someone you can ask.</p>
        <p>What you say in the first four days decides what happens on the fifth. At the end there's a summit and a vote. Then you get to see the next five years, and what was in everybody else's folder.</p>
        <p className="small">Every country, person, company and paper here is invented. For now the other seats are played by the game. Playing against your friends needs accounts, and that comes later.</p>
      </section>
    </div>
  );
}
