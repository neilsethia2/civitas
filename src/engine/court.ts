/**
 * The courtroom. Like every Civitas game, a case is a starting point and a list of actions, replayed from the top.
 * Nothing here knows about screens, servers or the time.
 */
import type { BankQuestion, Case, Grill, Outcome, Precedent, Role, Side } from "../content/constitution/types";
import { coversAll, quoteFor, touches, weight, wordsOf } from "./ideas";

export type Holds = Side | "split";
export interface Finding {
  question: string;
  text: string;
  holds: Holds | null;
  provisions: string[];
  precedents: { id: string; why: string }[];
  cites: string[];
}
export interface Work {
  facts: { text: string; cites: string[] }[];
  findings: Finding[];
  replies: Record<string, string>;
  outcome: Outcome | null;
  remedies: string[];
  order: string;
  reflection: string;
}
export interface Memo {
  picks: { id: string; why: string }[];
  advice: string;
}

export type CourtAction =
  | { t: "ask"; id: string }
  | { t: "say"; where: "room" | Side; to?: string | undefined; text: string }
  | { t: "answer"; text: string }
  | { t: "flag"; a: string; b: string }
  | { t: "submit"; work: Work }
  | { t: "memo"; memo: Memo };

export interface CourtStart {
  caseId: string;
  role: Role;
  /** Fewer questions, and no list of arguments to tick off at the desk. */
  strict: boolean;
}
export interface Heard { id: string; said: string }
export interface Exchange { ask: string; said: string[]; back: string[]; got: 0 | 0.5 | 1; over: boolean }
export interface CourtState {
  asked: Heard[];
  heard: Record<Side, Heard[]>;
  exchanges: Exchange[];
  flags: { a: string; b: string; why: string | null }[];
  say: { tone: "fine" | "miss"; text: string } | null;
  work: Work | null;
  memo: Memo | null;
  /** True if the last action did nothing and needn't be kept. */
  idle: boolean;
}

export const opposite = (s: Side): Side => (s === "petitioner" ? "respondent" : "petitioner");
export const isCounsel = (r: Role): r is Side => r === "petitioner" || r === "respondent";
export const MAX_FLAGS = 10;
export const allowance = (c: Case, s: CourtStart) => ({
  room: s.role === "researcher" ? 0 : c.questionsAllowed - (s.strict ? 2 : 0),
  hearing: s.role === "judge" ? c.hearingAllowed - (s.strict ? 1 : 0) : 0,
});

/** Every paragraph the player has in front of them, by id. */
export function passages(c: Case, asked: readonly Heard[]): Map<string, { text: string; label: string }> {
  const out = new Map<string, { text: string; label: string }>();
  for (const d of c.documents) d.body.forEach((text, i) => out.set(`${d.id}.${i + 1}`, { text, label: `${d.name}, para ${i + 1}` }));
  for (const a of asked) {
    const q = c.questions.find((x) => x.id === a.id);
    if (q) out.set(q.id, { text: q.answer, label: `${c.people.find((p) => p.id === q.to)?.name ?? "Witness"}, on ${q.topic.toLowerCase()}` });
  }
  return out;
}

/** The question in the bank that the player's own words come closest to. */
export function closestTo<T extends Pick<BankQuestion, "ideas">>(text: string, bank: readonly T[]): T | null {
  const fits = bank.filter((q) => coversAll(text, q.ideas)).map((q) => ({ q, w: weight(text, q.ideas) + q.ideas.length }));
  fits.sort((a, b) => b.w - a.w);
  return fits[0]?.q ?? null;
}

/**
 * Which of the real issues a question is about. The question's own wording counts most. What follows it
 * (the answer, the texts it rests on, the evidence it points to) settles a close call, as it would for a reader.
 * The last two don't depend on anybody's choice of words, so a plain writer isn't at a disadvantage.
 */
export function readQuestion(c: Case, question: string, rest: { text?: string; provisions?: readonly string[]; cites?: readonly string[] } = {}): Case["issues"][number] | null {
  if (wordsOf(question).length < 3) return null;
  const ranked = c.issues.map((i) => {
    const asked = weight(question, i.ideas);
    const answered = Math.min(4, weight(rest.text ?? "", i.ideas)) + Math.min(3, i.points.filter((p) => touches(rest.text ?? "", p.any)).length);
    const law = i.provisions.core.filter((p) => rest.provisions?.includes(p)).length / i.provisions.core.length;
    // A passage that bears on one question only is good evidence of which question this is.
    const pointed = Math.min(3, i.passages.filter((p) => rest.cites?.includes(p) && !c.issues.some((o) => o !== i && o.passages.includes(p))).length);
    return { i, asked, w: asked * 4 + answered + law * 4 + pointed * 1.5 };
  }).sort((a, b) => b.w - a.w);
  const best = ranked[0]!;
  return best.asked > 0 || best.w >= 5 ? best.i : null;
}

const freshExchange = (g: Grill): Exchange => ({ ask: g.ask, said: [], back: [], got: 0, over: false });

export function replayCourt(c: Case, start: CourtStart, actions: readonly CourtAction[]): CourtState {
  const allow = allowance(c, start);
  const grills = isCounsel(start.role) ? c.grilling[start.role] : [];
  const s: CourtState = {
    asked: [], heard: { petitioner: [], respondent: [] }, exchanges: grills[0] ? [freshExchange(grills[0])] : [],
    flags: [], say: null, work: null, memo: null, idle: false,
  };
  const heardCount = () => s.heard.petitioner.length + s.heard.respondent.length;
  const miss = (text: string) => { s.say = { tone: "miss", text }; s.idle = true; };

  const putToRoom = (q: BankQuestion, said: string) => {
    if (s.asked.some((a) => a.id === q.id)) return miss("You've already had an answer to that. It's in the record.");
    if (s.asked.length >= allow.room) return miss("You've used all your questions.");
    s.asked.push({ id: q.id, said });
  };
  const putToCounsel = (side: Side, q: { id: string }, said: string) => {
    if (s.heard[side].some((a) => a.id === q.id)) return miss("Counsel has already answered that.");
    if (heardCount() >= allow.hearing) return miss("Time is up. Counsel have sat down.");
    s.heard[side].push({ id: q.id, said });
  };

  for (const a of actions) {
    s.say = null;
    s.idle = false;
    if (s.work || s.memo) { s.idle = true; continue; }
    switch (a.t) {
      case "ask": {
        const q = c.questions.find((x) => x.id === a.id);
        if (q) { putToRoom(q, q.ask); break; }
        const side = (["petitioner", "respondent"] as const).find((k) => c.hearing[k].some((x) => x.id === a.id));
        const h = side && c.hearing[side].find((x) => x.id === a.id);
        if (side && h) putToCounsel(side, h, h.ask); else miss("There's no such question.");
        break;
      }
      case "say": {
        if (a.where === "room") {
          const pool = a.to ? c.questions.filter((q) => q.to === a.to) : c.questions;
          const q = closestTo(a.text, pool);
          const other = q ? null : closestTo(a.text, c.questions);
          if (q) putToRoom(q, a.text);
          else if (other) miss(`That's not something they can help with. Try ${c.people.find((p) => p.id === other.to)!.name}.`);
          else miss("There's nothing in the record on that, so it hasn't cost you a question. Try asking about something in the documents.");
        } else {
          const q = closestTo(a.text, c.hearing[a.where]);
          if (q) putToCounsel(a.where, q, a.text);
          else miss("Counsel looks down at the papers and can't help you with that. It hasn't cost you a question.");
        }
        break;
      }
      case "answer": {
        const at = s.exchanges.length - 1;
        const now = s.exchanges[at];
        const g = grills[at];
        if (!now || !g || now.over) { miss("The bench has finished with you."); break; }
        now.said.push(a.text);
        const good = coversAll(a.text, g.ideas) && wordsOf(a.text).length >= 4;
        if (good) { now.got = now.said.length === 1 ? 1 : 0.5; now.back.push(g.good); now.over = true; }
        else if (now.said.length === 1) now.back.push(g.press);
        else { now.back.push(g.settle); now.over = true; }
        const next = grills[at + 1];
        if (now.over && next) s.exchanges.push(freshExchange(next));
        break;
      }
      case "flag": {
        const seen = passages(c, s.asked);
        if (a.a === a.b || !seen.has(a.a) || !seen.has(a.b)) { miss("Pick two different passages from the record."); break; }
        const is = (x: { a: string; b: string }) => (x.a === a.a && x.b === a.b) || (x.a === a.b && x.b === a.a);
        if (s.flags.some(is)) { miss("You've already put those two together."); break; }
        if (s.flags.length >= MAX_FLAGS) { miss("Ten pairs is enough for one case."); break; }
        const hit = c.contradictions.find(is);
        s.flags.push({ a: a.a, b: a.b, why: hit?.why ?? null });
        s.say = hit ? { tone: "fine", text: hit.why } : { tone: "miss", text: "Those two can both be true. It stays in your notes." };
        break;
      }
      case "submit":
        if (start.role === "researcher") miss("The judge asked you for a memo."); else s.work = a.work;
        break;
      case "memo":
        if (start.role !== "researcher") miss("You owe the court more than a memo."); else s.memo = a.memo;
        break;
    }
  }
  return s;
}

/* ---------- marking ---------- */

export interface MarkLine { got: 0 | 0.5 | 1; say: string; quote?: string | undefined }
export interface Criterion { id: string; name: string; weight: number; score: number; lines: MarkLine[] }
export interface Assessment { total: number; criteria: Criterion[] }

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const mean = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);
const criterion = (id: string, name: string, w: number, share: number, lines: MarkLine[]): Criterion =>
  ({ id, name, weight: w, score: Math.round(clamp(share) * w * 10) / 10, lines });
const total = (criteria: Criterion[]): Assessment => ({ total: Math.round(criteria.reduce((n, c) => n + c.score, 0)), criteria });
const list = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs.at(-1)}`);

interface Law { provisions: { id: string; name: string }[]; precedents: Precedent[] }

export function assess(c: Case, law: Law, start: CourtStart, state: CourtState): Assessment {
  if (state.memo) return assessMemo(c, law, state.memo);
  const work = state.work!;
  const counsel = isCounsel(start.role) ? start.role : null;
  const nameOf = (id: string) => law.provisions.find((p) => p.id === id)?.name ?? law.precedents.find((p) => p.id === id)?.name ?? id;
  const seen = passages(c, state.asked);
  /** A player may split one issue across two questions, so findings are gathered by issue. */
  const by = new Map(c.issues.map((i) => [i.id, [] as Finding[]]));
  for (const f of work.findings) { const i = readQuestion(c, f.question, f); if (i) by.get(i.id)!.push(f); }
  const textOn = (id: string) => by.get(id)!.map((f) => f.text).join(" ");
  const writing = [...work.findings.map((f) => f.text), ...Object.values(work.replies), work.order].join(" ");

  /* the questions */
  const qLines: MarkLine[] = [];
  for (const f of work.findings) {
    if (wordsOf(f.question).length && !readQuestion(c, f.question, f)) qLines.push({ got: 0, say: `"${f.question.trim()}" isn't a question this court was asked.` });
  }
  const qShare = mean(c.issues.map((i) => {
    const fs = by.get(i.id)!;
    if (!fs.length) { qLines.push({ got: 0, say: `You didn't ask: ${i.label}` }); return 0; }
    const text = textOn(i.id);
    const hit = i.points.filter((p) => touches(text, p.any));
    const missed = i.points.filter((p) => !hit.includes(p));
    const share = hit.length / i.points.length;
    qLines.push({
      got: share === 1 ? 1 : 0.5, quote: hit[0] && quoteFor(text, hit[0].any),
      say: missed.length ? `You asked it (${i.label}) but left out ${list(missed.map((p) => p.say))}.` : `You asked it and worked through it: ${i.label}`,
    });
    return 0.5 + share / 2;
  }));

  /* provisions */
  const pLines: MarkLine[] = [];
  const pShare = mean(c.issues.map((i) => {
    const core = i.provisions.core;
    if (!by.get(i.id)!.length) { pLines.push({ got: 0, say: `You never reached "${i.label}" It turns on ${list(core.map(nameOf))}.` }); return 0; }
    const cited = new Set(by.get(i.id)!.flatMap((f) => f.provisions));
    const have = core.filter((p) => cited.has(p));
    const stray = [...cited].filter((p) => !core.includes(p) && !i.provisions.fine.includes(p));
    const gap = core.filter((p) => !cited.has(p));
    pLines.push({
      got: have.length === core.length && !stray.length ? 1 : have.length ? 0.5 : 0,
      say: [
        have.length ? `On "${i.label}" you rested on ${list(have.map(nameOf))}.` : `On "${i.label}" you cited none of the provisions that decide it.`,
        gap.length ? `It also needed ${list(gap.map(nameOf))}.` : "",
        stray.length ? `${list(stray.map(nameOf))} ${stray.length === 1 ? "has" : "have"} nothing to do with it.` : "",
      ].filter(Boolean).join(" "),
    });
    return clamp(have.length / core.length - stray.length * 0.25);
  }));

  /* precedents */
  const uses = c.issues.flatMap((i) => by.get(i.id)!.flatMap((f) => f.precedents.map((p) => ({ ...p, issue: i, text: f.text }))));
  const leads = [...new Set(c.issues.flatMap((i) => i.precedents.lead))];
  const useful = new Set(c.issues.flatMap((i) => [...i.precedents.lead, ...i.precedents.fine]));
  const grasp = (p: Precedent, why: string) => wordsOf(why).length >= 4 && coversAll(why, p.stands);
  const cLines: MarkLine[] = [];
  let pSum = 0;
  let extra = 0;
  for (const id of new Set([...leads, ...uses.map((u) => u.id)])) {
    const p = law.precedents.find((x) => x.id === id);
    if (!p) continue;
    const mine = uses.filter((u) => u.id === id);
    const lead = leads.includes(id);
    if (!mine.length) { cLines.push({ got: 0, say: `You didn't use ${p.name}. ${p.really}` }); continue; }
    const why = mine.map((u) => u.why).join(" ");
    const right = mine.some((u) => grasp(p, u.why)) || grasp(p, why);
    if (!useful.has(id)) { extra -= 0.15; cLines.push({ got: 0, say: `${p.name} doesn't help here. ${p.really}`, quote: mine[0]!.why || undefined }); continue; }
    if (lead) pSum += right ? 1 : 0.5; else extra += right ? 0.1 : -0.05;
    cLines.push(right
      ? { got: 1, say: `You used ${p.name} for what it decided.`, quote: mine.find((u) => u.why)?.why }
      : { got: 0.5, say: `You cited ${p.name} without saying what it decided. ${p.really}`, quote: mine[0]!.why || undefined });
  }
  const cShare = clamp(pSum / leads.length + extra);

  /* facts */
  const fLines: MarkLine[] = [];
  const stated = work.facts.filter((f) => wordsOf(f.text).length >= 4);
  const backed = stated.filter((f) => f.cites.some((x) => seen.has(x)));
  // The longer files have more in them to find.
  const enough = c.documents.length > 5 ? 5 : 4;
  const backedShare = stated.length ? (backed.length / stated.length) * Math.min(1, stated.length / enough) : 0;
  fLines.push({ got: backedShare === 1 ? 1 : backedShare > 0 ? 0.5 : 0, say: !stated.length ? "You found no facts." : backed.length === stated.length
    ? `${stated.length === 1 ? "The one fact" : `All ${stated.length} facts`} you found ${stated.length === 1 ? "points" : "point"} to something in the record.${stated.length < enough ? " A court would want a few more." : ""}`
    : backed.length ? `${backed.length} of the ${stated.length} facts you found ${backed.length === 1 ? "points" : "point"} to something in the record. The rest are just said.` : "None of the facts you found points to anything in the record." });
  const main = c.issues.filter((i) => !i.relief);
  const allFacts = new Set(work.facts.flatMap((f) => f.cites));
  const evidenceShare = mean(main.map((i) => {
    if (!by.get(i.id)!.length) return 0;
    const cites = new Set([...by.get(i.id)!.flatMap((f) => f.cites)].filter((x) => seen.has(x)));
    const good = i.passages.filter((p) => cites.has(p)).length + Math.min(1, i.passages.filter((p) => !cites.has(p) && allFacts.has(p)).length);
    const share = Math.min(1, good / 4);
    fLines.push({ got: share === 1 ? 1 : share > 0 ? 0.5 : 0, say: share === 1 ? `Your answer on "${i.label}" is tied to the evidence.` : share > 0 ? `Your answer on "${i.label}" needed more from the record.` : `Nothing in the record is cited for your answer on "${i.label}"` + "." });
    return share;
  }));
  const caught = state.flags.filter((f) => f.why).length;
  const caughtShare = Math.min(1, caught / Math.min(3, c.contradictions.length - 1));
  fLines.push({ got: caughtShare === 1 ? 1 : caughtShare > 0 ? 0.5 : 0, say: caught ? `You caught ${caught} ${caught === 1 ? "place" : "places"} where the evidence contradicts itself. There ${c.contradictions.length === 1 ? "was 1" : `were ${c.contradictions.length}`} to find.` : "The evidence contradicts itself in several places and you didn't put any of them together." });
  const fShare = backedShare * 0.3 + evidenceShare * 0.45 + caughtShare * 0.25;

  /* the other side's points */
  const losing: Side[] = counsel ? [opposite(counsel)] : work.outcome === "allow" ? ["respondent"] : work.outcome === "dismiss" ? ["petitioner"] : ["petitioner", "respondent"];
  const aLines: MarkLine[] = [];
  const aMarks = losing.flatMap((side) => c.arguments[side].map((a) => {
    const own = work.replies[a.id]?.trim() ?? "";
    // A point dealt with in the body of the judgment counts, but not as much as meeting it head on.
    const direct = touches(own, a.met) && wordsOf(own).length >= 8;
    const inside = !direct && (touches(own, a.met) || touches(writing, a.met));
    const tried = !direct && !inside && wordsOf(own).length >= 10;
    const got = direct ? 1 : inside || tried ? 0.5 : 0;
    aLines.push({ got, quote: direct ? quoteFor(own, a.met) : inside ? quoteFor(own, a.met) ?? quoteFor(writing, a.met) : undefined,
      say: direct ? `You answered "${a.head}".` : tried ? `You replied to "${a.head}", but the marking couldn't find an answer to the heart of it. ${a.reply}` : inside ? `You touched on "${a.head}" but didn't answer it squarely.` : `You left "${a.head}" unanswered. ${a.reply}` });
    return got;
  }));
  // Partly allowing a case means each side lost something. Dealing well with five in eight is enough.
  const aShare = losing.length === 2 ? Math.min(1, aMarks.reduce((a: number, b) => a + b, 0) / (aMarks.length * 0.625)) : mean(aMarks);

  /* does the end follow from the middle */
  const holds = new Map(main.map((i) => [i.id, by.get(i.id)!.map((f) => f.holds).filter((h): h is Holds => !!h)]));
  const all = [...holds.values()].flat();
  const sunk = main.some((i) => i.fatal && holds.get(i.id)!.length > 0 && holds.get(i.id)!.every((h) => h === "respondent"));
  const won = all.some((h) => h !== "respondent");
  const outcome: Outcome | null = counsel ? (counsel === "petitioner" ? "allow" : "dismiss") : work.outcome;
  const follows = !outcome || !all.length ? false : outcome === "dismiss" ? sunk || !won : outcome === "allow" ? all.includes("petitioner") && !sunk : won;
  const chosen = work.remedies.map((id) => c.remedies.find((r) => r.id === id)).filter((r) => r !== undefined);
  const suits = (r: (typeof chosen)[number]) => !!outcome && (r.goesWith.includes(outcome) || (!!counsel && r.goesWith.includes("part")));
  const fit = chosen.filter(suits);
  const rShare = chosen.length ? fit.length / chosen.length : 0;
  const rLines: MarkLine[] = chosen.map((r) => (suits(r)
    ? { got: 1, say: `"${r.text}" ${r.why}.` }
    : { got: 0, say: r.goesWith.length ? `"${r.text}" ${r.why}, and that isn't where you ended up.` : `"${r.text}" ${r.why}.` }));
  if (!chosen.length) rLines.push({ got: 0, say: counsel ? "You never told the court what you wanted it to do." : "You decided the case but made no order." });
  const followLine: MarkLine = follows
    ? { got: 1, say: "The result follows from what you found on the way." }
    : { got: 0, say: !outcome ? "You didn't say who wins." : !all.length ? "You didn't say which way each question went, so the result comes from nowhere." : "You found one thing and ordered another. Read your answers to the questions again next to the result." };

  /* what was at stake */
  const long = wordsOf(work.reflection).length >= 40;
  const named = c.values.filter((v) => touches(work.reflection, v.any));
  const sLines: MarkLine[] = [
    ...c.values.map((v): MarkLine => named.includes(v)
      ? { got: 1, say: `You gave weight to ${v.name}.`, quote: quoteFor(work.reflection, v.any) }
      : { got: 0, say: `You said nothing about ${v.name}.` }),
    long ? { got: 1, say: "You gave it enough room to be an argument." } : { got: 0, say: "It's a line or two. The reader can't tell why you come down where you do." },
  ];
  const sShare = named.length * 0.35 + (long ? 0.3 : 0);

  if (!counsel) {
    return total([
      criterion("questions", "Legal questions", 15, qShare, qLines),
      criterion("provisions", "Provisions", 15, pShare, pLines),
      criterion("precedents", "Precedents", 20, cShare, cLines),
      criterion("facts", "Facts and evidence", 15, fShare, fLines),
      criterion("opposing", "The losing side's points", 15, aShare, aLines),
      criterion("consistency", "Whether it hangs together", 10, (follows ? 0.5 : 0) + rShare * 0.5, [followLine, ...rLines]),
      criterion("stakes", "What was at stake", 10, sShare, sLines),
    ]);
  }
  const ex = state.exchanges.filter((e) => e.said.length);
  const gLines = c.grilling[counsel].map((g, i): MarkLine => {
    const e = state.exchanges[i];
    return e?.said.length ? { got: e.got, say: `Asked: "${g.ask}"`, quote: e.said.at(-1) } : { got: 0, say: `You sat down before this one: "${g.ask}"` };
  });
  const gShare = ex.reduce((n, e) => n + e.got, 0) / c.grilling[counsel].length;
  return total([
    criterion("questions", "Legal questions", 10, qShare, qLines),
    criterion("provisions", "Provisions", 10, pShare, pLines),
    criterion("precedents", "Precedents", 20, cShare, cLines),
    criterion("facts", "Facts and evidence", 15, fShare, fLines),
    criterion("opposing", "The other side's points", 15, aShare, aLines),
    criterion("bench", "Under questioning", 20, gShare, gLines),
    criterion("relief", "What you asked for", 5, rShare, rLines),
    criterion("stakes", "What was at stake", 5, sShare, sLines),
  ]);
}

function assessMemo(c: Case, law: Law, memo: Memo): Assessment {
  const core = [...new Set(c.issues.flatMap((i) => [...i.provisions.core, ...i.precedents.lead]))];
  const fine = new Set(c.issues.flatMap((i) => [...i.provisions.fine, ...i.precedents.fine]));
  const nameOf = (id: string) => law.provisions.find((p) => p.id === id)?.name ?? law.precedents.find((p) => p.id === id)?.name ?? id;
  const picked = new Map(memo.picks.map((p) => [p.id, p.why]));
  const have = core.filter((id) => picked.has(id));
  const stray = [...picked.keys()].filter((id) => !core.includes(id) && !fine.has(id));
  const reasons = [...picked].filter(([id]) => core.includes(id) || fine.has(id)).map(([id, why]) => {
    const p = law.precedents.find((x) => x.id === id);
    const ok = wordsOf(why).length >= 4 && (p ? coversAll(why, p.stands) : c.issues.some((i) => touches(why, i.ideas[0] ?? [])));
    return { id, why, ok, really: p?.really };
  });
  return total([
    criterion("found", "Found what matters", 40, have.length / core.length, core.map((id) => ({ got: picked.has(id) ? 1 : 0, say: picked.has(id) ? `${nameOf(id)} is in.` : `${nameOf(id)} is missing. ${law.precedents.find((p) => p.id === id)?.really ?? "The case turns on it."}` }))),
    criterion("left", "Left out what doesn't", 20, picked.size ? 1 - stray.length / Math.max(3, picked.size) * 1.5 : 0, stray.length
      ? stray.map((id) => ({ got: 0, say: `${nameOf(id)} doesn't help. ${law.precedents.find((p) => p.id === id)?.really ?? "Nobody has raised it."}` }))
      : [{ got: picked.size ? 1 : 0, say: picked.size ? "Nothing in your memo would waste the judge's time." : "The memo is empty." }]),
    criterion("why", "Said why", 40, have.length ? (reasons.filter((r) => r.ok).length / Math.max(reasons.length, core.length)) : 0, reasons.map((r) => r.ok
      ? { got: 1, say: `Your line on ${nameOf(r.id)} would do.`, quote: r.why }
      : { got: r.why ? 0.5 : 0, say: r.why ? `Your line on ${nameOf(r.id)} doesn't say what it decides.${r.really ? ` ${r.really}` : ""}` : `No reason given for ${nameOf(r.id)}.`, quote: r.why || undefined })),
  ]);
}

/** 150 to 400 XP for a whole case, by difficulty and score. A memo is a shorter job. */
export function caseXp(role: Role, strict: boolean, score: number): number {
  const top = role === "researcher" ? 150 : role === "judge" ? (strict ? 400 : 360) : strict ? 380 : 340;
  return Math.round(top * (0.4 + 0.6 * (score / 100)));
}
