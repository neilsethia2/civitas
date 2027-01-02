"use client";
/** What the detective's screens share: opening a file, sending a move, and the words used for things. */
import { useCallback, useEffect, useRef, useState } from "react";
import type { Chair, Conclusion, Level, LinkKind, Status } from "../../../content/detective/types";
import type { ProbeAction } from "../../../engine/detective";
import { localDate } from "../../../engine/progress";
import type { ProbeListing, ProbeReply, ProbeView } from "../../../server/detective";
import { usePlatform } from "../../platform";
import { BLANK_DESK, change, onProbe, openProbe, useMemory, type NightDesk, type OpenProbe } from "../../store";

export const CHAIRS: [Chair, string, string][] = [
  ["reporter", "A reporter", "People will say things to you that they'd never put in writing. Officials can turn you away."],
  ["auditor", "A public auditor", "You can see papers that reporters can't. People watch what they say to you."],
];
export const LEVELS: [Level, string, string, (days: number) => string][] = [
  ["quiet", "A quiet week", "Nobody minds you asking. Extra days, and Mags at the next desk.", (d) => `${Math.round(d * 1.25)} days`],
  ["usual", "An ordinary week", "People talk. Ask the wrong ones and somebody turns up at your door.", (d) => `${d} days`],
  ["bad", "A bad week", "Fewer days, nobody to help, and word gets round fast.", (d) => `${Math.round(d * 0.8)} days`],
];
export const ENDS: [Conclusion, string, string][] = [
  ["supported", "Supported", "The evidence shows it."],
  ["partly", "Partly supported", "Some of it is shown, or it's true in a narrower sense."],
  ["insufficient", "Not enough evidence", "It could be so. Nobody has shown it yet."],
  ["contradicted", "Contradicted", "The evidence shows that it isn't so."],
];
export const SORTS: [Status, string][] = [["established", "Established"], ["claimed", "Only claimed"], ["wrong", "Not true"]];
export const TIES: [LinkKind, string, string][] = [["clashes", "Clashes with", "clashes with"], ["backs", "Backs up", "backs up"], ["same", "Same person", "is the same person as"], ["before", "Comes before", "comes before"]];
export const tie = (k: LinkKind) => TIES.find((t) => t[0] === k)![2];

/** Where a passage comes from, in words. Notes have no source but the player. */
export function passageOf(view: ProbeView, desk: NightDesk, id: string): { where: string; text: string; paper: string | null } | null {
  const note = desk.notes.find((n) => n.id === id);
  if (note) return { where: "Your note", text: note.text, paper: null };
  const [p, n] = id.split(".");
  const paper = view.papers.find((x) => x.id === p);
  if (paper && n) { const text = paper.body[Number(n) - 1]; return text ? { where: `${paper.name}, para ${n}`, text, paper: paper.id } : null; }
  const a = view.answers.find((x) => x.id === id && !x.shut);
  if (a?.faced) return { where: `${view.contacts.find((c) => c.id === a.to)?.name}, when you put it to them`, text: a.text, paper: null };
  return a ? { where: `${view.contacts.find((c) => c.id === a.to)?.name}, in answer to you`, text: a.text, paper: null } : null;
}

let shelf: ProbeListing[] | null = null;
export function useFiles() {
  const { probe } = usePlatform();
  const [files, set] = useState<ProbeListing[] | null>(shelf);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    let live = true;
    probe({ op: "list" }).then((r) => { shelf = r.cases; if (live) set(r.cases); }).catch((e: Error) => live && setError(e.message));
    return () => { live = false; };
  }, [probe]);
  return { files, error };
}

export function useProbe(id: string) {
  const { probe } = usePlatform();
  const open = useMemory().probes[id] ?? null;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const sending = useRef(false);
  const run = useCallback(async (send: () => Promise<ProbeReply>, done: (r: ProbeReply) => void) => {
    if (sending.current) return null;
    sending.current = true;
    setBusy(true);
    setError(null);
    try { const r = await send(); done(r); return r.view; } catch (e) { setError(e instanceof Error ? e.message : "Something went wrong."); return null; } finally { sending.current = false; setBusy(false); }
  }, []);
  const begin = useCallback((chair: Chair, level: Level, keep: boolean) => run(() => probe({ op: "open", caseId: id, chair, level }), (r) => {
    openProbe(id, { token: r.token, view: r.view, desk: keep && open ? open.desk : BLANK_DESK });
  }), [id, open, probe, run]);
  const token = open?.token;
  const act = useCallback((action: ProbeAction) => (token ? run(() => probe({ op: "act", token, action }), (r) => {
    const before = open?.view.result;
    onProbe(id, (p) => ({ ...p, token: r.token, view: r.view }));
    const now = r.view.result;
    if (now && !before) change((m) => {
      const old = m.filed.filter((f) => f.caseId === id).reduce((n, f) => n + f.xp, 0);
      return { ...m, filed: [...m.filed, { caseId: id, chair: r.view.chair, score: now.total, xp: Math.max(0, now.xp - old), date: localDate(new Date()) }] };
    });
  }) : Promise.resolve(null)), [id, open, probe, run, token]);
  return { open, busy, error, begin, act };
}
export type Move = ReturnType<typeof useProbe>["act"];
export interface Night { id: string; open: OpenProbe; act: Move; busy: boolean }
export const onDesk = (id: string, fn: (d: NightDesk) => NightDesk) => onProbe(id, (p) => ({ ...p, desk: fn(p.desk) }));
export const pin = (id: string, at: string) => onDesk(id, (d) => (d.pins.includes(at) ? d : { ...d, pins: [...d.pins, at] }));
export const unpin = (id: string, at: string) => onDesk(id, (d) => {
  const sorted = { ...d.sorted }; delete sorted[at];
  const spots = { ...d.at }; delete spots[at];
  return { ...d, pins: d.pins.filter((x) => x !== at), notes: d.notes.filter((n) => n.id !== at), sorted, at: spots, links: d.links.filter((l) => l.a !== at && l.b !== at), line: d.line.filter((l) => l.at !== at), findings: d.findings.map((f) => ({ ...f, cites: f.cites.filter((x) => x !== at) })) };
});
/** Ties two cards together, pinning whichever isn't up yet. Doing it again the same way takes it off. */
export const join = (id: string, a: string, b: string, as: LinkKind) => onDesk(id, (d) => {
  const same = (l: { a: string; b: string }) => (l.a === a && l.b === b) || (l.a === b && l.b === a);
  const was = d.links.find(same);
  const links = d.links.filter((l) => !same(l));
  return { ...d, pins: [...d.pins, ...[a, b].filter((x) => !d.pins.includes(x))], links: was?.as === as ? links : [...links, { a, b, as }] };
});
