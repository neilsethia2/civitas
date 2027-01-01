"use client";
/** What every courtroom screen shares: opening a case, sending a move, and the words used for people and places. */
import { useCallback, useEffect, useRef, useState } from "react";
import type { Jurisdiction, Outcome, Role, Side } from "../../../content/constitution/types";
import type { CourtAction, Work } from "../../../engine/court";
import { localDate } from "../../../engine/progress";
import type { CaseFile, CourtReply, CourtView, Listing } from "../../../server/court";
import { usePlatform } from "../../platform";
import { BLANK_MEMO, BLANK_WORK, change, onCase, openCase, useMemory, type OpenCase } from "../../store";

export const PLACES: Record<Jurisdiction, string> = { india: "India", uk: "United Kingdom", us: "United States" };
export const ROLES: [Role, string, string][] = [
  ["judge", "The judge", "Question the witnesses and both sides, then decide the case and write the judgment. The long one."],
  ["petitioner", "Counsel bringing the case", "Write the submissions against the government, then defend them on your feet."],
  ["respondent", "Counsel for the government", "Write the submissions that hold the line, then answer a judge who has read the file."],
  ["researcher", "The judge's researcher", "No hearing. Find the law that matters, leave out what doesn't, and say why in a line each."],
];
export const ROLE_NAMES: Record<Role, string> = { judge: "Judge", petitioner: "Counsel bringing the case", respondent: "Counsel for the government", researcher: "Researcher" };

/** Puts the right form of address into something said in court. */
export function spoken(text: string, where: Jurisdiction, lady: boolean): string {
  const short = where === "us" ? "Your Honor" : lady ? "My Lady" : "My Lord";
  const long = where === "us" ? "Your Honor" : lady ? "Your Ladyship" : "Your Lordship";
  return text.replaceAll("{court2}", long).replaceAll("{court}", short);
}
export const outcomeWords = (f: Pick<CaseFile, "calls">, o: Outcome) => f.calls[o];
export const wordCount = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
export const workWords = (w: Work) => wordCount([...w.facts.map((f) => f.text), ...w.findings.flatMap((f) => [f.question, f.text, ...f.precedents.map((p) => p.why)]), ...Object.values(w.replies), w.order, w.reflection].join(" "));

/** Where a passage comes from, in words. */
export function placeOf(file: CaseFile, view: CourtView, id: string): { where: string; text: string } | null {
  const [doc, n] = id.split(".");
  const d = file.documents.find((x) => x.id === doc);
  if (d && n) { const text = d.body[Number(n) - 1]; return text ? { where: `${d.name}, para ${n}`, text } : null; }
  const a = view.asked.find((x) => x.id === id);
  return a ? { where: `${file.people.find((p) => p.id === a.to)?.name ?? "Witness"}, on ${a.topic.toLowerCase()}`, text: a.answer } : null;
}

const files = new Map<string, CaseFile>();
let shelf: Listing[] | null = null;

export function useListings() {
  const { court } = usePlatform();
  const [cases, set] = useState<Listing[] | null>(shelf);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    let live = true;
    court({ op: "list" }).then((r) => { shelf = r.cases; if (live) set(r.cases); }).catch((e: Error) => live && setError(e.message));
    return () => { live = false; };
  }, [court]);
  return { cases, error };
}

export interface Begin { role: Role; strict: boolean; name: string; lady: boolean; keep: boolean }

export function useCase(id: string) {
  const { court } = usePlatform();
  const open = useMemory().cases[id] ?? null;
  const [file, setFile] = useState<CaseFile | null>(files.get(id) ?? null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const sending = useRef(false);
  const token = open?.token;

  const run = useCallback(async (send: () => Promise<CourtReply>, done: (r: CourtReply) => void) => {
    if (sending.current) return null;
    sending.current = true;
    setBusy(true);
    setError(null);
    try {
      const r = await send();
      if (r.file) { files.set(id, r.file); setFile(r.file); }
      done(r);
      return r.view;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
      return null;
    } finally {
      sending.current = false;
      setBusy(false);
    }
  }, [id]);

  const wanting = !!token && !file;
  useEffect(() => {
    if (wanting && token) void run(() => court({ op: "resume", token }), (r) => onCase(id, (c) => ({ ...c, view: r.view })));
  }, [wanting, token, run, court, id]);

  const begin = useCallback((b: Begin) => run(() => court({ op: "open", caseId: id, role: b.role, strict: b.strict }), (r) => {
    openCase(id, { token: r.token, view: r.view, name: b.name, lady: b.lady, pins: b.keep && open ? open.pins : [], work: b.keep && open ? open.work : BLANK_WORK, memo: b.keep && open ? open.memo : BLANK_MEMO });
  }), [court, id, open, run]);

  const act = useCallback((action: CourtAction) => (token ? run(() => court({ op: "act", token, action }), (r) => {
    const before = open?.view.result;
    onCase(id, (c) => ({ ...c, token: r.token, view: r.view }));
    const now = r.view.result;
    const where = files.get(id)?.jurisdiction;
    if (now && !before && where) {
      change((m) => {
        // The same case in the same chair pays once. A better score later tops it up.
        const old = m.sittings.filter((s) => s.caseId === id && s.role === r.view.role).reduce((n, s) => n + s.xp, 0);
        return { ...m, sittings: [...m.sittings, { caseId: id, jurisdiction: where, role: r.view.role, score: now.total, xp: Math.max(0, now.xp - old), date: localDate(new Date()) }] };
      });
    }
  }) : Promise.resolve(null)), [court, id, open, run, token]);

  return { open, file, busy, error, begin, act };
}
export type Act = ReturnType<typeof useCase>["act"];
export type Desk = { file: CaseFile; open: OpenCase; act: Act; busy: boolean };

/** Where the next citation goes. It reads and writes the work as it stands, so nothing is lost between two quick taps. */
export interface Target { label: string; get: (w: Work) => string[]; put: (w: Work, ids: string[]) => Work }
export const factTarget = (i: number): Target => ({
  label: `fact ${i + 1}`, get: (w) => w.facts[i]?.cites ?? [],
  put: (w, cites) => ({ ...w, facts: w.facts.map((f, k) => (k === i ? { ...f, cites } : f)) }),
});
export const findingTarget = (i: number): Target => ({
  label: `question ${i + 1}`, get: (w) => w.findings[i]?.cites ?? [],
  put: (w, cites) => ({ ...w, findings: w.findings.map((f, k) => (k === i ? { ...f, cites } : f)) }),
});
export const toggleCite = (caseId: string, t: Target, id: string) =>
  onCase(caseId, (c) => { const ids = t.get(c.work); return { ...c, work: t.put(c.work, ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]) }; });

export const sideName = (f: Pick<CaseFile, "names">, s: Side) => f.names[s];
export const counselName = (f: Pick<CaseFile, "names">, s: Side) => (s === "petitioner" ? f.names.petitionerCounsel : f.names.respondentCounsel);
