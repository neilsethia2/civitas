"use client";
import { useState } from "react";
import { THEMES, themeOf, type Theme } from "../../../content/constitution/themes";
import type { Jurisdiction } from "../../../content/constitution/types";
import { Choice } from "../../parts";
import { usePlatform, Go } from "../../platform";
import { useMemory, useReady } from "../../store";
import { Tape } from "./case";
import { PLACES, ROLE_NAMES, useListings } from "./common";

const HOW: Record<Jurisdiction, string> = {
  india: "A High Court can strike down an order that breaks fundamental rights, and write its own directions to put things right.",
  uk: "A court can quash what a minister or a council does. It can't touch an Act of Parliament, and everyone in the room knows it.",
  us: "The judge hears the witnesses, finds the facts, and measures what a public body did against the Constitution.",
};
type Where = Jurisdiction | "all";
/** What was being looked for stays put while you go in and out of a case. */
let last: { where: Where; theme: Theme | "all"; fresh: boolean } = { where: "all", theme: "all", fresh: false };

export function Library() {
  const { cases, error } = useListings();
  const { go } = usePlatform();
  const m = useMemory();
  const ready = useReady();
  const [look, set] = useState(last);
  const change = (d: Partial<typeof last>) => set((last = { ...look, ...d }));

  const nth: Partial<Record<Jurisdiction, number>> = {};
  const all = (cases ?? []).map((c) => {
    const open = ready ? m.cases[c.id] : undefined;
    const role = open && !open.view.result ? open.view.role : null;
    const best = ready ? m.sittings.filter((s) => s.caseId === c.id).sort((a, b) => b.score - a.score)[0] : undefined;
    return { c, role, best, rank: role ? 0 : best ? 2 : 1, turn: (nth[c.jurisdiction] = (nth[c.jurisdiction] ?? 0) + 1) };
  });
  const shown = all
    .filter(({ c, best }) => (look.where === "all" || c.jurisdiction === look.where) && (look.theme === "all" || themeOf(c.id) === look.theme) && (!look.fresh || !best))
    .sort((a, b) => a.rank - b.rank || a.turn - b.turn); // the countries take turns
  const unplayed = shown.filter((x) => x.rank === 1);
  const decided = all.filter((x) => x.best).length;

  return (
    <div className="library">
      <header><h1>The Constitution Challenge</h1><p className="lead">You get the papers, the law and two good barristers who disagree. Nobody gives you the answer, because there isn't one. There are only judgments that hold together and judgments that don't.</p></header>
      {error && <p className="trouble" role="alert">{error}</p>}
      {cases && <div className="find">
        <Choice<Where> label="Country" value={look.where} onChange={(where) => change({ where })} options={[["all", "Anywhere"], ["india", "India"], ["uk", "UK"], ["us", "US"]]} />
        <label className="subject"><span>About</span><select value={look.theme} onChange={(e) => change({ theme: e.target.value as Theme | "all" })}><option value="all">Anything</option>{(Object.keys(THEMES) as Theme[]).map((t) => <option key={t} value={t}>{THEMES[t]}</option>)}</select></label>
        {decided > 0 && <label className="fresh"><input type="checkbox" checked={look.fresh} onChange={(e) => change({ fresh: e.target.checked })} /> Hide the ones I've finished</label>}
        <button type="button" className="pick" disabled={!unplayed.length} onClick={() => go(`/constitution/${unplayed[Math.floor(Math.random() * unplayed.length)]!.c.id}`)}>Pick one for me</button>
      </div>}
      {cases && <p className="tally" role="status">{shown.length === all.length ? `${all.length} cases` : `${shown.length} of ${all.length} cases`}{decided > 0 && `. You've finished ${decided}`}.{look.where !== "all" && ` ${HOW[look.where]}`}</p>}
      {cases && !shown.length && <p className="lead">Nothing on the shelf fits that. Try another subject, or anywhere.</p>}
      <ul className="shelf">{cases ? shown.map(({ c, role, best }) => (
        <li key={c.id}><Go to={`/constitution/${c.id}`}>
          <div className="bundle"><div><p>{PLACES[c.jurisdiction]}</p><h2>{c.short}</h2><p>{c.area}</p></div><Tape /></div>
          <p className="asked">{c.question}</p>
          <p className="about-case">{c.difficulty}. About {c.minutes} minutes as the judge.</p>
          {(role || best) && <p className="state">{role ? `Carry on as ${ROLE_NAMES[role].toLowerCase()}` : `Best so far ${best!.score}, as ${ROLE_NAMES[best!.role as keyof typeof ROLE_NAMES].toLowerCase()}`}</p>}
        </Go></li>)) : [0, 1, 2].map((i) => <li key={i}><span className="bone" /></li>)}</ul>

      <section className="explain">
        <h2>How it works</h2>
        <p>The people and the facts are made up. The law isn't. Every judgment in the library is a real one, looked up and linked, and some of them are there to tempt you.</p>
        <p>Read the file on one side and write on the other. Ask for more evidence, but you can't ask for everything. When two papers can't both be true, put them side by side. Then decide, and explain it to the side that lost.</p>
        <p>You're marked on the questions you spotted, the law you used, the evidence you tied it to and how you treated the losing argument. You aren't marked on who you chose. The marking follows fixed rules and shows you the sentence each mark came from.</p>
        <p>The courts aren't alike. In India, {HOW.india.charAt(0).toLowerCase() + HOW.india.slice(1)} In the UK, {HOW.uk.charAt(0).toLowerCase() + HOW.uk.slice(1)} In the US, {HOW.us.charAt(0).toLowerCase() + HOW.us.slice(1)}</p>
        <p className="small">France comes later. Its public law works differently enough that the case needs someone who practises there to check it. Nothing here is legal advice, and no lawyer has reviewed these cases yet.</p>
      </section>
    </div>
  );
}
