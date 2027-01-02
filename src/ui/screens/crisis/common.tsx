"use client";
/** What the Crisis Room's screens share: the saved crisis, the wall map, and how to say how someone feels. */
import { useCallback, useEffect, useRef, useState } from "react";
import type { CrisisAction, Level } from "../../../engine/crisis";
import { localDate } from "../../../engine/progress";
import type { CrisisReply, CrisisView, Dossier, MapView } from "../../../server/crisis";
import type { Mood } from "../../people/draw";
import { LOOKS, YOU } from "../../people/looks";
import { usePlatform } from "../../platform";
import { change, onCrisis, openCrisis, useMemory } from "../../store";

let all: Dossier[] | null = null;
export function useCrises() {
  const { crisis } = usePlatform();
  const [list, set] = useState<Dossier[] | null>(all);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    let live = true;
    crisis({ op: "list" }).then((r) => { all = r.crises; if (live) set(r.crises); }).catch((e: Error) => live && setError(e.message));
    return () => { live = false; };
  }, [crisis]);
  return { crises: list, error };
}
export interface Taking { seat: string; temper: -1 | 0 | 1; pace: number; alone: boolean; name: string }
export function useCrisis(id: string) {
  const { crisis } = usePlatform();
  const open = useMemory().crises[id] ?? null;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const sending = useRef(false);
  const run = useCallback(async (send: () => Promise<CrisisReply>, done: (r: CrisisReply) => void) => {
    if (sending.current) return null;
    sending.current = true; setBusy(true); setError(null);
    try { const r = await send(); done(r); return r.view; } catch (e) { setError(e instanceof Error ? e.message : "Something went wrong."); return null; } finally { sending.current = false; setBusy(false); }
  }, []);
  const begin = useCallback((t: Taking) => run(() => crisis({ op: "open", crisis: id, seat: t.seat, temper: t.temper, pace: t.pace, alone: t.alone }), (r) => openCrisis(id, { token: r.token, view: r.view, name: t.name, draft: {}, cites: [], note: "" })), [crisis, id, run]);
  const token = open?.token;
  const over = !!open?.view.result;
  const act = useCallback((action: CrisisAction) => (token ? run(() => crisis({ op: "act", token, action }), (r) => {
    onCrisis(id, (c) => ({ ...c, token: r.token, view: r.view }));
    const now = r.view.result;
    if (now && !over) change((m) => ({ ...m, settled: [...m.settled, { crisis: id, seat: r.view.seat, score: now.total, signed: !!now.deal, xp: now.xp, date: localDate(new Date()) }] }));
  }) : Promise.resolve(null)), [crisis, id, over, run, token]);
  return { open, busy, error, begin, act };
}
export interface Room { d: Dossier; v: CrisisView; act: ReturnType<typeof useCrisis>["act"]; busy: boolean; id: string }
export const nameOf = (d: Dossier, id: string) => (id === "home" ? "Your own office" : d.seats.find((s) => s.id === id)?.name ?? id);
export const seatIn = (d: Dossier, id: string) => d.seats.find((s) => s.id === id)!;
export const envoyLook = (crisis: string, seat: string) => LOOKS[`${crisis}.${seat}`] ?? YOU;
export const feels = (trust: number): Mood => (trust >= 62 ? "glad" : trust >= 46 ? "calm" : trust >= 38 ? "wary" : trust >= 30 ? "cross" : "furious");
export const warmth = (x: number) => (x >= 72 ? "On your side" : x >= 62 ? "Warm. They'll be frank with you" : x >= 46 ? "Polite" : x >= 34 ? "Cool" : "They've stopped listening");
export const heat = (x: number) => (x < 30 ? "Calm" : x < 48 ? "Tense" : x < 65 ? "Bad, and getting worse" : "One mistake from something serious");
export const LEVEL: Record<Level, string> = { like: "glad of it", could: "can live with it", dislike: "doesn't like it", never: "won't have it" };

/** The wall. Countries are shaded by how they are with you; yours is blue. */
export function Wall({ map, seats, me, mood, chosen, onPick, hot, arriving }: { map: MapView; seats: { id: string; name: string }[]; me?: string; mood?: CrisisView["mood"]; chosen?: string; onPick?: (id: string) => void; hot?: boolean; arriving?: boolean }) {
  const shade = (id: string) => (id === me ? "mine" : id === chosen ? "chosen" : !mood ? "" : mood[id]!.now >= 62 ? "warm" : mood[id]!.now < 42 ? "cold" : "");
  return (
    <svg className={`wallmap ${hot ? "hot" : ""} ${arriving ? "arriving" : ""}`} viewBox="20 10 580 400" role={onPick ? "group" : "img"} aria-label={`Map. ${seats.map((s) => s.name).join(", ")}.`}>
      <defs><pattern id="sea" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 9.500h10" className="ripple" /></pattern></defs>
      <rect x="20" y="10" width="580" height="400" fill="url(#sea)" />
      {map.shapes.map((p) => <path key={p.seat} d={p.d} className={`state ${shade(p.seat)}`} {...(onPick ? { role: "button", tabIndex: 0, "aria-label": seats.find((s) => s.id === p.seat)!.name, "aria-pressed": chosen === p.seat, onClick: () => onPick(p.seat), onKeyDown: (e: React.KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onPick(p.seat); } } } : {})} />)}
      {map.lines.map((l) => <path key={l.d} d={l.d} className={`way ${l.kind}`} />)}
      {map.shapes.map((p) => <text key={p.seat} x={p.at[0]} y={p.at[1]} className="country">{seats.find((s) => s.id === p.seat)!.name}</text>)}
      {map.marks.map((k) => <g key={k.text} className={`spot ${k.kind}`} transform={`translate(${k.at[0]} ${k.at[1]})`}>{k.kind === "site" ? <path d="M-4.500 -4.500h9v9h-9z" /> : k.kind === "ship" ? <path d="M-9 0h18l-4 6h-10zM-3 -1v-7l7 7" /> : k.kind === "city" ? <circle r="3.600" /> : null}<text x={k.kind === "sea" ? 0 : 9} y={4}>{k.text}</text></g>)}
    </svg>
  );
}
