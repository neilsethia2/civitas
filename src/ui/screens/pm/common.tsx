"use client";
/** What the simulator's screens share: the saved government, dates, numbers and the small charts. */
import { useCallback, useEffect, useRef, useState } from "react";
import type { Ind } from "../../../content/pm/types";
import type { Level, TermAction, Shocks } from "../../../engine/pm";
import { localDate } from "../../../engine/progress";
import type { Chip, GaugeView, Pack, TermReply, TermView } from "../../../server/pm";
import { usePlatform } from "../../platform";
import { change, onTerm, openTerm, useMemory } from "../../store";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const dateOf = (p: Pick<Pack, "from">, m: number, short = false) => { const i = p.from.month - 1 + m; const n = MONTHS[((i % 12) + 12) % 12]!; return `${short ? n.slice(0, 3) : n} ${p.from.year + Math.floor(i / 12)}`; };
export type G = Pack["gauges"][number];
export const num = (g: Pick<G, "digits" | "unit">, x: number) => { const s = x.toFixed(g.digits); return g.unit === "%" ? `${s}%` : g.unit === "$ bn" ? `$${s}bn` : s; };
export const unitOf = (g: Pick<G, "unit">) => (g.unit === "%" || g.unit === "$ bn" ? "" : g.unit);
/** Better, worse or neither, for the colour of a change. */
export const mood = (g: Pick<G, "good">, by: number) => (g.good === 0 || Math.abs(by) < 0.02 ? "" : g.good > 0 === by > 0 ? "better" : "worse");
export const signed = (x: number, digits: number) => `${x > 0 ? "+" : x < 0 ? "\u2212" : ""}${Math.abs(x).toFixed(digits)}`;

const packs = new Map<string, Pack>();
let all: Pack[] | null = null;
export function usePacks() {
  const { term } = usePlatform();
  const [list, set] = useState<Pack[] | null>(all);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    let live = true;
    term({ op: "list" }).then((r) => { all = r.packs; r.packs.forEach((p) => packs.set(p.id, p)); if (live) set(r.packs); }).catch((e: Error) => live && setError(e.message));
    return () => { live = false; };
  }, [term]);
  return { packs: list, error };
}
export interface Forming { length: number; aims: string[]; cabinet: Record<string, string>; shocks: Shocks; level: Level; name: string }
export function useTerm(id: string) {
  const { term } = usePlatform();
  const open = useMemory().terms[id] ?? null;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const sending = useRef(false);
  const run = useCallback(async (send: () => Promise<TermReply>, done: (r: TermReply) => void) => {
    if (sending.current) return null;
    sending.current = true; setBusy(true); setError(null);
    try { const r = await send(); if (r.pack) packs.set(id, r.pack); done(r); return r.view; } catch (e) { setError(e instanceof Error ? e.message : "Something went wrong."); return null; } finally { sending.current = false; setBusy(false); }
  }, [id]);
  const begin = useCallback((f: Forming) => run(() => term({ op: "open", scenario: id, length: f.length, aims: f.aims, cabinet: f.cabinet, shocks: f.shocks, level: f.level }), (r) => openTerm(id, { token: r.token, view: r.view, name: f.name })), [id, run, term]);
  const token = open?.token;
  const act = useCallback((action: TermAction) => (token ? run(() => term({ op: "act", token, action }), (r) => {
    const before = open?.view.report;
    onTerm(id, (t) => ({ ...t, token: r.token, view: r.view }));
    const now = r.view.report;
    if (now && !before) change((m) => ({ ...m, served: [...m.served, { scenario: id, months: now.months, met: now.aims.filter((a) => a.got === 2).length, fell: !!now.fell, xp: now.xp, date: localDate(new Date()) }] }));
  }) : Promise.resolve(null)), [id, open, run, term, token]);
  return { open, busy, error, begin, act };
}
export type Act = ReturnType<typeof useTerm>["act"];
export interface Office { pack: Pack; view: TermView; act: Act; busy: boolean }
export const personOf = (pack: Pack, id: string) => pack.posts.flatMap((p) => p.people.map((x) => ({ ...x, post: p.name }))).find((x) => x.id === id);

export function Spark({ path, good }: { path: number[]; good: number }) {
  const xs = path.slice(-24);
  const lo = Math.min(...xs), hi = Math.max(...xs), s = hi - lo || 1;
  const pts = xs.map((x, i) => `${(xs.length < 2 ? 1 : i / (xs.length - 1)) * 62 + 1},${19 - ((x - lo) / s) * 16}`);
  void good;
  return <svg className="spark" viewBox="0 0 66 22" aria-hidden="true"><polyline points={pts.join(" ")} /><circle cx={pts.at(-1)!.split(",")[0]} cy={pts.at(-1)!.split(",")[1]} r="2.200" /></svg>;
}
/** One number over the whole term. Move across it, or use the arrow keys, to read off a month. */
export function Chart({ pack, g, path }: { pack: Pack; g: G; path: number[] }) {
  const [at, setAt] = useState<number | null>(null);
  const W = 640, H = 230, L = 58, R = 14, T = 14, B = 34;
  let lo = Math.min(...path), hi = Math.max(...path);
  const pad = Math.max((hi - lo) * 0.15, 0.3); lo -= pad; hi += pad;
  if (lo < 0 && Math.min(...path) >= 0) lo = 0;
  const x = (i: number) => L + (path.length < 2 ? 0 : (i / (path.length - 1)) * (W - L - R));
  const y = (v: number) => T + (1 - (v - lo) / (hi - lo)) * (H - T - B);
  const ticks = [lo + (hi - lo) * 0.1, (lo + hi) / 2, hi - (hi - lo) * 0.1];
  const i = at ?? path.length - 1;
  const pick = (cx: number, box: DOMRect) => setAt(Math.max(0, Math.min(path.length - 1, Math.round(((cx - box.left) / box.width * W - L) / (W - L - R) * (path.length - 1)))));
  return (
    <figure className="chart">
      <figcaption><b>{num(g, path[i]!)}</b> {unitOf(g)} in {dateOf(pack, i)}</figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" tabIndex={0} aria-label={`${g.name}, from ${num(g, path[0]!)} in ${dateOf(pack, 0)} to ${num(g, path.at(-1)!)} in ${dateOf(pack, path.length - 1)}`}
        onPointerMove={(e) => pick(e.clientX, e.currentTarget.getBoundingClientRect())} onPointerLeave={() => setAt(null)}
        onKeyDown={(e) => { const d = e.key === "ArrowLeft" ? -1 : e.key === "ArrowRight" ? 1 : 0; if (d) { e.preventDefault(); setAt(Math.max(0, Math.min(path.length - 1, i + d))); } }}>
        {ticks.map((t) => <g key={t}><line x1={L} x2={W - R} y1={y(t)} y2={y(t)} className="grid" /><text x={L - 8} y={y(t) + 4} textAnchor="end">{t.toFixed(hi - lo < 4 ? 1 : 0)}</text></g>)}
        {[0, Math.floor((path.length - 1) / 2), path.length - 1].filter((v, k, a) => a.indexOf(v) === k).map((m, k, a) => <text key={m} x={x(m)} y={H - 8} textAnchor={k === 0 ? "start" : k === a.length - 1 ? "end" : "middle"}>{dateOf(pack, m, true)}</text>)}
        {path.length > 1 && <polyline points={path.map((v, k) => `${x(k)},${y(v)}`).join(" ")} className="line" />}
        <line x1={x(i)} x2={x(i)} y1={T} y2={H - B} className="cursor" /><circle cx={x(i)} cy={y(path[i]!)} r="4.500" className="dot" />
      </svg>
    </figure>
  );
}
const SURE = { certain: "", likely: "probably", uncertain: "perhaps" } as const;
export const Chips = ({ chips }: { chips: Chip[] }) => <ul className="chips">{chips.map((c, i) => <li key={i} className={`${c.good === null ? "" : c.good ? "better" : "worse"} ${c.sure}`}><b>{c.text}</b><span>{[SURE[c.sure], c.when].filter(Boolean).join(", ")}</span></li>)}</ul>;
export const gaugeOf = (v: TermView, id: Ind): GaugeView => v.gauges.find((g) => g.id === id)!;
