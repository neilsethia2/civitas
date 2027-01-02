/** The objects that stand in for the people in Who Said It?, and the plinth they're unveiled on. */
import type { ReactNode } from "react";
import { INK } from "./people/draw";

const s = { stroke: INK, strokeWidth: 4, strokeLinejoin: "round", strokeLinecap: "round" } as const;
const l = { ...s, strokeWidth: 3, fill: "none" } as const;
const R = "#D94F3D", G = "#FFCB57", B = "#4470C4", W = "#FFFBEF", T = "#A4673E", S = "#DFC79C", N = "#3A4270", E = "#4E9168";
const P = ({ d, f, ...p }: { d: string; f?: string; stroke?: string; strokeWidth?: number }) => <path d={d} fill={f ?? "none"} {...s} {...p} />;
const L = ({ d, c }: { d: string; c?: string }) => <path d={d} {...l} {...(c ? { stroke: c } : {})} />;
const open = (c: string) => <><P d="M50 30C38 20 20 20 8 26V82C20 76 38 76 50 86C62 76 80 76 92 82V26C80 20 62 20 50 30Z" f={c} /><P d="M50 34C39 26 24 25 14 29V74C25 70 39 70 50 78C61 70 75 70 86 74V29C76 25 61 26 50 34Z" f={W} /><L d="M50 34V78M21 40c8 -2 15 -1 22 3M21 51c8 -2 15 -1 22 3M79 40c-8 -2 -15 -1 -22 3M79 51c-8 -2 -15 -1 -22 3" /></>;

const ART: Record<string, ReactNode> = {
  lawbook: open(B),
  chimney: <><P d="M12 92V56L34 44V56L56 44V92Z" f={R} /><P d="M62 92L67 30H83L88 92Z" f={S} /><L d="M66 44H84M65 58H85" /><P d="M75 24c-12 -2 -10 -16 1 -16c2 -8 20 -6 18 4c8 4 2 14 -6 12z" f="#9AA3BD" /><P d="M22 72h10v10H22zM40 72h10v10H40z" f={G} /></>,
  case: <><P d="M36 30V20H64V30" /><P d="M8 30H92V86H8Z" f={R} /><P d="M8 30H92V54C66 64 34 64 8 54Z" f="#B93C2F" /><P d="M43 50H57V66H43Z" f={G} /></>,
  leaflets: <><P d="M14 58L44 48L56 82L26 92Z" f={S} /><P d="M50 50L82 56L75 92L43 84Z" f={W} /><L d="M56 62l18 4M54 70l18 4" /><P d="M34 12L64 18L58 48L28 42Z" f={W} /><L d="M40 22l16 3M38 30l16 3" /><P d="M72 22L92 28L86 46L68 40Z" f={G} /></>,
  typewriter: <><P d="M28 10H72V44H28Z" f={W} /><L d="M36 20H64M36 28H56" /><P d="M16 40H84V52H16Z" f={N} /><P d="M20 52H80L92 88H8Z" f={E} />{[0, 1, 2].map((r) => Array.from({ length: 5 }, (_, i) => <circle key={`${r}${i}`} cx={30 + i * 10 + (r - 1) * (i - 2) * 1.5} cy={62 + r * 9} r="3.200" fill={W} stroke={INK} strokeWidth="2" />))}</>,
  question: <><path d="M32 34C32 14 70 14 70 36C70 52 51 50 51 66" fill="none" stroke={INK} strokeWidth="21" strokeLinecap="round" /><path d="M32 34C32 14 70 14 70 36C70 52 51 50 51 66" fill="none" stroke={G} strokeWidth="13" strokeLinecap="round" /><circle cx="51" cy="86" r="9" fill={G} {...s} /></>,
  scroll: <><P d="M24 18H78V80H24Z" f={W} /><L d="M34 32H68M34 43H68M34 54H60M34 65H64" /><P d="M14 18a8 8 0 0 1 0 -12H72a8 8 0 0 1 8 12z" f={S} /><P d="M30 92a8 8 0 0 1 -8 -12H84a7 7 0 0 1 2 12z" f={S} /><circle cx="70" cy="74" r="9" fill={R} {...s} /></>,
  cockade: <><P d="M40 56L26 94L42 86L50 96L54 60Z" f={B} /><P d="M60 56L74 94L58 86L50 96L46 60Z" f={R} /><circle cx="50" cy="42" r="36" fill={R} {...s} /><circle cx="50" cy="42" r="24" fill={W} {...s} /><circle cx="50" cy="42" r="12" fill={B} {...s} /></>,
  shield: <><P d="M50 8L88 20C90 58 76 80 50 94C24 80 10 58 12 20Z" f={B} /><P d="M50 8L88 20C90 58 76 80 50 94Z" f="#345AA6" /><P d="M50 26L56 44L74 50L56 56L50 74L44 56L26 50L44 44Z" f={W} /></>,
  gavel: <><P d="M44 50L54 42L92 82L82 90Z" f={T} /><P d="M14 44L44 12L64 32L34 62Z" f="#B9774A" /><P d="M8 40L18 50L40 72L30 78L4 52ZM40 8L50 4L74 28L68 36Z" f={T} /><P d="M8 92H54V82H8Z" f={T} /></>,
  flag: <><P d="M20 94V8" strokeWidth={6} /><P d="M22 12C40 4 54 22 90 12V34H22Z" f={R} /><P d="M22 32C40 24 54 42 90 32V52C54 62 40 44 22 52Z" f={G} /><P d="M22 52C40 44 54 62 90 52V70C54 80 40 62 22 70Z" f={E} /></>,
  microphone: <><P d="M50 58V86M30 92H70M36 86H64" strokeWidth={6} /><P d="M28 34V12H72V34C72 66 28 66 28 34Z" f="#C9CFDF" /><P d="M28 30H72V42H28Z" f={G} /><L d="M38 14V28M50 14V28M62 14V28" /></>,
  globe: <><P d="M50 78V90M30 94H70" strokeWidth={6} /><circle cx="50" cy="44" r="34" fill="#7CC4E8" {...s} /><P d="M26 26C36 18 46 24 44 34C42 42 30 42 32 52C26 52 18 40 26 26ZM56 40C66 34 80 40 78 52C74 64 62 66 58 58C54 52 50 46 56 40Z" f={E} /><P d="M16 16C2 36 8 70 34 80" /></>,
  wheel: <><P d="M8 90H92V80H8Z" f={T} /><P d="M36 80V46M74 80V58" strokeWidth={6} /><circle cx="36" cy="46" r="30" fill="none" stroke={INK} strokeWidth="12" /><circle cx="36" cy="46" r="30" fill="none" stroke="#C98A5A" strokeWidth="5" /><L d="M36 16V76M6 46H66M15 25L57 67M57 25L15 67" /><circle cx="36" cy="46" r="6" fill={G} {...s} /><L d="M58 26L74 54M58 68L74 60" /><P d="M68 50H84V62H68Z" f={W} /></>,
  candle: <><P d="M20 92C20 80 80 80 80 92Z" f={G} /><P d="M38 82V42C42 36 58 36 62 42V82Z" f={W} /><P d="M50 40V30" /><L d="M50 24c-8 -6 8 -10 0 -18" c="#8A90A8" /><P d="M80 90c14 -2 14 -18 0 -16" /></>,
  handbag: <><P d="M30 40C30 6 70 6 70 40" strokeWidth={6} /><P d="M12 38H88L94 90H6Z" f={N} /><P d="M12 38H88L84 62C60 68 40 68 16 62Z" f="#4B5590" /><P d="M42 56H58V70H42Z" f={G} /></>,
  hat: <><P d="M26 56V26C26 10 74 10 74 26V56Z" f={N} /><P d="M26 44H74V56H26Z" f="#7B3A52" /><P d="M6 56C30 50 70 50 94 56C86 68 14 68 6 56Z" f="#4B5590" /><P d="M22 80H70V90H22Z" f={T} /><P d="M70 80H80V90H70Z" f={G} /><L d="M86 82c6 -4 -2 -8 5 -12" c="#8A90A8" /></>,
  books: <><P d="M12 76H86V92H12Z" f={R} /><P d="M20 60H92V76H20Z" f={B} /><P d="M10 44H78V60H10Z" f={E} /><L d="M24 76V92M34 60V76M22 44V60" c={G} /><P d="M34 40L74 12L82 22L42 46L30 48Z" f={G} /></>,
  rocker: <><P d="M28 62L20 8H62L60 62" f={T} /><P d="M28 62L20 8H62L60 62Z" f="#B9774A" /><L d="M32 18V54M42 18V54M52 18V54" /><P d="M22 62H80V70H22Z" f={T} /><P d="M30 70L24 88M72 70L78 88M60 44H84V62" /><P d="M8 82C30 98 74 98 94 82" strokeWidth={6} /></>,
  wall: <><P d="M6 92V24H94V92H66C70 76 62 72 60 58C50 50 38 56 38 68C30 74 34 84 32 92Z" f="#C9CFDF" /><P d="M4 12H96V24H4Z" f="#9AA3BD" /><L d="M22 38H40M60 40H80M12 60H26M76 62H88" /><P d="M12 92l6 -10l10 10zM72 92l8 -12l10 12z" f="#9AA3BD" /><path d="M14 46c8 -10 12 6 20 -4" fill="none" stroke={R} strokeWidth="5" strokeLinecap="round" /></>,
  chains: <>{[[24, 30], [50, 50], [76, 70]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(38)`}><rect x="-20" y="-10" width="40" height="20" rx="10" fill="none" stroke={INK} strokeWidth="13" /><rect x="-20" y="-10" width="40" height="20" rx="10" fill="none" stroke={i === 1 ? "#9AA3BD" : "#C9CFDF"} strokeWidth="6" /></g>)}</>,
  whale: <><P d="M4 82C20 74 30 92 50 82C70 74 80 92 96 82V96H4Z" f="#7CC4E8" /><P d="M14 78C10 44 34 24 58 34C76 40 78 58 74 66C86 66 88 52 84 44C96 52 98 74 84 80" f={E} /><P d="M12 78C10 44 34 24 58 34C74 42 76 62 62 80Z" f={E} /><circle cx="48" cy="48" r="6" fill={W} {...s} /><circle cx="49" cy="48" r="2" fill={INK} /><L d="M58 62c-6 6 -14 6 -18 2" /><P d="M28 38l-6 -14l16 8zM48 30l4 -14l10 16z" f={G} /></>,
  crown: <><P d="M10 34L28 54L50 14L72 54L90 34L82 82H18Z" f={G} /><P d="M18 82H82V94H18Z" f="#E8A83A" /><circle cx="10" cy="30" r="5" fill={R} {...s} /><circle cx="50" cy="11" r="6" fill={R} {...s} /><circle cx="90" cy="30" r="5" fill={R} {...s} /><P d="M50 58L58 68L50 78L42 68Z" f={B} /></>,
  letter: <><P d="M8 24H92V84H8Z" f={W} /><P d="M8 24L50 58L92 24" /><L d="M8 84L38 50M92 84L62 50" /><circle cx="50" cy="56" r="10" fill={R} {...s} /></>,
  crate: <><P d="M10 28H90V92H10Z" f="#C98A5A" /><P d="M10 28H90V40H10ZM10 80H90V92H10Z" f={T} /><P d="M14 42L24 40L86 78L76 80Z" f={T} /><P d="M50 28V8M50 8L36 18M50 8L64 18" /></>,
  key: <><P d="M44 44L84 84L92 76L86 70L92 64L84 56L78 62L54 36Z" f={G} /><circle cx="34" cy="32" r="24" fill={G} {...s} /><circle cx="34" cy="32" r="10" fill={W} {...s} /></>,
  vane: <><P d="M50 94V34" strokeWidth={6} /><P d="M26 64H74M50 64" /><path d="M14 70V58L24 70V58M78 62l-5 4h10l-5 5" {...l} /><P d="M10 36H78L72 26L94 40L72 54L78 44H10L18 40Z" f={R} /><P d="M34 34C34 18 46 12 56 16L64 8L66 20C66 30 60 34 56 36Z" f={G} /></>,
  quill: <><P d="M16 92L40 54" strokeWidth={5} /><P d="M34 62C28 34 54 8 92 6C88 42 64 68 34 62Z" f={W} /><L d="M38 58C54 40 68 26 82 16M52 42l18 4M62 32l16 2" /><P d="M52 78H88V94H52Z" f={B} /><P d="M58 70H82V78H58Z" f={N} /></>,
  ballot: <><P d="M34 6H66V44H34Z" f={W} /><L d="M42 22l6 7l12 -14" c={R} /><P d="M8 40H92V92H8Z" f={B} /><P d="M8 40H92V54H8Z" f="#345AA6" /><P d="M30 47H70" strokeWidth={6} /><P d="M44 64H56V80H44Z" f={G} /></>,
  rose: <><P d="M50 50C54 70 46 80 50 96" stroke="#2C6B47" strokeWidth={6} /><P d="M52 76C64 60 78 64 82 72C72 82 60 84 52 76ZM48 84C38 70 24 74 20 82C28 92 40 92 48 84Z" f={E} /><P d="M24 30C20 52 36 62 50 62C64 62 80 52 76 30C70 34 66 30 62 24C56 32 44 32 38 24C34 30 30 34 24 30Z" f={R} /><P d="M34 28C32 10 66 8 66 28C62 42 38 42 34 28Z" f="#EE7560" /><L d="M42 26c4 -8 16 -6 14 2c-2 6 -10 4 -8 0" /></>,
  paper: <><P d="M10 20H80V90H18C12 90 10 86 10 82Z" f={W} /><P d="M80 36H92V82C92 92 80 92 80 82Z" f={S} /><path d="M18 32H72" stroke={INK} strokeWidth="8" /><P d="M20 46H44V66H20Z" f={G} /><L d="M52 48H70M52 57H70M52 66H70M20 76H70" /></>,
  scales: <><P d="M50 12V86M28 92H72M34 86H66" strokeWidth={6} /><P d="M14 26H86" strokeWidth={6} /><L d="M20 28L8 58M20 28L34 58M80 28L66 58M80 28L94 58" /><P d="M4 58H38C36 74 6 74 4 58ZM62 58H96C94 74 64 74 62 58Z" f={G} /><circle cx="50" cy="14" r="7" fill={R} {...s} /></>,
};

export const Thing = ({ thing }: { thing: string }) => <svg className="thing" viewBox="0 0 100 100" aria-hidden="true">{ART[thing] ?? ART.scroll}</svg>;

/** A plinth, with the thing on it or a cloth over it. */
export function Plinth({ thing, name }: { thing?: string; name?: string }) {
  return (
    <figure className={`plinth${thing ? " shown" : ""}`}>
      <svg viewBox="0 0 160 214" aria-hidden="true">
        <path d="M34 128H126V200H34Z" fill="#F8EBD0" {...s} /><path d="M104 128H126V200H104Z" fill="#DFC79C" /><path d="M24 116H136V130H24ZM22 198H138V211H22Z" fill="#F8EBD0" {...s} /><path d="M50 142V186M66 142V186M82 142V186" {...l} opacity=".35" />
        {thing ? <g className="onit" transform="translate(30 16)">{ART[thing] ?? ART.scroll}</g>
          : <g className="cloth"><path d="M80 24C104 24 110 46 114 74C118 96 130 104 126 118C118 126 112 114 102 122C92 128 86 116 76 122C66 128 58 116 48 122C40 126 34 124 34 116C44 104 42 92 46 72C50 46 56 24 80 24Z" fill="#8F2D45" {...s} /><path d="M66 46C60 66 62 90 54 106M92 44C98 66 96 92 104 108M80 60V98" {...l} stroke="#5F1B30" /></g>}
      </svg>
      {name && <figcaption>{name}</figcaption>}
    </figure>
  );
}
