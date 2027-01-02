"use client";
/** The cabinet room. One drawing for each country, the people round the table, and the things on it. */
import type { ReactNode } from "react";
import { INK, type Mood } from "../../people/draw";

const st = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round", strokeLinecap: "round" } as const;
const thin = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round", strokeLinecap: "round", fill: "none" } as const;
const SKINS = ["#DDA272", "#BE8153", "#94603C", "#F3C6A0"], SHIRTS = ["#C96F2E", "#F6F1E4", "#3E7D63", "#B5322E", "#4F6FB0", "#E6B23E"];

/** The street outside. The less they like you, the more of them there are. */
function Crowd({ approval, x0, x1, y }: { approval: number; x0: number; x1: number; y: number }) {
  const n = approval > 52 ? 0 : approval > 44 ? 4 : approval > 36 ? 9 : approval > 28 ? 15 : 22;
  const angry = approval < 37;
  return <g className={angry ? "crowd angry" : "crowd"}>{Array.from({ length: n }, (_, i) => {
    const row = i % 2, x = x0 + ((i * 97.3) % (x1 - x0)), by = y - row * 16;
    return <g key={i} transform={`translate(${x} ${by})`}><g className="one" style={{ animationDelay: `${-(i * 0.37) % 2}s` }}>
      {angry && i % 3 === 0 && <g><path d="M0 -26V-62" stroke="#6B3F22" strokeWidth="4" /><rect x="-20" y="-86" width="40" height="26" rx="2" fill="#F6F1E4" stroke={INK} strokeWidth="3" /><path d={i % 2 ? "M-11 -73H11" : "M0 -81V-72M0 -66V-65"} stroke="#B5322E" strokeWidth="5" strokeLinecap="round" /></g>}
      <path d="M-15 14C-15 -6 15 -6 15 14Z" fill={SHIRTS[i % 6]} stroke={INK} strokeWidth="3" /><circle cy="-16" r="13" fill={SKINS[i % 4]} stroke={INK} strokeWidth="3" /><path d="M-13 -18C-12 -34 12 -34 13 -18C6 -23 -6 -23 -13 -18Z" fill="#2A2438" />
      <path d={angry ? "M-6 -16l4 2M8 -16l-4 2M-3 -8q4 -3 8 0" : "M-4 -15v1M6 -15v1M-2 -9h6"} stroke={INK} strokeWidth="2.400" strokeLinecap="round" fill="none" /></g></g>; })}</g>;
}
function IndiaRoom({ approval }: { approval: number }) {
  const arch = (x: number) => `M${x} 330V150C${x} 60 ${x + 200} 60 ${x + 200} 150V330Z`;
  return (<>
    <rect width="1200" height="600" fill="#E7B98A" /><rect width="1200" height="64" fill="#C98A5A" /><path d="M0 64H1200" {...st} />
    {Array.from({ length: 25 }, (_, i) => <path key={i} d={`M${i * 50} 64q25 26 50 0z`} fill="#D89C6C" stroke={INK} strokeWidth="3" />)}
    {[90, 500, 910].map((x, k) => <g key={x}><clipPath id={`arch${k}`}><path d={arch(x)} /></clipPath><g clipPath={`url(#arch${k})`}>
      <rect x={x} y="60" width="200" height="280" fill="#FBE3B0" /><circle cx={x + 150 - k * 40} cy="130" r="26" fill="#F6C25B" />
      <path d={`M${x - 20} 262h60v-34h16c0 -30 50 -30 50 0h16v34h100v90h-260z`} fill="#D98F63" stroke={INK} strokeWidth="3" /><path d={`M${x + 74} 198v-20`} stroke={INK} strokeWidth="3" /><path d={`M${x + 74} 178h20v11h-20z`} fill="#C96F2E" stroke={INK} strokeWidth="2.400" />
      <path d={`M${x - 10} 290C${x + 20} 260 ${x + 50} 270 ${x + 60} 292C${x + 90} 268 ${x + 150} 262 ${x + 210} 292V340H${x - 10}Z`} fill="#7FA06A" stroke={INK} strokeWidth="3" />
      <Crowd approval={approval} x0={x + 14} x1={x + 190} y={322} /></g>
      <path d={arch(x)} fill="none" stroke={INK} strokeWidth="6" /><path d={`M${x + 100} 82V330M${x} 210H${x + 200}`} stroke="#8C4F2C" strokeWidth="9" /><path d={`M${x - 14} 330H${x + 214}V352H${x - 14}Z`} fill="#C98A5A" {...st} /></g>)}
    <g transform="translate(396 92)"><rect width="76" height="96" rx="3" fill="#8C4F2C" {...st} /><rect x="11" y="11" width="54" height="74" {...thin} fill="#F6F1E4" /><path d="M38 20c-16 8 -14 24 -20 30c8 10 16 24 20 30c6 -12 12 -22 20 -28c-8 -8 -4 -24 -20 -32z" fill="#D9A25C" stroke={INK} strokeWidth="2.600" /></g>
    <g transform="translate(728 92)"><circle cx="48" cy="48" r="42" fill="#F6F1E4" {...st} /><path d="M48 48V22M48 48L64 58" {...thin} strokeWidth="5" /></g>
    <g transform="translate(600 42)"><path d="M0 -42V34" stroke={INK} strokeWidth="6" /><g className="fan"><ellipse cx="-74" cy="42" rx="70" ry="9" fill="#8C4F2C" {...st} /><ellipse cx="74" cy="42" rx="70" ry="9" fill="#8C4F2C" {...st} /></g><circle cy="42" r="15" fill="#E3BE58" {...st} /></g>
    <g transform="translate(1146 120)"><path d="M0 0V330" stroke="#8C4F2C" strokeWidth="9" /><circle cy="-6" r="9" {...thin} fill="#E3BE58" /><path d="M-4 8C-34 20 -40 60 -44 128L-4 120Z" fill="#F08A32" {...st} /><path d="M-17 15C-32 40 -36 80 -38 126.500L-29 125C-26 80 -22 40 -10 11Z" fill="#fff" /><path d="M-4 52C-10 76 -12 100 -14 122L-4 120Z" fill="#3E8A4E" /><path d="M-4 8C-34 20 -40 60 -44 128L-4 120Z" fill="none" {...st} /></g>
  </>);
}
function UkRoom({ approval }: { approval: number }) {
  return (<>
    <rect width="1200" height="600" fill="#7F9A8B" /><rect y="330" width="1200" height="270" fill="#5F7C6F" /><path d="M0 330H1200" {...st} /><rect width="1200" height="40" fill="#F1E9D6" /><path d="M0 40H1200" {...st} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 104 - 20} y="350" width="78" height="120" fill="none" stroke="#486356" strokeWidth="4" />)}
    {[110, 900].map((x, k) => <g key={x}><clipPath id={`sash${k}`}><rect x={x} y="76" width="190" height="246" /></clipPath><g clipPath={`url(#sash${k})`}><rect x={x} y="76" width="190" height="246" fill="#C4D2DC" />
      <path d={`M${x - 10} 128c20 -20 46 -14 54 0c26 -16 60 -6 62 10h-120z`} fill="#E9EFF2" />
      <path d={`M${x + 120} 300V150l16 -30l16 30V300Z`} fill="#A58C62" stroke={INK} strokeWidth="3" /><circle cx={x + 136} cy="170" r="11" fill="#F6F1E4" stroke={INK} strokeWidth="2.600" /><path d={`M${x + 136} 170v-7M${x + 136} 170h5`} stroke={INK} strokeWidth="2.400" />
      <path d={`M${x - 6} 300V240h30v-16h34v16h30v60z`} fill="#8C7C68" stroke={INK} strokeWidth="3" /><path d={`M${x - 10} 288H${x + 210}V330H${x - 10}Z`} fill="#6F9160" stroke={INK} strokeWidth="3" />
      <g className="rain">{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${x + ((i * 53) % 190)} ${60 + ((i * 71) % 200)}l-7 22`} stroke="#EAF1F5" strokeWidth="2.400" strokeLinecap="round" />)}</g>
      <Crowd approval={approval} x0={x + 14} x1={x + 176} y={312} /></g>
      <rect x={x} y="76" width="190" height="246" fill="none" stroke="#F6F1E4" strokeWidth="14" /><path d={`M${x + 64} 76V322M${x + 127} 76V322M${x} 158H${x + 190}M${x} 240H${x + 190}`} stroke="#F6F1E4" strokeWidth="6" /><rect x={x - 8} y="68" width="206" height="262" fill="none" {...st} />
      <path d={`M${x - 34} 54H${x + 224}V74H${x - 34}Z`} fill="#8C2F39" {...st} /><path d={`M${x - 30} 74H${x + 26}C${x + 20} 160 ${x + 6} 220 ${x - 14} 330H${x - 30}Z`} fill="#A63A45" {...st} /><path d={`M${x + 220} 74H${x + 164}C${x + 170} 160 ${x + 184} 220 ${x + 204} 330H${x + 220}Z`} fill="#A63A45" {...st} /></g>)}
    <g transform="translate(430 92)"><rect x="40" y="-22" width="260" height="130" rx="4" fill="#C39A4E" {...st} /><rect x="56" y="-6" width="228" height="98" {...thin} fill="#9FC0CC" /><path d="M56 62c30 -26 60 -20 80 -4c30 -24 90 -20 148 6v28H56z" fill="#6F9160" stroke={INK} strokeWidth="2.600" /><path d="M150 70l12 -34l16 34zM178 70l8 -22l12 22z" fill="#F6F1E4" stroke={INK} strokeWidth="2.600" /></g>
    <g transform="translate(430 232)"><path d="M0 0H340V26H0Z" fill="#F6F1E4" {...st} /><path d="M18 26H322V150H18Z" fill="#E6DCC6" {...st} /><path d="M76 56H264V150H76Z" fill="#2A2438" {...st} /><g className="fire"><path d="M120 150c-16 -34 14 -40 12 -66c24 14 20 34 34 36c2 -12 12 -18 12 -18c6 20 32 24 20 48z" fill="#F08A32" stroke={INK} strokeWidth="3" /><path d="M146 150c-8 -18 8 -22 10 -36c12 10 20 22 14 36z" fill="#FBD35B" /></g><path d="M40 -2v-34h22v34zM284 -2c-12 -14 -8 -30 8 -36c16 6 20 22 8 36z" {...thin} fill="#4F6FB0" /></g>
  </>);
}
/** Ambara governs from a veranda, because the ministry hasn't got a roof. */
function IslandRoom({ approval }: { approval: number }) {
  const ship = (x: number, flag: string, flip = 1) => <g transform={`translate(${x} 262) scale(${flip} 1)`}><path d="M-74 0H76L58 26H-60Z" fill="#8A94AE" {...st} /><path d="M-34 0V-22H30V0M-12 -22V-42H14V-22" fill="#A7B0C6" {...st} /><path d="M0 -42V-72M30 -10h26" {...thin} strokeWidth="5" /><path d="M1 -72h28v17h-28z" fill={flag} stroke={INK} strokeWidth="3" /></g>;
  const palm = (x: number, y: number, k: number) => <g transform={`translate(${x} ${y}) scale(${k} ${Math.abs(k)})`}><path d="M0 0C6 -50 -4 -100 14 -150" stroke={INK} strokeWidth="21" fill="none" /><path d="M0 0C6 -50 -4 -100 14 -150" stroke="#A4673E" strokeWidth="12" fill="none" />{[[-64, 18], [-52, -26], [-8, -52], [48, -40], [74, 6]].map(([dx, dy], i) => <path key={i} d={`M14 -150Q${14 + dx! / 2} ${-176 + dy! / 2} ${14 + dx!} ${-150 + dy!}Q${14 + dx! / 2} ${-144 + dy! / 2} 14 -150Z`} fill={i % 2 ? "#4E9168" : "#5FA877"} stroke={INK} strokeWidth="4" strokeLinejoin="round" />)}<circle cx="8" cy="-142" r="8" fill="#8C4F2C" stroke={INK} strokeWidth="3" /><circle cx="24" cy="-140" r="8" fill="#8C4F2C" stroke={INK} strokeWidth="3" /></g>;
  return (<>
    <rect width="1200" height="600" fill="#8FD0E8" /><path d="M0 110C240 70 420 130 640 96S1040 90 1200 116V300H0Z" fill="#B9E3EA" /><circle cx="250" cy="96" r="38" fill="#FFE08A" {...st} />
    <g className="plume"><path d="M836 92c-34 -4 -30 -46 2 -44c2 -34 58 -38 62 -8c34 -10 50 30 20 42c-12 14 -60 18 -84 10z" fill="#E7E4EE" {...st} /></g><path d="M640 286L800 112C820 96 870 96 888 112L1060 286Z" fill="#6E8C6A" {...st} /><path d="M800 112C820 96 870 96 888 112L912 138L884 128L862 150L838 126L808 142L782 132Z" {...thin} fill="#8C5A4A" /><path d="M838 112q10 8 22 0" stroke="#F0604D" strokeWidth="8" strokeLinecap="round" fill="none" />
    <rect y="252" width="1200" height="120" fill="#3E9CB8" /><path d="M0 252H1200" {...st} /><path d="M40 284h70M180 306h60M520 290h80M700 316h60M940 296h70M1080 318h60" stroke="#8FD0E8" strokeWidth="6" strokeLinecap="round" />
    {ship(168, "#4470C4")}{ship(1040, "#D94F3D", -1)}
    <path d="M0 350C200 318 380 352 600 340S1000 322 1200 350V600H0Z" fill="#F0D59A" {...st} />
    {[[70, "#4470C4"], [300, "#E98B2E"], [470, "#4470C4"], [730, "#8C6BAA"], [930, "#E98B2E"]].map(([x, c], i) => <g key={i} transform={`translate(${x} 352)`}><path d="M0 0V-34H66V0Z" {...thin} fill="#F8EBD0" /><path d="M-8 -34L32 -62L74 -34Z" {...thin} fill={c as string} /><path d="M24 0V-20H40V0Z" {...thin} fill="#8C4F2C" /></g>)}
    <Crowd approval={approval} x0={110} x1={1090} y={372} />{palm(20, 420, 1.15)}{palm(1176, 420, -1.2)}
    <rect width="1200" height="44" fill="#A4673E" /><path d="M0 44H1200" {...st} />{Array.from({ length: 31 }, (_, i) => <path key={i} d={`M${i * 40} 44l20 30l20 -30z`} fill={i % 2 ? "#E0AE78" : "#C98A5A"} stroke={INK} strokeWidth="3" />)}
    {[330, 860].map((x) => <g key={x}><path d={`M${x} 44V600h26V44z`} fill="#8C4F2C" {...st} /></g>)}<path d="M0 402H1200V420H0Z" fill="#A4673E" {...st} />{Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${i * 41 + 14} 420V600`} stroke="#8C4F2C" strokeWidth="10" />)}
  </>);
}
export const Backdrop = ({ country, approval }: { country: string; approval: number }) => <svg className="backdrop" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMin slice" aria-hidden="true">{country === "india" ? <IndiaRoom approval={approval} /> : country === "ambara" ? <IslandRoom approval={approval} /> : <UkRoom approval={approval} />}</svg>;
export const TableTop = ({ country }: { country: string }) => { const [top, side, edge] = country === "india" ? ["#9A5B33", "#6F3C20", "#B9774A"] : country === "ambara" ? ["#D9A25C", "#A86B35", "#EBC285"] : ["#7A4A33", "#54301F", "#986247"]; return (
  <svg className="tabletop" viewBox="0 0 1200 250" preserveAspectRatio="none" aria-hidden="true"><path d="M30 92C30 30 1170 30 1170 92V250H30Z" fill={side} {...st} /><ellipse cx="600" cy="92" rx="574" ry="62" fill={top} {...st} /><ellipse cx="600" cy="90" rx="540" ry="50" fill="none" stroke={edge} strokeWidth="5" /></svg>); };

/* ---- the things on the table ---- */
export type Thing = "street" | "thread" | "papers" | "phone" | "house" | "world" | "news" | "aims" | "calendar";
const things: Record<Thing, ReactNode> = {
  street: <g><path d="M14 34H98V90H14Z" fill="#FFFBEF" {...st} /><path d="M8 34L18 12H94L104 34a8 9 0 0 1 -16 0a8 9 0 0 1 -16 0a8 9 0 0 1 -16 0a8 9 0 0 1 -16 0a8 9 0 0 1 -16 0a8 9 0 0 1 -16 0z" fill="#D94F3D" {...st} /><path d="M26 62H86V90H26Z" fill="#C98A3E" {...st} /><path d="M36 62c0 -12 14 -12 14 0M54 62c0 -14 18 -14 18 0" fill="#F08A32" {...st} /></g>,
  thread: <g><path d="M24 22C50 10 60 50 40 56S60 92 88 76" fill="none" stroke="#1C1F3A" strokeWidth="11" strokeLinecap="round" /><path d="M24 22C50 10 60 50 40 56S60 92 88 76" fill="none" stroke="#D94F3D" strokeWidth="5" strokeLinecap="round" /><circle cx="22" cy="22" r="13" fill="#FFCB57" {...st} /><circle cx="42" cy="56" r="12" fill="#8FC4E8" {...st} /><circle cx="90" cy="74" r="13" fill="#7FB59A" {...st} /></g>,
  papers: <g><path d="M12 62L70 52L98 74L38 88Z" fill="#D9C48F" {...st} /><path d="M10 52L68 42L97 64L36 78Z" fill="#F3E8CC" {...st} /><path d="M12 42L70 32L98 54L38 68Z" fill="#FFFBEF" {...st} /><path d="M34 46l30 -5M42 54l30 -6" {...thin} /><path d="M70 30L98 52L92 58L82 42Z" {...thin} fill="#B5322E" /></g>,
  phone: <g><path d="M22 84L30 50H82L90 84Z" fill="#B5322E" {...st} /><circle cx="56" cy="66" r="13" {...thin} fill="#F6F1E4" /><circle cx="56" cy="66" r="4" fill={INK} /><g className="receiver"><path d="M12 42C14 20 98 20 100 42L98 52H78L76 42C68 37 44 37 36 42L34 52H14Z" fill="#D0433D" {...st} /><path d="M28 33Q56 24 84 33" stroke="#F0968E" strokeWidth="4" fill="none" strokeLinecap="round" /></g></g>,
  house: <g><path d="M12 82H100V90H12Z" fill="#C9B38A" {...st} /><path d="M18 54H94V82H18Z" fill="#F1E4C4" {...st} /><path d="M30 54v28M44 54v28M68 54v28M82 54v28" {...thin} /><path d="M12 54L56 34L100 54Z" fill="#D9C48F" {...st} /><path d="M42 40C42 20 70 20 70 40Z" fill="#C98A5A" {...st} /><path d="M56 22V8M56 9h14v8h-14" {...thin} /></g>,
  world: <g><path d="M34 90H78M56 90V78" {...st} fill="none" /><circle cx="56" cy="46" r="32" fill="#6FA8C8" {...st} /><path d="M36 32c10 -10 20 -4 18 6c-4 8 -14 4 -16 14c-8 0 -10 -12 -2 -20zM62 46c12 -6 20 2 16 14c-6 10 -14 8 -14 0c-6 -4 -6 -10 -2 -14z" fill="#7FA06A" stroke={INK} strokeWidth="3" /><path d="M32 16C6 40 20 76 50 82" {...st} fill="none" /></g>,
  news: <g><path d="M12 30L84 20L100 76L26 88Z" fill="#F3EFE3" {...st} /><path d="M22 38L78 30" stroke={INK} strokeWidth="7" strokeLinecap="round" /><path d="M27 52L50 49M29 61L52 58M32 71L55 67" {...thin} /><path d="M60 46L84 43L88 62L65 66Z" {...thin} fill="#9AA0B8" /></g>,
  aims: <g><path d="M22 18H88V90H22Z" fill="#FBE08A" {...st} /><path d="M32 36l5 5l8 -10M32 56l5 5l8 -10M32 76l5 5l8 -10" stroke="#3E7D63" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M54 37H78M54 57H78M54 77H72" {...thin} /></g>,
  calendar: <g><path d="M18 24H94V90H18Z" fill="#FFFBEF" {...st} /><path d="M18 24H94V44H18Z" fill="#B5322E" {...st} /><path d="M36 16v14M76 16v14" {...st} fill="none" /></g>,
};
export const ThingArt = ({ of }: { of: Thing }) => <svg viewBox="0 0 112 100" aria-hidden="true" className="thing-art">{things[of]}</svg>;

/* ---- the dials ---- */
export type Dial = "approval" | "prices" | "reserves" | "party" | "deficit" | "jobs" | "allies" | "growth";
const dial: Record<Dial, ReactNode> = {
  approval: <path d="M14 30V18h6V30zM22 30V17l6 -10c5 0 4 6 3 9h7c3 0 3 3 2 5l-3 8c-1 2 -3 2 -5 2z" fill="#F6C25B" />,
  prices: <><path d="M9 21L23 7h12v12L21 33z" fill="#E98B72" /><circle cx="30" cy="12.500" r="2" fill="#fff" /></>,
  reserves: <><ellipse cx="22" cy="30" rx="13" ry="5" fill="#E3BE58" /><ellipse cx="22" cy="23" rx="13" ry="5" fill="#F1D27A" /><ellipse cx="22" cy="16" rx="13" ry="5" fill="#F6E09A" /></>,
  party: <path d="M12 36V8M12 9c8 -5 12 4 22 0v15c-10 4 -14 -5 -22 0" fill="#7FB59A" />,
  deficit: <><path d="M8 14h26v20H8z" fill="#A86B43" /><path d="M8 14l20 -6v6M26 21h10v8H26z" fill="#C98A5A" /></>,
  jobs: <><path d="M7 16h28v18H7z" fill="#8FB7D8" /><path d="M15 16v-6h12v6M7 24h28" fill="none" /></>,
  allies: <path d="M6 20l9 -7l7 4l7 -4l9 7l-12 12c-3 2 -5 2 -8 0z" fill="#DDA272" />,
  growth: <path d="M6 34V24l9 5v-9l9 5V8h10v26z" fill="#9AA0B8" />,
};
export const DialArt = ({ of }: { of: Dial }) => <svg viewBox="0 0 42 42" aria-hidden="true"><g stroke={INK} strokeWidth="2.800" strokeLinejoin="round" strokeLinecap="round">{dial[of]}</g></svg>;
export type { Mood };
