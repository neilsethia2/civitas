"use client";
/** Everything Civitas remembers about a guest. It all stays in this browser. */
import { useSyncExternalStore } from "react";
import type { Memo, Work } from "../engine/court";
import { XP, type Played, type Sitting } from "../engine/progress";
import type { Mark } from "../engine/session";
import type { Report } from "../engine/detective";
import type { CourtView } from "../server/court";
import type { ProbeView } from "../server/detective";
import type { CrisisView } from "../server/crisis";
import type { Look } from "./people/draw";
import type { TermView } from "../server/pm";
import type { Reveal, View } from "../server/service";

export const EMBLEMS = ["column", "laurel", "key", "lamp", "ship", "owl", "star", "quill"] as const;
export type Emblem = (typeof EMBLEMS)[number];
export const INKS = { gold: "#B9975B", oxblood: "#9C4038", sea: "#3F7C85", moss: "#5C7F57", plum: "#7A5C8E", slate: "#5F7391" } as const;
export type Ink = keyof typeof INKS;

export interface Settings {
  look: "auto" | "light" | "dark";
  size: "small" | "normal" | "large";
  lettering: "book" | "plain" | "typescript";
  motion: "auto" | "still";
  sound: boolean;
  volume: number;
}
export interface Entry {
  reveal: Reveal;
  best: Mark;
  times: number;
  first: string;
}
export interface Finished extends Played {
  key: string;
  number: number;
  xp: number;
}
export interface Saved {
  token: string;
  view: View;
}
/** A case that has been opened: where it has got to, and everything on the player's desk. */
export interface OpenCase {
  token: string;
  view: CourtView;
  name: string;
  lady: boolean;
  pins: string[];
  work: Work;
  memo: Memo;
}
export const BLANK_FINDING = { question: "", text: "", holds: null, provisions: [], precedents: [], cites: [] };
export const BLANK_WORK: Work = { facts: [{ text: "", cites: [] }], findings: [BLANK_FINDING], replies: {}, outcome: null, remedies: [], order: "", reflection: "" };
export const BLANK_MEMO: Memo = { picks: [], advice: "" };
/** Everything on the detective's desk. Most of it goes into the report. Where the cards sit is the player's own business. */
export interface NightDesk extends Report {
  pins: string[];
  at: Record<string, { x: number; y: number }>;
  notes: { id: string; text: string }[];
}
export interface OpenProbe { token: string; view: ProbeView; desk: NightDesk }
/** An investigation that was filed. */
export interface Filed { caseId: string; chair: string; score: number; xp: number; date: string }
export interface OpenTerm { token: string; view: TermView; name: string }
/** A government that came to an end. */
export interface Served { scenario: string; months: number; met: number; fell: boolean; xp: number; date: string }
/** A crisis in progress. The draft is the player's own until it's sent. */
export interface OpenCrisis { token: string; view: CrisisView; name: string; draft: Record<string, string>; cites: string[]; note: string }
export interface Settled { crisis: string; seat: string; score: number; signed: boolean; xp: number; date: string }
export const BLANK_DESK: NightDesk = { tags: {}, sorted: {}, links: [], line: [], findings: [], others: "", gaps: "", pins: [], at: {}, notes: [] };
export interface Memory {
  v: 1;
  name: string;
  emblem: Emblem;
  ink: Ink;
  /** The character the player has made of themselves. */
  look: Look | null;
  settings: Settings;
  played: Finished[];
  notebook: Record<string, Entry>;
  active: Record<string, Saved>;
  cases: Record<string, OpenCase>;
  sittings: Sitting[];
  probes: Record<string, OpenProbe>;
  filed: Filed[];
  terms: Record<string, OpenTerm>;
  served: Served[];
  crises: Record<string, OpenCrisis>;
  settled: Settled[];
}

export const BLANK: Memory = {
  v: 1, name: "", emblem: "owl", ink: "gold", look: null,
  settings: { look: "auto", size: "normal", lettering: "book", motion: "auto", sound: false, volume: 0.5 },
  played: [], notebook: {}, active: {}, cases: {}, sittings: [], probes: {}, filed: [], terms: {}, served: [], crises: {}, settled: [],
};

const KEY = "civitas.v1";
const listeners = new Set<() => void>();
let memory: Memory = BLANK;
let loaded = false;
let writable = true;

function read(): Memory {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return BLANK;
    const m = JSON.parse(raw) as Partial<Memory>;
    if (m.v !== 1) return BLANK;
    // Files left open before the cases had levels can't be carried on.
    const probes = Object.fromEntries(Object.entries(m.probes ?? {}).filter(([, p]) => "level" in p.view));
    return { ...BLANK, ...m, probes, settings: { ...BLANK.settings, ...m.settings } };
  } catch {
    return BLANK;
  }
}
function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  memory = read();
  window.addEventListener("storage", (e) => {
    if (e.key === KEY) { memory = read(); listeners.forEach((l) => l()); }
  });
}
export function change(fn: (m: Memory) => Memory) {
  load();
  memory = fn(memory);
  try { window.localStorage.setItem(KEY, JSON.stringify(memory)); writable = true; } catch { writable = false; }
  listeners.forEach((l) => l());
}
export const canSave = () => writable;
export const snapshot = (): Memory => { load(); return memory; };

const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };
export const useMemory = (): Memory => useSyncExternalStore(subscribe, snapshot, () => BLANK);
const never = () => () => {};
/** False while the server's HTML is on screen, true once this browser's memory has been read. */
export const useReady = (): boolean => useSyncExternalStore(never, () => true, () => false);

const RANK: Record<Mark, number> = { missed: 0, helped: 1, clean: 2 };

/** Save a move: the game itself, anything just revealed, and the result if that was the last question. */
export function keep(key: string, saved: Saved, today: string) {
  change((m) => {
    const { view } = saved;
    const notebook = { ...m.notebook };
    const r = view.question.reveal;
    const before = m.active[key]?.view;
    const justRevealed = r && !(before && before.index === view.index && before.question.reveal?.id === r.id);
    if (r && justRevealed && !view.done) {
      const old = notebook[r.id];
      notebook[r.id] = {
        reveal: r,
        best: old && RANK[old.best] > RANK[r.mark] ? old.best : r.mark,
        times: (old?.times ?? 0) + 1,
        first: old?.first ?? today,
      };
    }
    let played = m.played;
    const complete = view.marks.every((x) => x !== null);
    const wasComplete = before?.marks.every((x) => x !== null) ?? false;
    if (complete && !wasComplete && !played.some((p) => p.key === key && view.kind === "daily")) {
      const kind = view.kind === "practice" ? "practice" : view.date === today ? "daily" : "past";
      const solved = view.marks.filter((x) => x !== "missed").length;
      const xp = kind === "practice" ? XP.practice(solved) : XP[kind](view.score);
      played = [...played, { key, kind, date: view.date, number: view.number, score: view.score, max: view.max, marks: view.marks as Mark[], xp }];
    }
    return { ...m, notebook, played, active: { ...m.active, [key]: saved } };
  });
}
export const drop = (key: string) =>
  change((m) => { const active = { ...m.active }; delete active[key]; return { ...m, active }; });
/** Put one case away changed. Does nothing if it isn't open. */
export const onCase = (id: string, fn: (c: OpenCase) => OpenCase) =>
  change((m) => (m.cases[id] ? { ...m, cases: { ...m.cases, [id]: fn(m.cases[id]) } } : m));
export const openCase = (id: string, c: OpenCase) => change((m) => ({ ...m, cases: { ...m.cases, [id]: c } }));
export const closeCase = (id: string) =>
  change((m) => { const cases = { ...m.cases }; delete cases[id]; return { ...m, cases }; });
export const onProbe = (id: string, fn: (p: OpenProbe) => OpenProbe) =>
  change((m) => (m.probes[id] ? { ...m, probes: { ...m.probes, [id]: fn(m.probes[id]) } } : m));
export const openProbe = (id: string, p: OpenProbe) => change((m) => ({ ...m, probes: { ...m.probes, [id]: p } }));
export const closeProbe = (id: string) => change((m) => { const probes = { ...m.probes }; delete probes[id]; return { ...m, probes }; });
export const onTerm = (id: string, fn: (t: OpenTerm) => OpenTerm) =>
  change((m) => (m.terms[id] ? { ...m, terms: { ...m.terms, [id]: fn(m.terms[id]) } } : m));
export const openTerm = (id: string, t: OpenTerm) => change((m) => ({ ...m, terms: { ...m.terms, [id]: t } }));
export const closeTerm = (id: string) => change((m) => { const terms = { ...m.terms }; delete terms[id]; return { ...m, terms }; });
export const onCrisis = (id: string, fn: (c: OpenCrisis) => OpenCrisis) =>
  change((m) => (m.crises[id] ? { ...m, crises: { ...m.crises, [id]: fn(m.crises[id]) } } : m));
export const openCrisis = (id: string, c: OpenCrisis) => change((m) => ({ ...m, crises: { ...m.crises, [id]: c } }));
export const closeCrisis = (id: string) => change((m) => { const crises = { ...m.crises }; delete crises[id]; return { ...m, crises }; });
export const totalXp = (m: Memory) => [...m.played, ...m.sittings, ...m.filed, ...m.served, ...m.settled].reduce((n, p) => n + p.xp, 0);
export const setSetting = <K extends keyof Settings>(k: K, v: Settings[K]) =>
  change((m) => ({ ...m, settings: { ...m.settings, [k]: v } }));
