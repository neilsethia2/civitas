"use client";
import { Masthead } from "../../city";
import { Person } from "../../people/person";
import { Go } from "../../platform";
import { useMemory, useReady } from "../../store";
import { lookOf } from "./cabinet";
import { dateOf, usePacks } from "./common";
import { Backdrop, TableTop } from "./scene";

const FACES: Record<string, string[]> = { india: ["jadhav", "iyer", "rathore", "sinha"], uk: ["pym", "okafor", "sandhu", "moss"], ambara: ["am.rook", "am.wren", "am.silva", "am.hale"] };
export function Countries() {
  const { packs, error } = usePacks();
  const m = useMemory();
  const ready = useReady();
  return (
    <><Masthead id="prime-minister" title="The Prime Minister Simulator" line="You've got the job. The last one left you a note, and it isn't kind." />
    <div className="countries">
      {error && <p className="trouble" role="alert">{error}</p>}
      <ul className="doors">{packs ? packs.map((p) => {
        const t = ready ? m.terms[p.id] : undefined;
        const going = t && !t.view.report;
        const past = ready && m.served.some((s) => s.scenario === p.id);
        return (
          <li key={p.id}><Go to={`/prime-minister/${p.id}`}>
            <div className="stage mini"><Backdrop country={p.id} approval={going ? t.view.gauges.find((g) => g.id === "approval")!.now : 34} /><div className="seats">{FACES[p.id]!.map((f, i) => <div key={f} className="seat"><Person look={lookOf(f)} mood={(["cross", "calm", "wary", "cross"] as const)[i]} crop="seated" flip={i > 1} /></div>)}</div><TableTop country={p.id} /></div>
            <div className="doorplate"><div><h2>{p.country}</h2><p>{dateOf(p, going ? t.view.month : 0)}. {p.title}</p></div><span className="chunky">{going ? "Carry on" : past ? "Play again" : "Play"}</span></div>
          </Go></li>);
      }) : [0, 1].map((i) => <li key={i}><span className="bone" /></li>)}</ul>
    </div></>
  );
}
