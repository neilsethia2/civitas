"use client";
/** The situation room, and what's on the table in it. */
import type { ReactNode } from "react";
import type { CrisisView, MapView } from "../../../server/crisis";
import { INK } from "../../people/draw";
import { Wall } from "./common";

const st = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round", strokeLinecap: "round" } as const;
const thin = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round", strokeLinecap: "round" } as const;

export function WarRoom({ map, seats, me, mood, hot, tension = 46 }: { map: MapView; seats: { id: string; name: string }[]; me?: string; mood?: CrisisView["mood"]; hot?: boolean; tension?: number }) {
  const lamp = hot ? "#F0604D" : tension > 47 ? "#FFCB57" : "#9FE0C0";
  return (<>
    <svg className="backdrop" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <rect width="1200" height="600" fill="#3A4570" /><rect y="330" width="1200" height="270" fill="#2D365B" /><path d="M0 330H1200" {...st} />
      {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${i * 100} 0V330`} stroke="#333D64" strokeWidth="5" />)}
      {[36, 930].map((x, k) => <g key={x} transform={`translate(${x} 110)`}><rect width="234" height="150" rx="10" fill="#1C2540" {...st} /><rect x="14" y="14" width="206" height="122" rx="4" fill="#24345A" {...thin} />
        {k ? <><path className="trace" d="M22 90L50 70L74 96L102 50L128 82L156 44L182 74L212 34" fill="none" stroke={lamp} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" /><path d="M22 120H212" stroke="#4C5F92" strokeWidth="3" /></> : [0, 1, 2, 3, 4].map((r) => <path key={r} d={`M28 ${34 + r * 20}H${90 + ((r * 47) % 110)}`} stroke={r === 1 ? lamp : "#6F86C0"} strokeWidth="6" strokeLinecap="round" />)}</g>)}
      <g><path d="M600 0V20" {...st} /><path d="M430 20H770L800 46H400Z" fill="#F1E9D6" {...st} /></g>
      {[330, 870].map((x) => <g key={x} className={hot ? "siren" : ""}><path d={`M${x - 18} 62a18 20 0 0 1 36 0z`} fill={lamp} {...st} /><path d={`M${x - 24} 62h48v10h-48z`} fill="#8896C0" {...st} /></g>)}
    </svg>
    <div className="bigscreen"><Wall map={map} seats={seats} me={me} mood={mood} hot={hot} /></div>
    <svg className="tabletop" viewBox="0 0 1200 250" preserveAspectRatio="none" aria-hidden="true"><path d="M30 92C30 30 1170 30 1170 92V250H30Z" fill="#232C4D" {...st} /><ellipse cx="600" cy="92" rx="574" ry="62" fill="#4C5A8C" {...st} /><ellipse cx="600" cy="90" rx="540" ry="50" fill="none" stroke="#6F7EB4" strokeWidth="5" /></svg>
  </>);
}
export type Item = "folder" | "papers" | "letters" | "draft" | "mic" | "news";
const items: Record<Item, ReactNode> = {
  folder: <g><path d="M10 30L44 24L52 32L98 26V82L14 90Z" fill="#C98A3E" {...st} /><path d="M20 36L90 30V74L22 80Z" fill="#FFFBEF" {...thin} /><path d="M10 42L90 38L98 82L14 90Z" fill="#E3A94F" {...st} /><path d="M34 56L76 52L78 68L37 72Z" fill="#C0282D" {...thin} /></g>,
  papers: <g><path d="M12 62L70 52L98 74L38 88Z" fill="#D9C48F" {...st} /><path d="M10 52L68 42L97 64L36 78Z" fill="#F3E8CC" {...st} /><path d="M12 42L70 32L98 54L38 68Z" fill="#FFFBEF" {...st} /><path d="M34 46l30 -5M42 54l30 -6" {...thin} fill="none" /><circle cx="80" cy="36" r="13" fill="#8FC4E8" fillOpacity=".75" {...thin} /><path d="M89 46l12 13" stroke={INK} strokeWidth="7" strokeLinecap="round" /></g>,
  letters: <g className="receiver"><path d="M12 32H100V86H12Z" fill="#FFFBEF" {...st} /><path d="M12 32L56 64L100 32" fill="#F3E4C1" {...st} /><path d="M12 86L42 56M100 86L70 56" {...thin} fill="none" /><circle cx="56" cy="62" r="9" fill="#C0282D" {...thin} /></g>,
  draft: <g><path d="M26 16H82C92 16 92 30 82 30H78V86H24C14 86 14 74 24 74H26Z" fill="#FFF3D1" {...st} /><path d="M36 32H68M36 44H68M36 56H60" {...thin} fill="none" /><path d="M36 72c6 -8 10 4 16 -3s8 2 12 -2" stroke="#365C8D" strokeWidth="4" fill="none" strokeLinecap="round" /><path d="M70 70L96 34L104 40L78 76L68 80Z" fill="#E0563F" {...thin} /></g>,
  mic: <g><path d="M56 62V84M36 90H76" {...st} fill="none" /><rect x="40" y="10" width="32" height="46" rx="16" fill="#9AA6CC" {...st} /><path d="M42 26H70M42 38H70" {...thin} /><path d="M30 40c0 32 52 32 52 0" {...st} fill="none" /></g>,
  news: <g><path d="M14 20H98V74H14Z" fill="#24345A" {...st} /><path d="M24 34H64M24 46H84M24 58H54" stroke="#9FE0C0" strokeWidth="5" strokeLinecap="round" /><path d="M44 74V88M68 74V88M34 90H78" {...st} fill="none" /></g>,
};
export const ItemArt = ({ of }: { of: Item }) => <svg viewBox="0 0 112 100" aria-hidden="true" className="thing-art">{items[of]}</svg>;
