"use client";
import { Masthead } from "../../city";
import { Person } from "../../people/person";
import { suspect, SUSPECT_IDS } from "../../people/suspects";
import { Go } from "../../platform";
import { useMemory, useReady } from "../../store";
import { useFiles } from "./common";

const GLASS = { Steady: 1, Demanding: 2, Hard: 3 } as const;
export function Files() {
  const { files, error } = useFiles();
  const m = useMemory();
  const ready = useReady();
  return (
    <><Masthead id="detective" title="Political Detective" line="Something has been said, and a lot of people believe it. Work out what you can show." />
    <div className="files">
      {error && <p className="trouble" role="alert">{error}</p>}
      <ol className="drawer">{files ? files.map((c, i) => {
        const open = ready ? m.probes[c.id] : undefined;
        const best = ready ? m.filed.filter((f) => f.caseId === c.id).sort((a, b) => b.score - a.score)[0] : undefined;
        const going = open && !open.view.result;
        return (
          <li key={c.id} className={best ? "done" : ""}><Go to={`/detective/${c.id}`}>
            <div className="tab-label">{c.place}</div>
            <div className="file-front"><div className="mugs" aria-hidden="true">{SUSPECT_IDS.filter((x) => x.startsWith(`${c.id}.`)).slice(0, 3).map((x, k) => <Person key={x} look={suspect(x)} mood={(["cross", "wary", "calm"] as const)[(k + i) % 3]} crop="bust" flip={k === 2} />)}</div>
              <h2>{c.title}</h2><p>{c.line}</p>
              <div className="foot-row"><span className="glasses" role="img" aria-label={`${c.difficulty}, ${GLASS[c.difficulty]} out of 3`}>{[1, 2, 3].map((n) => <svg key={n} viewBox="0 0 30 30" className={n <= GLASS[c.difficulty] ? "on" : ""}><circle cx="12" cy="12" r="8" /><path d="M18 18l9 9" /></svg>)}</span><span>About {c.minutes} minutes</span>{going ? <b>{open.view.daysLeft === 1 ? "One day" : `${open.view.daysLeft} days`} left</b> : best ? <b>Best {best.score}</b> : null}</div></div>
          </Go></li>);
      }) : [0, 1, 2].map((i) => <li key={i}><span className="bone" /></li>)}</ol>
    </div></>
  );
}
