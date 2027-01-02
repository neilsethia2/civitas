"use client";
/** The office at night. What's on the desk is the whole game, and whoever's at the door has to be dealt with. */
import { useEffect, useRef, type ReactNode } from "react";
import type { ProbeView } from "../../../server/detective";
import { INK, type Mood } from "../../people/draw";
import { useYou } from "../../people/dresser";
import { Person } from "../../people/person";
import { suspect } from "../../people/suspects";
import { play } from "../../sound";

const st = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round", strokeLinecap: "round" } as const;
const thin = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round", strokeLinecap: "round" } as const;
const no = { ...thin, fill: "none" } as const;

const Watcher = ({ x, k = 1 }: { x: number; k?: number }) => <g transform={`translate(${x} 318) scale(${k})`}><path d="M-17 0C-20 -44 20 -44 17 0Z" fill="#1E1A36" {...thin} /><circle cy="-48" r="14" fill="#C89B7A" {...thin} /><path d="M-24 -54H24L14 -60C14 -78 -14 -78 -14 -60Z" fill="#1E1A36" {...thin} /><circle cx="12" cy="-20" r="3" fill="#FF9A4D" className="ember" /></g>;
function Office({ pins, heat, shut }: { pins: number; heat: number; shut: boolean }) {
  return (<svg className="backdrop" viewBox="0 0 1600 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <rect width="1600" height="520" fill="#5B4A7E" /><rect y="360" width="1600" height="160" fill="#453764" /><path d="M0 360H1600" {...st} />{Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${i * 84} 0V360`} stroke="#524273" strokeWidth="14" />)}
    <g>{/* the window */}<rect x="520" y="44" width="470" height="282" fill="#1C2350" {...st} /><circle cx="900" cy="104" r="28" fill="#FFF3D1" {...thin} />
      {[[540, 150, 70], [604, 92, 62], [672, 168, 84], [776, 124, 66], [850, 184, 88], [930, 140, 50]].map(([x, y, w], i) => <g key={i}><path d={`M${x} 326V${y}H${x! + w!}V326Z`} fill={i % 2 ? "#2C3570" : "#37427F"} {...thin} />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={x! + 10 + (k % 2) * (w! / 2 - 4)} y={y! + 14 + Math.floor(k / 2) * 30} width="12" height="15" fill={(i * 3 + k * 5) % 7 < 3 ? "#FFD866" : "#232B5C"} />)}</g>)}
      <path d="M748 326V236M748 236h22" {...st} fill="none" /><path d="M762 236h22l-6 12h-10z" fill="#FFD866" {...thin} /><path d="M773 250L736 326H812Z" fill="#FFD866" opacity=".22" />
      {heat >= 4 && <Watcher x={786} />}{heat >= 7 && <Watcher x={640} k={0.92} />}
      <g className="rain" stroke="#9DB4E8" strokeWidth="3" strokeLinecap="round" opacity=".7">{Array.from({ length: 34 }, (_, i) => <path key={i} d={`M${530 + ((i * 71) % 450)} ${52 + ((i * 53) % 250)}l-7 22`} />)}</g>
      <path d="M755 44V326M520 184H990" stroke="#8C6BAA" strokeWidth="11" /><path d="M520 44H990V326H520Z" fill="none" stroke="#8C6BAA" strokeWidth="13" /><path d="M510 34H1000V336H510Z" {...st} fill="none" /><path d="M496 330H1014V352H496Z" fill="#A98BC4" {...st} />
      {shut && Array.from({ length: 11 }, (_, i) => <path key={i} d={`M526 ${58 + i * 26}H984`} stroke="#D9C7E8" strokeWidth="13" />)}</g>
    <g>{/* the board */}<rect x="86" y="52" width="356" height="228" fill="#C98A5A" {...st} /><rect x="102" y="68" width="324" height="196" fill="#E0AE78" {...thin} />
      {Array.from({ length: Math.min(12, pins) }, (_, i) => { const x = 118 + (i % 4) * 77, y = 82 + Math.floor(i / 4) * 60; return <g key={i} transform={`rotate(${(i % 3) * 4 - 4} ${x} ${y})`}><rect x={x} y={y} width="56" height="42" fill={["#FFFBEF", "#FFE49A", "#CFE6EE"][i % 3]} {...thin} /><path d={`M${x + 10} ${y + 18}h36M${x + 10} ${y + 28}h24`} {...no} strokeWidth="2.500" /><circle cx={x + 28} cy={y + 3} r="5" fill="#D94F3D" stroke={INK} strokeWidth="2" /></g>; })}
      {pins > 2 && <path d={`M146 85L223 85L300 85${pins > 5 ? "L223 145L146 145" : ""}`} fill="none" stroke="#D94F3D" strokeWidth="4" />}{pins === 0 && <path d="M170 160q90 -40 190 10" stroke="#C4925E" strokeWidth="5" fill="none" />}</g>
    <g>{/* the door */}<path d="M1196 360V64H1430V360Z" fill="#3A2D57" {...st} /><path d="M1210 360V78H1416V360Z" fill="#7A4B3A" {...st} /><path d="M1230 98H1396V226H1230Z" fill="#FFE49A" {...st} opacity=".92" /><path d="M1262 150H1364M1262 176H1364" stroke={INK} strokeWidth="9" /><circle cx="1396" cy="262" r="9" fill="#FFCB57" {...thin} /></g>
    <g>{/* cabinets and the clock */}<path d="M1462 360V150H1570V360Z" fill="#6F86A8" {...st} /><path d="M1462 220H1570M1462 290H1570M1502 184H1530M1502 254H1530M1502 324H1530" {...st} fill="none" /><path d="M1476 150l10 -26h60l12 26z" fill="#E8D9B4" {...thin} /></g>
  </svg>);
}
type Item = "papers" | "phone" | "board" | "line" | "report" | "mags";
const items: Record<Exclude<Item, "mags">, ReactNode> = {
  papers: <g><path d="M10 36L44 30L52 38L98 32V86L14 92Z" fill="#C98A3E" {...st} /><path d="M20 42L90 36V78L22 84Z" fill="#FFFBEF" {...thin} /><path d="M10 50L90 46L98 86L14 92Z" fill="#E3A94F" {...st} /><path d="M24 62l28 -2" {...no} /></g>,
  phone: <g className="receiver"><path d="M22 90C22 62 34 54 56 54C78 54 90 62 90 90Z" fill="#B5322E" {...st} /><circle cx="56" cy="74" r="13" fill="#FFFBEF" {...thin} /><circle cx="56" cy="74" r="4" fill={INK} /><path d="M14 46C14 20 98 20 98 46L90 56H74V44H38V56H22Z" fill="#D94F3D" {...st} /></g>,
  board: <g><path d="M8 14H104V86H8Z" fill="#E0AE78" {...st} /><path d="M20 28H48V52H20ZM64 24H94V48H64ZM42 60H72V80H42Z" fill="#FFFBEF" {...thin} /><path d="M34 30L79 27L57 62Z" fill="none" stroke="#D94F3D" strokeWidth="4" /></g>,
  line: <g><path d="M14 20H98V90H14Z" fill="#FFFBEF" {...st} /><path d="M14 20H98V40H14Z" fill="#D94F3D" {...st} /><path d="M34 12V28M78 12V28" {...st} /><path d="M28 54h10M50 54h10M72 54h10M28 70h10M50 70h10" {...no} strokeWidth="7" /><circle cx="77" cy="71" r="10" fill="none" stroke="#D94F3D" strokeWidth="4" /></g>,
  report: <g><path d="M30 8H82V48H30Z" fill="#FFFBEF" {...st} /><path d="M40 20H72M40 31H62" {...no} /><path d="M18 46H94V58H18Z" fill="#3A4270" {...st} /><path d="M22 58H90L102 92H10Z" fill="#4E9168" {...st} /><path d="M30 69H82M26 80H86" stroke="#FFFBEF" strokeWidth="6" strokeDasharray="7 6" /></g>,
};
/** Five eyes. They open as word gets round. */
export function Eyes({ heat }: { heat: number }) {
  return <span className="eyes" role="img" aria-label={`Being noticed: ${heat} out of 10`}>{[2, 4, 6, 8, 10].map((n) => <svg key={n} viewBox="0 0 40 26" className={heat >= n ? "open" : heat >= n - 1 ? "half" : ""}><path d={heat >= n - 1 ? "M2 13C10 0 30 0 38 13C30 26 10 26 2 13Z" : "M2 11C10 21 30 21 38 11"} fill={heat >= n ? "#FFFBEF" : "#D9CCAE"} {...thin} />{heat >= n - 1 && <circle cx="20" cy="13" r={heat >= n ? 6 : 4} fill={heat >= 8 ? "#D94F3D" : INK} />}</svg>)}</span>;
}

export function NightRoom({ view, pins, onGo, onTurn, busy, last }: { view: ProbeView; pins: number; onGo: (to: Item) => void; onTurn: (id: string) => void; busy: boolean; last: string | null }) {
  const you = useYou();
  const t = view.turn;
  const room = useRef<HTMLElement>(null);
  useEffect(() => { if (t?.id) room.current?.scrollIntoView({ behavior: "smooth", block: "start" }); }, [t?.id]);
  const mood: Mood = view.heat >= 8 ? "furious" : view.heat >= 5 ? "cross" : "calm";
  const go = (to: Item) => { play(to === "phone" ? "ring" : "page"); onGo(to); };
  const thing = (to: Exclude<Item, "mags">, name: string, n?: number) => <button key={to} className={`on-desk is-${to}`} onClick={() => go(to)}><svg viewBox="0 0 112 100" aria-hidden="true">{items[to]}</svg><span>{name}{n !== undefined && <b>{n}</b>}</span></button>;
  return (
    <section ref={room} className={`stage nightroom${t ? " visited" : ""}`} aria-label="Your office">
      <Office pins={pins} heat={view.heat} shut={view.heat >= 9} />
      {t && <div className="caller"><Person look={suspect(t.who)} mood={t.who === "crowd" || t.who === "solicitor" || t.who === "fixer" ? "cross" : "wary"} crop="full" flip label="Somebody at the door" /></div>}
      <div className="self"><Person look={you} mood={mood === "furious" ? "wary" : "calm"} crop="seated" /></div>
      {view.level !== "bad" && <button className="next-desk" onClick={() => go("mags")} aria-label="Mags, at the next desk"><Person look={suspect("mags")} mood="calm" crop="seated" flip /><span>Mags</span></button>}
      <svg className="nightdesk-top" viewBox="0 0 1600 130" preserveAspectRatio="none" aria-hidden="true"><path d="M0 22H1600V130H0Z" fill="#8C5A3C" {...st} /><path d="M0 22H1600V44H0Z" fill="#B4774E" {...st} /></svg>
      <svg className="lamp" viewBox="0 0 200 200" aria-hidden="true"><path d="M70 196H134V184H70ZM102 184V120L62 70" {...st} fill="#3E7D63" /><path d="M20 76L74 30L100 64L40 104Z" fill="#4E9168" {...st} /><path d="M40 104L100 64L190 190H60Z" fill="#FFE49A" opacity=".16" /></svg>
      <nav className="desk-things" aria-label="On your desk">{thing("papers", "The papers", view.papers.length)}{thing("phone", "Ring somebody")}{thing("board", "The board", pins)}{thing("line", "Timeline")}{thing("report", "Write it up")}</nav>
      <div className="hud-night"><p className="daysleft"><b>{view.daysLeft}</b> {view.daysLeft === 1 ? "day left" : "days left"}</p>{view.level !== "quiet" && <p className="noticed"><Eyes heat={view.heat} /><span>{view.heat >= 8 ? "Everyone knows" : view.heat >= 5 ? "People are talking" : view.heat >= 2 ? "You've been noticed" : "Nobody's noticed"}</span></p>}</div>
      {t ? <div className="callout" role="alertdialog" aria-labelledby="turn-title"><h2 id="turn-title">{t.title}</h2><p>{t.body}</p><div>{t.replies.map((r) => <button key={r.id} className="chunky" disabled={busy} onClick={() => { play("stamp"); onTurn(r.id); }}>{r.label}{r.days > 0 && <small>{r.days === 1 ? "a day" : `${r.days} days`}</small>}</button>)}</div></div>
        : last && <p className="aftermath" role="status">{last}</p>}
    </section>
  );
}
