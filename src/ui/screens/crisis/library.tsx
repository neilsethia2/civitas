"use client";
import { Masthead } from "../../city";
import { Person } from "../../people/person";
import { Go } from "../../platform";
import { useMemory, useReady } from "../../store";
import { envoyLook, useCrises } from "./common";
import { WarRoom } from "./scene";

export function Crises() {
  const { crises, error } = useCrises();
  const m = useMemory();
  const ready = useReady();
  return (
    <><Masthead id="crisis-room" title="Crisis Room" line="Four chairs, one table, and everybody's been told something the others haven't." />
    <div className="crises">
      {error && <p className="trouble" role="alert">{error}</p>}
      <ul className="doors">{crises ? crises.map((c) => {
        const open = ready ? m.crises[c.id] : undefined;
        const going = open && !open.view.result;
        const done = ready ? m.settled.filter((s) => s.crisis === c.id) : [];
        const best = done.slice().sort((a, b) => b.score - a.score)[0];
        return (
          <li key={c.id}><Go to={`/crisis-room/${c.id}`}>
            <div className="stage mini war"><WarRoom map={c.map} seats={c.seats} /><div className="seats">{c.seats.map((s, k) => <div key={s.id} className="seat"><Person look={envoyLook(c.id, s.id)} mood={(["cross", "wary", "calm", "cross"] as const)[k]} crop="seated" flip={k > 1} /></div>)}</div></div>
            <div className="doorplate"><div><h2>{c.title}</h2><p>{c.line}</p>{best && !going && <p><b>Best {best.score}. {new Set(done.map((x) => x.seat)).size} of {c.seats.length} seats</b></p>}</div><span className="chunky">{going ? "Carry on" : "Play"}</span></div>
          </Go></li>);
      }) : [0, 1].map((i) => <li key={i}><span className="bone" /></li>)}</ul>
    </div></>
  );
}
