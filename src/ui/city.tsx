"use client";
/**
 * Civitas. An old city with new things growing out of it, and each of the big buildings is one of the games.
 * The sky goes by the clock on the player's own wall.
 */
import { useEffect, useState, type ReactNode } from "react";
import { INK } from "./people/draw";

const st = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round", strokeLinecap: "round" } as const;
const thin = { stroke: INK, strokeWidth: 3.5, strokeLinejoin: "round", strokeLinecap: "round" } as const;
const no = { ...thin, fill: "none" } as const;
const MARBLE = "#F8EBD0", SHADE = "#DFC79C", TILE = "#D9694A", TILE2 = "#B54C37", LAPIS = "#3E63B8", GOLD = "#FFCB57", LEAF = "#5E9C6B";

export type Hour = "dawn" | "day" | "dusk" | "night";
const SKIES: Record<Hour, [string, string, string, string]> = {
  dawn: ["#6E7FC4", "#B58CC0", "#F2A08A", "#FFD79A"], day: ["#4FA9DC", "#7CC4E8", "#AEDDEB", "#FBEBC6"],
  dusk: ["#4B3486", "#A2488E", "#EE7560", "#FFC266"], night: ["#161A42", "#232B62", "#36448A", "#5B68AE"],
};
export const hourAt = (h: number): Hour => (h < 5 ? "night" : h < 8 ? "dawn" : h < 17 ? "day" : h < 20 ? "dusk" : "night");
export function useHour(): Hour {
  const [h, set] = useState<Hour>("dusk");
  useEffect(() => { const go = () => set(hourAt(new Date().getHours())); go(); const t = setInterval(go, 60_000); return () => clearInterval(t); }, []);
  return h;
}

/* ---- the name, cut in stone ---- */
const LETTERS: Record<string, [string, number]> = {
  C: ["M74 26C60 8 22 6 14 50C22 94 60 92 74 74", 88], I: ["M18 12V88M6 12H30M6 88H30", 36], V: ["M8 12L40 88L72 12M-2 12H18M62 12H82", 80], T: ["M8 12H72M40 12V88M28 88H52M8 12V24M72 12V24", 80], A: ["M8 88L40 12L72 88M-2 88H18M62 88H82M24 60H56", 80], S: ["M66 24C52 6 16 8 16 30C16 54 66 46 66 70C66 94 24 94 10 74", 78],
};
export function Carved({ word = "CIVITAS", className = "" }: { word?: string; className?: string }) {
  let x = 16;
  const at = [...word].map((c) => { const [d, w] = LETTERS[c]!; const here = x; x += w + 14; return { d, here }; });
  const cut = (stroke: string, width: number, dx = 0, dy = 0) => at.map((l, i) => <path key={i} d={l.d} transform={`translate(${l.here + dx} ${10 + dy})`} fill="none" stroke={stroke} strokeWidth={width} strokeLinejoin="round" strokeLinecap="round" />);
  return <svg className={`carved ${className}`} viewBox={`0 0 ${x + 4} 124`} role="img" aria-label={word.charAt(0) + word.slice(1).toLowerCase()}>{cut(INK, 29, 0, 6)}{cut(INK, 27)}{cut("#E8A83A", 17, 0, 1.5)}{cut("#FFF1CC", 15, 0, -1.5)}</svg>;
}

/* ---- the five buildings. Each one stands on the line y = 0. ---- */
const column = (x: number, y: number, h: number, w = 24) => <g key={x}><path d={`M${x - w / 2} ${y}V${y - h}H${x + w / 2}V${y}Z`} fill={MARBLE} {...st} /><path d={`M${x + w / 6} ${y}V${y - h}H${x + w / 2}V${y}Z`} fill={SHADE} /><path d={`M${x - w / 5} ${y - 8}V${y - h + 8}`} {...no} strokeWidth="2.500" opacity=".45" /><path d={`M${x - w / 2 - 6} ${y - h}H${x + w / 2 + 6}V${y - h - 11}H${x - w / 2 - 6}ZM${x - w / 2 - 6} ${y}H${x + w / 2 + 6}V${y - 9}H${x - w / 2 - 6}Z`} fill={MARBLE} {...st} /></g>;
const light = (x: number, y: number, w: number, h: number, on = true) => <path key={`${x}${y}`} d={`M${x} ${y}V${y - h + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${y}Z`} className={on ? "pane" : "pane off"} {...thin} />;

function Stage() { // Who Said It?
  return (<svg viewBox="-170 -250 340 264" aria-hidden="true">
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-158 + i * 24} 0C${-158 + i * 24} ${-132 + i * 20} ${158 - i * 24} ${-132 + i * 20} ${158 - i * 24} 0Z`} fill={i % 2 ? SHADE : MARBLE} {...st} />)}
    {[-118, -84, 84, 118].map((x, i) => <g key={x} transform={`translate(${x} ${-58 - (i % 3 ? 22 : 0)})`}><path d="M-10 12C-10 -4 10 -4 10 12Z" fill={["#3E7D63", "#B5322E", "#4F6FB0", "#C96F2E"][i]} {...thin} /><circle cy="-9" r="9" fill={["#DDA272", "#94603C", "#F3C6A0", "#6E4630"][i]} {...thin} /></g>)}
    <path d="M-74 0V-16H74V0Z" fill={TILE} {...st} /><path d="M-26 -16L-20 -66H20L26 -16Z" fill="#A4673E" {...st} /><path d="M-30 -66H30V-78H-30Z" fill="#C98A5A" {...st} /><path d="M0 -78V-98" {...st} /><circle cy="-104" r="8" fill="#4A4F73" {...thin} />
    <g className="bubble"><path d="M-92 -236H92C104 -236 110 -228 110 -218V-160C110 -148 104 -142 92 -142H26L0 -116L-4 -142H-92C-104 -142 -110 -150 -110 -160V-218C-110 -230 -104 -236 -92 -236Z" fill="#FFFBEF" {...st} /><path d="M-66 -176c0 -22 10 -34 30 -38l3 9c-10 4 -14 9 -15 16h13v24h-31zM-18 -176c0 -22 10 -34 30 -38l3 9c-10 4 -14 9 -15 16h13v24h-31z" fill="#E0563F" {...thin} /><path d="M34 -202H84M34 -186H84M34 -170H66" {...no} strokeWidth="5" /></g>
  </svg>);
}
function Court() {
  return (<svg viewBox="-190 -350 380 364" aria-hidden="true">
    <path d="M-176 0H176V-16H-176ZM-160 -16H160V-32H-160ZM-144 -32H144V-46H-144Z" fill={MARBLE} {...st} />
    <path d="M-128 -46V-176H128V-46Z" fill="#8C5A4A" {...st} /><path d="M-24 -46V-120a24 24 0 0 1 48 0V-46Z" fill="#4A2F3E" {...thin} />
    {[-116, -70, -38, 38, 70, 116].map((x) => column(x, -46, 118, 20))}
    <path d="M-144 -176H144V-196H-144Z" fill={MARBLE} {...st} /><path d="M-156 -196L0 -258L156 -196Z" fill={MARBLE} {...st} /><path d="M-110 -202L0 -245L110 -202Z" fill={LAPIS} {...thin} /><path d="M0 -240V-208M-28 -230H28M-28 -230l-10 16h20zM28 -230l-10 16h20z" {...no} stroke="#FFE7A8" />
    <path d="M-70 -236V-262H70V-236" fill={SHADE} {...st} /><path d="M-62 -262C-62 -340 62 -340 62 -262Z" fill={TILE} {...st} /><path d="M-22 -262C-22 -310 -14 -320 0 -320C14 -320 22 -310 22 -262" {...no} stroke={TILE2} strokeWidth="5" /><path d="M0 -320V-342" {...st} /><circle cy="-342" r="6" fill={GOLD} {...thin} />
  </svg>);
}
function Press() { // Political Detective
  return (<svg viewBox="-130 -330 270 344" aria-hidden="true">
    <path d="M-92 0L-84 -252L66 -262L86 0Z" fill="#6A4C86" {...st} /><path d="M40 -258L66 -262L86 0H56Z" fill="#523A6C" />
    <path d="M-98 -248L74 -260L78 -280L-96 -268Z" fill="#8C6BAA" {...st} />
    <path d="M-54 -270V-296H-46M-30 -272V-296H-36" {...st} fill="none" /><path d="M-64 -296H-20V-318L-42 -330L-64 -318Z" fill="#C98A5A" {...st} />
    {light(-62, -184, 34, 46)}{light(-8, -188, 34, 46, false)}{light(-60, -108, 34, 46, false)}
    <g><rect x="-10" y="-150" width="44" height="46" className="pane" {...thin} /><path d="M4 -104c0 -14 16 -14 16 0zM12 -118m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M2 -121H22" fill={INK} stroke={INK} strokeWidth="3" /></g>
    <path d="M-78 0V-56H-30V0Z" fill="#3B2A4E" {...st} /><circle cx="-40" cy="-28" r="3.500" fill={GOLD} /><path d="M-8 0V-52H70V0Z" className="pane" {...st} /><path d="M6 -40H56M6 -28H56M6 -16H40" {...no} />
    <path d="M-88 -60H80L90 -38H-98Z" fill={GOLD} {...st} /><path d="M-60 -60L-66 -38M-30 -60L-34 -38M0 -60L-2 -38M30 -60V-38M56 -60L62 -38" {...no} />
    <g className="swing" transform="translate(92 -196)"><path d="M-14 -12H26V0" {...no} strokeWidth="5" /><circle cx="26" cy="26" r="25" fill="#BFE6F2" {...st} /><path d="M10 26c8 -13 24 -13 32 0c-8 13 -24 13 -32 0z" fill="#FFFBEF" {...thin} /><circle cx="26" cy="26" r="6" fill={INK} /><path d="M9 45L-4 62" stroke={INK} strokeWidth="11" strokeLinecap="round" /></g>
  </svg>);
}
function Palace() { // Prime Minister Simulator
  return (<svg viewBox="-210 -270 420 284" aria-hidden="true">
    <path d="M-192 0V-128H192V0Z" fill={MARBLE} {...st} /><path d="M150 0V-128H192V0Z" fill={SHADE} /><path d="M-204 -128H204V-146H-204Z" fill={TILE} {...st} />
    {[-172, -134, -96, 72, 110, 148].map((x) => light(x, -74, 24, 40))}{[-172, -134, -96, 72, 110, 148].map((x, i) => light(x, -12, 24, 44, i % 2 === 0))}
    <path d="M-58 0V-176H58V0Z" fill={MARBLE} {...st} /><path d="M34 0V-176H58V0Z" fill={SHADE} /><path d="M-72 -176L0 -214L72 -176Z" fill={TILE} {...st} />
    <circle cy="-146" r="17" fill="#FFFBEF" {...st} /><path d="M0 -146V-157M0 -146H8" {...no} /><path d="M-26 0V-76a26 26 0 0 1 52 0V0Z" fill="#7C3A2C" {...st} /><path d="M0 0V-100" {...no} /><circle cx="-7" cy="-42" r="3.500" fill={GOLD} /><circle cx="7" cy="-42" r="3.500" fill={GOLD} />
    <path d="M-22 0L-44 14H44L22 0Z" fill="#C9333B" {...thin} /><path d="M0 -214V-264" {...st} /><g className="flag"><path d="M0 -262C18 -272 30 -252 52 -262V-234C30 -224 18 -244 0 -234Z" fill={GOLD} {...thin} /></g>
    {[-44, 44].map((x) => <g key={x}><path d={`M${x - 12} 0V-16H${x + 12}V0Z`} fill="#C98A5A" {...thin} /><path d={`M${x} -16c-22 -6 -18 -40 0 -46c18 6 22 40 0 46z`} fill={LEAF} {...thin} /></g>)}
  </svg>);
}
function Tower() { // Crisis Room
  return (<svg viewBox="-130 -360 260 374" aria-hidden="true">
    <path d="M-78 0L-66 -226H66L78 0Z" fill="#7F93B8" {...st} /><path d="M26 -226H66L78 0H36Z" fill="#62769E" />
    <path d="M-84 -226H84V-256H62V-240H36V-256H12V-240H-12V-256H-36V-240H-62V-256H-84Z" fill="#9FB1D1" {...st} />
    <path d="M-58 -52H-30M-10 -84H20M-50 -120H-24M12 -150H42M-44 -184H-16M24 -40H54" {...no} opacity=".5" />
    {light(-44, -140, 24, 44)}{light(20, -140, 24, 44)}{light(-12, -180, 24, 40, false)}<path d="M-26 0V-54a26 26 0 0 1 52 0V0Z" fill="#33406B" {...st} /><path d="M-26 -30H26M-9 0V-78M9 0V-78" {...no} />
    <path d="M0 -250V-296" {...st} /><g className="dish"><path d="M-44 -326C-44 -276 30 -262 52 -284Z" fill="#F8EBD0" {...st} /><path d="M4 -304L30 -334" {...no} strokeWidth="5" /><circle cx="32" cy="-337" r="7" fill="#E0563F" {...thin} /></g>
    <g className="beacon"><path d="M-74 -256a13 15 0 0 1 26 0z" fill="#F0604D" {...thin} /></g>
  </svg>);
}
export const BUILDINGS: Record<string, { art: ReactNode; sign: string }> = {
  "who-said-it": { art: <Stage />, sign: "Who Said It?" }, constitution: { art: <Court />, sign: "Constitution Challenge" }, detective: { art: <Press />, sign: "Political Detective" }, "prime-minister": { art: <Palace />, sign: "Prime Minister" }, "crisis-room": { art: <Tower />, sign: "Crisis Room" },
};

/** Where the next one is going up. */
export const Site = () => (
  <svg viewBox="-110 -230 220 244" aria-hidden="true">
    <path d="M-62 0V-92H44V0Z" fill={MARBLE} {...st} /><path d="M-62 -92V-118H-40V-104H-20V-126H2V-100H24V-112H44V-92Z" fill={SHADE} {...st} /><path d="M-62 -46H44M-28 -92V-46M8 -46V0M-28 -14V0" {...no} opacity=".4" />
    <path d="M-88 0V-150M74 0V-150M-96 -70H82M-96 -138H82M-88 -70L-30 0M74 -138L20 -70" {...no} stroke={INK} strokeWidth="9" /><path d="M-88 0V-150M74 0V-150M-96 -70H82M-96 -138H82M-88 -70L-30 0M74 -138L20 -70" {...no} stroke="#E8A83A" strokeWidth="4" />
    <g className="crane"><path d="M24 -138V-222M-40 -208H92M24 -222L92 -208M24 -222L-40 -208" {...no} strokeWidth="5" /><path d="M-48 -212h18v18h-18z" fill="#6A4C86" {...thin} /><path d="M80 -208V-176" {...no} /><path d="M66 -176h28v18h-28z" fill={TILE} {...thin} /></g>
  </svg>);

/* ---- the sky, the hills and everybody else's houses ---- */
const house = (x: number, y: number, w: number, h: number, wall: string, roof: "flat" | "tile" | "dome" | "glass", lit = 1) => (
  <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
    <path d={`M0 0V${-h}H${w}V0Z`} fill={wall} {...thin} />
    {roof === "tile" && <path d={`M-6 ${-h}L${w / 2} ${-h - w * 0.36}L${w + 6} ${-h}Z`} fill={TILE} {...thin} />}{roof === "dome" && <path d={`M4 ${-h}C4 ${-h - w * 0.75} ${w - 4} ${-h - w * 0.75} ${w - 4} ${-h}Z`} fill={LAPIS} {...thin} />}{roof === "flat" && <path d={`M-5 ${-h}H${w + 5}V${-h - 9}H-5Z`} fill={SHADE} {...thin} />}
    {roof === "glass" ? <path d={Array.from({ length: Math.floor(h / 20) - 1 }, (_, i) => `M8 ${-h + 16 + i * 20}H${w - 8}`).join("")} className="strips" strokeWidth="7" /> : Array.from({ length: Math.max(1, Math.floor(w / 26)) }, (_, i) => light(10 + i * 26, -h + 36, 12, 20, (i + lit) % 3 !== 0))}
  </g>);
export function CitySky({ hour }: { hour: Hour }) {
  const [a, b, c, d] = SKIES[hour], night = hour === "night";
  const sun = { dawn: [330, 430], day: [1290, 130], dusk: [1180, 420], night: [1290, 150] }[hour] as [number, number];
  return (
    <svg className="cityscape" viewBox="0 0 1600 860" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <rect width="1600" height="860" fill={a} /><path d="M0 200C300 160 600 230 900 190S1400 170 1600 210V860H0Z" fill={b} /><path d="M0 340C260 300 560 370 860 330S1380 310 1600 350V860H0Z" fill={c} /><path d="M0 450C300 420 600 480 900 440S1400 430 1600 460V860H0Z" fill={d} />
      {night && Array.from({ length: 46 }, (_, i) => <circle key={i} className="star" cx={(i * 211) % 1600} cy={20 + ((i * 97) % 330)} r={1.6 + (i % 3)} fill="#FFF3C9" style={{ animationDelay: `${-(i % 9) * 0.5}s` }} />)}
      <circle cx={sun[0]} cy={sun[1]} r={night ? 46 : 62} fill={night ? "#FFF3D1" : "#FFE08A"} stroke={INK} strokeWidth="5" />{night && <path d={`M${sun[0] - 8} ${sun[1] - 40}a42 42 0 1 0 46 62a48 48 0 0 1 -46 -62z`} fill={a} opacity=".22" />}
      {[[120, 110, 1, 70], [560, 70, 0.7, 95], [1000, 150, 0.85, 80]].map(([x, y, k, t], i) => <g key={i} className="drift" style={{ animationDuration: `${t}s` }}><path d={`M${x} ${y}c6 -28 46 -34 60 -10c20 -14 48 2 44 22c26 0 30 32 4 34H${x! - 14}c-26 -4 -20 -42 14 -46z`} transform={`scale(${k})`} fill={night ? "#4A5798" : "#FFFBEF"} stroke={INK} strokeWidth="4.500" strokeLinejoin="round" /></g>)}
      <g className="birds" {...no}><path d="M700 250q10 -11 20 0q10 -11 20 0M750 276q8 -9 16 0q8 -9 16 0M660 290q7 -8 14 0q7 -8 14 0" /></g>
      <g className="land-lies"><path d="M0 560C160 470 330 500 470 540C640 450 860 430 1010 530C1180 470 1420 470 1600 550V860H0Z" fill="#8FA97B" {...st} />
      <g>{/* the aqueduct */}<path d="M-10 500H430V524H-10Z" fill={SHADE} {...thin} />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${i * 56 - 20} 620V524H${i * 56 + 36}V620H${i * 56 + 24}V566a16 16 0 0 0 -32 0V620Z`} fill={MARBLE} {...thin} />)}</g>
      <g>{[[1390, 480], [1470, 500], [1545, 474]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M-4 90L-2 0H2L4 90Z" fill="#FFFBEF" {...thin} /><g className="blades" style={{ animationDuration: `${5 + i}s` }}>{[0, 120, 240].map((r) => <path key={r} d="M-3 0C-8 -20 -4 -48 0 -56C4 -48 6 -20 3 0Z" transform={`rotate(${r})`} fill="#FFFBEF" stroke={INK} strokeWidth="2.600" />)}</g><circle r="5" fill={GOLD} stroke={INK} strokeWidth="2.600" /></g>)}</g>
      <g>{house(470, 640, 60, 190, "#9CC3D8", "glass")}{house(540, 640, 74, 250, "#86AFC8", "glass")}{house(1040, 640, 66, 226, "#9CC3D8", "glass")}{house(1112, 640, 54, 160, "#86AFC8", "glass")}{house(620, 640, 58, 120, MARBLE, "dome")}{house(980, 640, 56, 110, "#F0C79A", "tile")}</g>
      <path d="M0 640C240 590 480 620 800 606S1360 590 1600 636V860H0Z" fill="#E7B36A" {...st} />
      <g>{house(20, 700, 70, 90, "#F0C79A", "tile")}{house(96, 704, 56, 120, MARBLE, "flat", 2)}{house(300, 690, 64, 96, MARBLE, "tile", 2)}{house(368, 694, 52, 70, "#E9A77C", "flat")}{house(1168, 690, 58, 86, "#F0C79A", "tile")}{house(1232, 694, 60, 116, MARBLE, "dome", 2)}{house(1496, 704, 74, 92, "#E9A77C", "tile")}</g>
      <path d="M0 720C300 690 620 716 800 708S1300 692 1600 722V860H0Z" fill="#D98C55" {...st} /><path d="M700 860C730 800 760 760 790 712H820C850 760 890 800 930 860Z" fill="#F3D9A4" {...thin} />
      {[[60, 790], [250, 820], [500, 800], [1120, 812], [1380, 796], [1540, 826]].map(([x, y], i) => <path key={i} d={`M${x} ${y}h46l8 14h-46z`} fill="#C67A47" stroke={INK} strokeWidth="2.600" opacity=".55" />)}
      {[[232, 742, 1], [676, 742, 0.8], [956, 742, 0.85], [1446, 744, 1.05]].map(([x, y, k], i) => <g key={i} transform={`translate(${x} ${y}) scale(${k})`}><path d="M0 0C-26 -26 -18 -104 0 -126C18 -104 26 -26 0 0Z" fill="#3F7A5C" {...thin} /><path d="M2 -6C14 -30 14 -80 4 -108" {...no} stroke="#2C5A43" /></g>)}
</g>
    </svg>
  );
}

/** The top of a game's own page: its building, its name, and its part of town. */
export function Masthead({ id, title, line, children }: { id: string; title: string; line?: string; children?: ReactNode }) {
  return (
    <header className={`masthead of-${id}`}>
      <svg className="lie" viewBox="0 0 1600 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 170C260 90 520 130 800 150S1340 60 1600 130V260H0Z" className="far" {...st} /><path d="M0 214C300 180 600 226 900 206S1380 176 1600 212V260H0Z" className="near" {...st} /></svg>
      <div className="of-it">{BUILDINGS[id]!.art}</div>
      <div><h1>{title}</h1>{line && <p>{line}</p>}{children}</div>
    </header>
  );
}
