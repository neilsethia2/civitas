"use client";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { geoCircle, geoNaturalEarth1, geoPath } from "d3-geo";
import type { Game } from "../content/games";
import { levelFor, localDate, msToMidnight, streak } from "../engine/progress";
import type { Mark } from "../engine/session";
import { LAND } from "./land";
import { Go, usePlatform } from "./platform";
import { INKS, totalXp, useMemory, useReady, type Emblem, type Entry, type Ink } from "./store";

/* ---------- small helpers ---------- */

export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
export const longDate = (d: string) =>
  new Date(`${d}T12:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
export const shortDate = (d: string) =>
  new Date(`${d}T12:00:00`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });

/** Today's date here, rolling over at midnight while the page is open. Empty until the browser takes over. */
export function useToday(): string {
  const [today, set] = useState("");
  useEffect(() => {
    set(localDate(new Date()));
    const id = setInterval(() => set(localDate(new Date())), 15_000);
    return () => clearInterval(id);
  }, []);
  return today;
}

export function Countdown() {
  const [ms, set] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => set(msToMidnight(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  if (ms === null) return <span className="fig">--:--:--</span>;
  const s = Math.floor(ms / 1000);
  const p = (n: number) => String(n).padStart(2, "0");
  return <span className="fig">{p(Math.floor(s / 3600))}:{p(Math.floor(s / 60) % 60)}:{p(s % 60)}</span>;
}

/* ---------- marks ---------- */

export const MARK_WORDS: Record<Mark, string> = { clean: "right, no hints", helped: "right, with hints", missed: "missed" };
export function MarkIcon({ mark, now }: { mark: Mark | null; now?: boolean }) {
  const label = mark ? MARK_WORDS[mark] : now ? "this question" : "not reached";
  return (
    <svg className={`mark ${mark ?? (now ? "now" : "blank")}`} viewBox="0 0 20 20" role="img" aria-label={label}>
      {mark === "missed"
        ? <path d="M5.5 5.5l9 9M14.5 5.5l-9 9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        : <path d="M10 2.5L17.5 10 10 17.5 2.5 10z" fill={mark === "clean" ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" />}
      {mark === "helped" && <path d="M10 2.5L17.5 10H2.5z" fill="currentColor" />}
    </svg>
  );
}
export const Marks = ({ marks, index }: { marks: (Mark | null)[]; index?: number }) => (
  <span className="marks">{marks.map((m, i) => <MarkIcon key={i} mark={m} now={i === index} />)}</span>
);

/* ---------- the quotation ---------- */

export function Quote({ text, opens, ends, as = "blockquote", className = "" }: {
  text: string; opens: boolean; ends: boolean; as?: "blockquote" | "p"; className?: string;
}) {
  const Tag = as;
  const size = text.length > 62 ? "long" : text.length > 44 ? "mid" : "short";
  return (
    <Tag className={`quote ${size} ${className}`}>
      <span className="hang" aria-hidden="true">{"\u201C"}</span>{opens && "\u2026"}{text}{ends && "\u2026"}{"\u201D"}
    </Tag>
  );
}

/* ---------- emblems ---------- */

const GAME_ART: Record<Game["emblem"], ReactNode> = {
  quote: <><path d="M9 26V17c0-5 3-8 8-9M9 26h9v-9H9M23 26V17c0-5 3-8 8-9M23 26h9v-9h-9" /><path d="M9 34h23" /></>,
  scales: <><path d="M20 6v28M12 34h16M8 11h24" /><path d="M8 11l-5 12h10zM32 11l-5 12h10z" /><path d="M3 23c1 3 9 3 10 0M27 23c1 3 9 3 10 0" /></>,
  thread: <><rect x="4" y="6" width="13" height="10" /><rect x="23" y="23" width="13" height="10" /><circle cx="10.500" cy="11" r="1.600" /><circle cx="29.500" cy="28" r="1.600" /><path d="M11 12c2 9 16 5 18 15" /></>,
  lectern: <><path d="M7 11l26-4 2 7-26 4zM14 17l3 17M26 15l-3 19M11 34h18" /><path d="M21 9V4M21 4h3" /></>,
  compass: <><circle cx="20" cy="20" r="14" /><path d="M20 3v5M20 32v5M3 20h5M32 20h5" /><path d="M26 14l-4 8-8 4 4-8z" /></>,
};
export const GameEmblem = ({ name }: { name: Game["emblem"] }) => (
  <svg className="emblem" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">{GAME_ART[name]}</svg>
);

const SEALS: Record<Emblem, ReactNode> = {
  column: <path d="M11 9h18M13 12h14M14 12v16M20 12v16M26 12v16M12 28h16M10 31h20" />,
  laurel: <path d="M20 31C11 29 9 19 13 9M20 31c9-2 11-12 7-22M12 14l-4-1M11 19l-4 1M13 25l-4 3M28 14l4-1M29 19l4 1M27 25l4 3" />,
  key: <><circle cx="14" cy="20" r="5.500" /><path d="M19.500 20H33M29 20v5M33 20v4" /></>,
  lamp: <path d="M14 24h12l-3-13h-6zM20 24v6M14 31h12M11 15l-4-2M29 15l4-2M20 7V4" />,
  ship: <path d="M8 25h24l-4 7H12zM20 25V7M20 9c6 2 9 7 9 12h-9M20 12c-5 2-7 5-8 9h8" />,
  owl: <><path d="M10 9c3 2 5 2 10 2s7 0 10-2v14c0 6-4 9-10 9s-10-3-10-9z" /><circle cx="15.500" cy="17.500" r="3" /><circle cx="24.500" cy="17.500" r="3" /><path d="M20 20l-1.500 3h3z" /></>,
  star: <path d="M20 7l3.500 9H33l-7.500 6 3 9.500L20 26l-8.500 5.500 3-9.500L7 16h9.500z" />,
  quill: <path d="M9 32C12 20 19 9 32 7c-1 11-8 18-18 19M9 32l8-10" />,
};
export const Seal = ({ emblem, ink, size = 40 }: { emblem: Emblem; ink: Ink; size?: number }) => (
  <svg viewBox="0 0 40 40" width={size} height={size} className="seal" style={{ color: INKS[ink] }} fill="none" stroke="currentColor" strokeWidth="1.700" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="20" cy="20" r="19" fill="currentColor" fillOpacity=".14" stroke="none" />{SEALS[emblem]}
  </svg>
);

/* ---------- the map ---------- */

const projection = geoNaturalEarth1().scale(190).translate([500, 272]).precision(0.4);
const toPath = geoPath(projection).digits(1);

/** Where it is night right now. Good to about a degree, which is less than the line is wide. */
function nightPath(now: Date): string {
  const days = (now.getTime() - Date.UTC(2000, 0, 1, 12)) / 86_400_000;
  const rad = Math.PI / 180;
  const g = (357.529 + 0.98560028 * days) * rad;
  const lambda = (280.459 + 0.98564736 * days + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * rad;
  const tilt = 23.439 * rad;
  const lat = Math.asin(Math.sin(tilt) * Math.sin(lambda)) / rad;
  const ra = Math.atan2(Math.cos(tilt) * Math.sin(lambda), Math.cos(lambda)) / rad;
  const sidereal = (280.46061837 + 360.98564736629 * days) % 360;
  const lon = ((ra - sidereal + 540) % 360) - 180;
  return toPath(geoCircle().center([lon + 180, -lat]).radius(90)()) ?? "";
}

interface Pin { place: string; x: number; y: number; entries: Entry[] }

export function WorldMap({ entries }: { entries: Entry[] }) {
  const [night, setNight] = useState("");
  const [chosen, choose] = useState<string | null>(null);
  useEffect(() => {
    const draw = () => setNight(nightPath(new Date()));
    draw();
    const id = setInterval(draw, 60_000);
    return () => clearInterval(id);
  }, []);
  const pins = useMemo(() => {
    const by = new Map<string, Pin>();
    for (const e of entries) {
      const { at, place } = e.reveal;
      if (!at || !place) continue;
      const xy = projection([at[1], at[0]]);
      if (!xy) continue;
      const pin = by.get(place) ?? { place, x: xy[0], y: xy[1], entries: [] };
      pin.entries.push(e);
      by.set(place, pin);
    }
    return [...by.values()].sort((a, b) => a.y - b.y);
  }, [entries]);
  const picked = pins.find((p) => p.place === chosen);
  // London and Paris are a fingertip apart at this scale, so a tap opens everything close by.
  const open = picked ? pins.filter((p) => Math.hypot(p.x - picked.x, p.y - picked.y) < 16) : [];

  return (
    <div className="map">
      <svg viewBox="20 24 960 440" role="group" aria-label={`World map. ${pins.length ? `${plural(pins.length, "place")} pinned.` : "Nothing pinned yet."}`}>
        <path d={LAND} className="land" />
        {night && <path d={night} className="dusk" />}
        {pins.map((p) => (
          <g key={p.place} className={open.includes(p) ? "pin on" : "pin"} transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`}
            role="button" tabIndex={0} aria-label={`${p.place}, ${plural(p.entries.length, "quotation")}`}
            onClick={() => choose(p.place === chosen ? null : p.place)}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(p.place === chosen ? null : p.place); } }}>
            <circle r="14" className="hit" /><circle r="8" className="halo" /><circle r="3.600" className="dot" />
          </g>
        ))}
      </svg>
      {open.length > 0 && (
        <div className="map-note" role="status">
          {open.map((pin) => (
            <div key={pin.place}><strong>{pin.place}</strong>{pin.entries.map((e) => <p key={e.reveal.id}>{e.reveal.answer}, <span>{e.reveal.date}</span></p>)}</div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- the frame ---------- */

const LINKS = [["/", "Home"], ["/who-said-it", "Who Said It?"], ["/constitution", "Constitution"], ["/detective", "Detective"], ["/prime-minister", "Prime Minister"], ["/crisis-room", "Crisis Room"], ["/notebook", "Notebook"], ["/profile", "Profile"]] as const;

export function Bar() {
  const m = useMemory();
  const ready = useReady();
  const today = useToday();
  const xp = totalXp(m);
  const nav = useRef<HTMLElement>(null);
  const { path } = usePlatform();
  // On a phone the row of games is longer than the screen. Start it at the one you're in.
  useEffect(() => {
    const n = nav.current, at = LINKS.findIndex(([to]) => to !== "/" && path.startsWith(to));
    const on = at < 0 ? null : n?.querySelectorAll<HTMLElement>("a")[at];
    if (n && on) n.scrollLeft += on.getBoundingClientRect().left - n.getBoundingClientRect().left;
  }, [path]);
  const days = today ? streak(m.played.filter((p) => p.kind === "daily").map((p) => p.date), today) : 0;
  return (
    <header className="bar">
      <Go to="/" className="wordmark">
        <svg viewBox="0 0 28 28" aria-hidden="true"><path d="M4 11L14 4l10 7M6 11h16M8 11v11M14 11v11M20 11v11M4 24h20" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinejoin="round" strokeLinecap="round" /></svg>
        Civitas
      </Go>
      <nav aria-label="Main" ref={nav}>{LINKS.map(([to, name]) => <Go key={to} to={to}>{name}</Go>)}</nav>
      <div className="standing">
        {ready && days > 1 && <span title="Days in a row">{plural(days, "day")} running</span>}
        {ready && <Go to="/profile" className="me" aria-label={`Level ${levelFor(xp).level}. Open your profile`}><Seal emblem={m.emblem} ink={m.ink} size={30} /><span>Level {levelFor(xp).level}</span></Go>}
        <Go to="/preferences" className="gear" aria-label="Preferences">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.700" strokeLinecap="round" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9" /><circle cx="15" cy="7" r="2.200" /><circle cx="9" cy="17" r="2.200" /></svg>
        </Go>
      </div>
    </header>
  );
}

export function Foot() {
  return (
    <footer className="foot">
      <p>Civitas. Everything you do here is kept in this browser and nowhere else.</p>
      <Go to="/sources">Where it all comes from</Go>
    </footer>
  );
}

/** Puts the player's choices on the page and frames a screen. `room` picks the surroundings. */
export function Frame({ room, children }: { room: "chamber" | "reading" | "court" | "night" | "office" | "wall"; children: ReactNode }) {
  const { settings: s } = useMemory();
  useEffect(() => {
    const r = document.documentElement;
    r.dataset.room = room;
    r.dataset.look = s.look;
    r.dataset.size = s.size;
    r.dataset.lettering = s.lettering;
    r.dataset.motion = s.motion;
  }, [room, s]);
  return <div className={`room ${room}`}><Bar /><main id="main">{children}</main><Foot /></div>;
}

export function Choice<T extends string | number | boolean>({ label, value, options, onChange, help }: {
  label: string; value: T; options: readonly (readonly [T, string])[]; onChange: (v: T) => void; help?: string;
}) {
  return (
    <fieldset className="choice">
      <legend>{label}</legend>
      <div>{options.map(([v, name]) => (
        <label key={String(v)}><input type="radio" name={label} checked={v === value} onChange={() => onChange(v)} /><span>{name}</span></label>
      ))}</div>
      {help && <p>{help}</p>}
    </fieldset>
  );
}
