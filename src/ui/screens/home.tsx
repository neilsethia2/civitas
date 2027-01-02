"use client";
import { useMemo, useState } from "react";
import { GAMES, type GameId } from "../../content/games";
import { BUILDINGS, Carved, CitySky, Site, useHour } from "../city";
import { LOOKS } from "../people/looks";
import { Person } from "../people/person";
import { WorldMap } from "../parts";
import { Go } from "../platform";
import { play } from "../sound";
import { useMemory, useReady } from "../store";
import { TodaySlip } from "./pages";

/** People on the street. Poke one and they'll say something. */
const STREET: [string, string[]][] = [
  ["jadhav", ["They've promised to fix this road since 1988. I've got the leaflets.", "My grandson's standing for the council. I'm voting for the other one.", "Everybody's against the tax until the bins stop."]],
  ["okafor", ["I don't trust anyone who enjoys a press conference.", "Is the court sitting today? I'm a witness. I didn't see anything.", "He shook my hand and looked at the next person."]],
  ["reddy", ["If you want to know who runs this place, ask who does the seating plan.", "I've read the budget. All of it. Nobody believes me.", "The vote was at two in the morning. That tells you plenty."]],
  ["karrow.sol", ["There's a light on in the tower. There's always a light on in the tower.", "Two ambassadors had lunch and only one of them ate.", "I sold him the umbrella. I can't say who."]],
];
function Walkers() {
  const [said, say] = useState<{ i: number; n: number } | null>(null);
  return <div className="street">{STREET.map(([who, lines], i) => (
    <button key={who} className={`walker w${i}${said?.i === i ? " stopped" : ""}`} aria-label="Somebody in the street" onClick={() => { play("page"); say((s) => ({ i, n: s?.i === i ? (s.n + 1) % lines.length : 0 })); }}>
      {said?.i === i && <span className="speech" role="status">{lines[said.n]}</span>}
      <Person look={LOOKS[who]!} mood={said?.i === i ? "calm" : (["wary", "cross", "calm", "wary"] as const)[i]} crop="full" />
    </button>))}</div>;
}

export function Home() {
  const m = useMemory();
  const ready = useReady();
  const hour = useHour();
  const entries = useMemo(() => Object.values(m.notebook), [m.notebook]);
  const placed = entries.filter((e) => e.reveal.at).length;
  const going: Record<GameId, boolean> = {
    "who-said-it": Object.values(m.active).some((a) => a && !a.view.done), constitution: Object.values(m.cases).some((f) => !f.view.result),
    detective: Object.values(m.probes).some((p) => !p.view.result), "prime-minister": Object.values(m.terms).some((t) => !t.view.report), "crisis-room": Object.values(m.crises).some((r) => !r.view.result),
  };
  return (
    <>
      <section className={`city at-${hour}`} aria-labelledby="city-name">
        <CitySky hour={hour} />
        <div className="city-name"><h1 id="city-name"><Carved /></h1><p>{{ dawn: "The bins are going out and the first editions are in.", day: "Parliament's sitting. So is the court.", dusk: "The offices are emptying. Not all of them.", night: "Most of the lights are off. Somebody's still at work." }[hour]}</p></div>
        <ul className="plots">
          {GAMES.map((g) => <li key={g.id} className={`plot at-${g.id}`}><Go to={g.to}>{BUILDINGS[g.id]!.art}<span className="nameplate"><b>{g.name}</b>{ready && going[g.id] && <i>Carry on</i>}</span><span className="sr">{g.line}</span></Go></li>)}
          <li className="plot at-site"><div><Site /><span className="nameplate"><b>Knock On</b><i>Going up next</i></span></div></li>
        </ul>
        <Walkers />
      </section>
      <section className="underfoot">
        <div className="mosaic" aria-hidden="true" />
        <div className="ground"><TodaySlip /><div className="atlas"><WorldMap entries={entries} /><p>{ready && placed > 0 ? "Tap a pin to see who said what there." : "Each quotation you place gets a pin where it was said."}</p></div></div>
      </section>
    </>
  );
}
