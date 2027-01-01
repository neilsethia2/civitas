"use client";
import { useMemory, useReady } from "../../store";
import { Go } from "../../platform";
import { Tape } from "./case";
import { PLACES, ROLE_NAMES, useListings } from "./common";

const HOW: Record<string, string> = {
  india: "A High Court can strike down an order that breaks fundamental rights, and write its own directions to put things right.",
  uk: "The court can quash what a minister does. It can't touch an Act of Parliament, and everyone in the room knows it.",
  us: "A federal trial judge hears the witnesses, finds the facts, and measures what a public body did against the Constitution.",
};

export function Library() {
  const { cases, error } = useListings();
  const m = useMemory();
  const ready = useReady();
  return (
    <div className="library">
      <header><h1>The Constitution Challenge</h1><p className="lead">You get the papers, the law and two good barristers who disagree. Nobody gives you the answer, because there isn't one. There are only judgments that hold together and judgments that don't.</p></header>
      {error && <p className="trouble" role="alert">{error}</p>}
      <ul className="shelf">{cases?.map((c) => {
        const open = ready ? m.cases[c.id] : undefined;
        const best = m.sittings.filter((s) => s.caseId === c.id).sort((a, b) => b.score - a.score)[0];
        return (
          <li key={c.id}><Go to={`/constitution/${c.id}`}>
            <div className="bundle"><div><p>{PLACES[c.jurisdiction]}</p><h2>{c.short}</h2><p>{c.title}</p></div><Tape /></div>
            <p className="asked">{c.question}</p>
            <p className="about-case">{c.difficulty}. About {c.minutes} minutes as the judge. {c.area}.</p>
            <p className="state">{open && !open.view.result ? `Carry on as ${ROLE_NAMES[open.view.role].toLowerCase()}` : ready && best ? `Best so far ${best.score}, as ${ROLE_NAMES[best.role as keyof typeof ROLE_NAMES].toLowerCase()}` : "Open the file"}</p>
          </Go><p className="how">{HOW[c.jurisdiction]}</p></li>);
      }) ?? [0, 1, 2].map((i) => <li key={i}><span className="bone" /></li>)}</ul>

      <section className="explain">
        <h2>How it works</h2>
        <p>The people and the facts are made up. The law isn't. Every judgment in the library is a real one, looked up and linked, and some of them are there to tempt you.</p>
        <p>Read the file on one side and write on the other. Ask for more evidence, but you can't ask for everything. When two papers can't both be true, put them side by side. Then decide, and explain it to the side that lost.</p>
        <p>You're marked on the questions you spotted, the law you used, the evidence you tied it to and how you treated the losing argument. You aren't marked on who you chose. The marking follows fixed rules and shows you the sentence each mark came from.</p>
        <p className="small">France comes later. Its public law works differently enough that the case needs someone who practises there to check it. Nothing here is legal advice, and no lawyer has reviewed these three cases yet.</p>
      </section>
    </div>
  );
}
