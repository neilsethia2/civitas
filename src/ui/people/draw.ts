/**
 * The cast. Every character is drawn here from a short description: big head, small body, one ink line, flat colour and one
 * shadow. They all face right; the component turns them round. Nobody here is drawn from a real person.
 */
export type Mood = "glad" | "calm" | "wary" | "cross" | "furious";
export type HairKind = "part" | "slick" | "sides" | "curly" | "crop" | "swept" | "bun" | "bob" | "plait" | "long" | "pony" | "wave" | "none";
export type HatKind = "pagri" | "dastar" | "topi" | "beret" | "scarf" | "peak" | "flat" | "hijab" | "wool";
export type Wear = "suit" | "bandhgala" | "kurta" | "sari" | "safari" | "army" | "salwar" | "coat" | "cardigan" | "jacket" | "mundu" | "dress" | "parka" | "doctor";
export type Hold = "none" | "file" | "crossed" | "cane" | "cup" | "phone" | "wheat" | "case" | "scroll" | "pipe" | "torch";
export interface Look {
  skin: 1 | 2 | 3 | 4 | 5 | 6;
  hair: HairKind; tone: string;
  hat?: HatKind; hatTone?: string;
  brow?: "thin" | "thick" | "bushy";
  glasses?: "round" | "square" | "half";
  face?: "tache" | "handlebar" | "pencil" | "beard" | "short" | "long" | "goatee" | "stubble";
  faceTone?: string;
  lashes?: boolean; bindi?: boolean; old?: boolean; earrings?: boolean; lips?: string;
  wear: Wear; main: string; second?: string; third?: string; tie?: string;
  hold?: Hold; stout?: boolean;
}
export const INK = "#1C1F3A";
const SKIN = { 1: ["#FBDCC4", "#EFBB9C", "#F29C8E"], 2: ["#F3C6A0", "#DFA47A", "#E98B72"], 3: ["#DDA272", "#C48252", "#D4705A"], 4: ["#BE8153", "#A0643A", "#BF5B47"], 5: ["#94603C", "#774829", "#9C4638"], 6: ["#6E4630", "#55331F", "#7E3830"] } as const;

/** Lighter or darker, for the one shadow and the one shine. */
export function tint(hex: string, by: number): string {
  const n = parseInt(hex.slice(1), 16);
  const f = (c: number) => Math.round(by < 0 ? c * (1 + by) : c + (255 - c) * by).toString(16).padStart(2, "0");
  return `#${f(n >> 16)}${f((n >> 8) & 255)}${f(n & 255)}`;
}
const W = 4;
const shape = (d: string, fill: string, w = W, more = "") => `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${more}/>`;
const flat = (d: string, fill: string, more = "") => `<path d="${d}" fill="${fill}" ${more}/>`;
const line = (d: string, w = 2.6, c = INK, more = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${more}/>`;
const dot = (x: number, y: number, r: number, c: string) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
/** A filled shape with its shadow kept inside it. */
const shaded = (id: string, d: string, fill: string, shade: string, dark = tint(fill, -0.2)) => `<clipPath id="${id}"><path d="${d}"/></clipPath>${flat(d, fill)}<g clip-path="url(#${id})">${flat(shade, dark)}</g>${line(d, W)}`;

const HEAD = "M39 86C38 48 64 29 101 29C139 29 163 49 163 85C163 120 138 141 104 141C66 141 40 121 39 86Z";

/* ---- the face ---- */
const LID: Record<Mood, [number, number, number]> = { glad: [0, 0, 0], calm: [3.6, 3.6, 0], wary: [5.5, 5.5, 2.4], cross: [3.4, 8.4, 0], furious: [2.6, 11, 0] };
function eye(x: number, y: number, rx: number, near: boolean, mood: Mood, skin: string, l: Look): string {
  const ry = 12.5, [out, inn, side] = LID[mood];
  const a = near ? out : inn, b = near ? inn : out, top = y - ry - 2;
  const lid = mood === "glad" ? "" : `${flat(`M${x - rx - 3} ${top - 3}H${x + rx + 3}V${top + 2 + b}L${x - rx - 3} ${top + 2 + a}Z`, skin)}${line(`M${x - rx - 1.5} ${top + 2.6 + a}L${x + rx + 1.5} ${top + 2.6 + b}`, 3.4)}`;
  const lash = l.lashes ? (near ? line(`M${x - rx} ${top + 5 + a}l-6 -3M${x - rx + 1} ${top + 9 + a}l-6 0`, 2.4) : line(`M${x + rx} ${top + 5 + b}l5.500 -3`, 2.4)) : "";
  return `<g class="blink" style="transform-origin:${x}px ${y}px"><ellipse cx="${x + side}" cy="${y}" rx="${rx}" ry="${ry}" fill="${INK}"/>${flat(`M${x + side - rx * 0.62} ${y + 5}a${rx * 0.62} 5 0 0 0 ${rx * 1.24} 0z`, "#4A5187")}<circle cx="${x + side + 2.6}" cy="${y - 3.4}" r="3.300" fill="#fff"/><circle cx="${x + side - 3}" cy="${y + 4}" r="1.500" fill="#fff"/>${lid}${lash}</g>`;
}
function brows(l: Look, mood: Mood): string {
  const c = l.hair === "none" && !l.hat ? tint(l.tone, 0) : l.tone;
  const w = l.brow === "bushy" ? 7 : l.brow === "thick" ? 5.6 : 3.8;
  const [a, b, c2, d] = { glad: [74, 72, 72, 74], calm: [76, 77, 77, 76], wary: [77, 79, 70, 72], cross: [72, 81, 81, 73], furious: [69, 84, 84, 70] }[mood] as [number, number, number, number];
  const dark = tint(c, -0.15);
  const one = (x1: number, y1: number, x2: number, y2: number) => line(`M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 - 4} ${x2} ${y2}`, w + 2.4, INK) + line(`M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 - 4} ${x2} ${y2}`, w - 1.4, l.brow === "thin" ? INK : dark);
  return one(78, a, 99, b) + one(124, c2, 142, d);
}
function mouth(mood: Mood, l: Look): string {
  const c = l.lips ?? INK;
  const m = { glad: "M103 120Q112 128 121 120", calm: "M105 122.500Q112 123.500 119 122.500", wary: "M105 124Q112 120.500 120 121.500", cross: "M103 125.500Q112 117.500 121 125.500", furious: "" }[mood];
  if (mood !== "furious") return l.lips ? line(m, 5.4, INK) + line(m, 2.4, c) : line(m, 3.4);
  return `${shape("M100 117Q112 111 124 117Q126 127 119 129Q112 126 105 129Q98 127 100 117Z", "#7C2230", 3)}${flat("M102.500 117.500Q112 113.500 121.500 117.500L121 120.500Q112 117.500 103 120.500Z", "#fff")}`;
}
function facial(l: Look, mood: Mood): [string, string] {
  const c = l.faceTone ?? l.tone, hi = tint(c, 0.22);
  const t = (d: string) => shape(d, c, 3.2);
  const lift = mood === "furious" ? -5 : mood === "cross" ? 0 : -1;
  const g = (s: string) => `<g transform="translate(0 ${lift})">${s}</g>`;
  switch (l.face) {
    case "tache": return ["", g(t("M93 118Q97 109 112 112.500Q127 109 131 118Q124 121 112 117.500Q100 121 93 118Z") + line("M100 114.500q5 -2 9 0", 1.6, hi))];
    case "handlebar": return ["", g(t("M84 108Q83 118 94 119Q104 120 112 116Q120 120 130 119Q141 118 140 108Q134 113 126 110.500Q118 107.500 112 112Q106 107.500 98 110.500Q90 113 84 108Z") + line("M94 115q6 1 12 -2", 1.6, hi))];
    case "pencil": return ["", g(line("M99 115Q106 111.500 111 114M113 114Q118 111.500 125 115", 3, c === "#1C1F3A" ? c : tint(c, -0.1)))];
    case "goatee": return [shape("M100 130Q112 126 124 130Q124 146 112 148Q100 146 100 130Z", c, 3.2), g(t("M96 118Q102 110.500 112 113Q122 110.500 128 118Q120 119.500 112 117Q104 119.500 96 118Z"))];
    case "short": return [shape("M43 98Q48 104 54 104Q62 112 84 111Q98 103 112 106Q128 103 138 110Q150 112 155 103Q160 102 161 97Q158 142 108 146Q50 144 43 98Z", c) + flat("M97 120Q112 113 127 120Q124 130 112 130Q100 130 97 120Z", SKIN[l.skin][1]) + line("M62 124Q74 137 92 140", 2.2, hi), ""];
    case "beard": return [shape("M42 96Q48 105 56 103Q64 110 82 109Q98 102 112 106Q128 102 139 109Q150 110 155 102Q160 101 162 95Q163 132 142 150Q126 166 106 164Q78 162 60 146Q42 130 42 96Z", c) + flat("M97 120Q112 113 127 120Q124 130 112 130Q100 130 97 120Z", SKIN[l.skin][1]) + line("M62 128Q72 146 90 152M138 130Q134 142 124 149M104 142Q108 150 112 153", 2.4, hi), ""];
    case "long": return [shape("M42 96Q48 105 56 103Q64 110 82 109Q98 102 112 106Q128 102 139 109Q150 110 155 102Q160 101 162 95Q166 136 144 158Q132 184 112 194Q92 184 72 160Q42 134 42 96Z", c) + flat("M97 120Q112 113 127 120Q124 130 112 130Q100 130 97 120Z", SKIN[l.skin][1]) + line("M62 126Q72 150 92 162M140 128Q138 148 126 162M104 142Q106 166 112 178", 2.4, tint(c, -0.16)), ""];
    case "stubble": return [flat("M44 104Q60 116 84 113Q98 105 112 108Q128 105 139 113Q152 112 160 102Q156 138 108 139Q52 138 44 104Z", tint(c, 0.1), 'opacity=".22"'), ""];
    default: return ["", ""];
  }
}
function glasses(l: Look): string {
  if (!l.glasses) return "";
  const arm = line("M76 95L46 90", 3);
  const shine = line("M84 90l6 -6M126 90l5 -5", 2.2, "#fff", 'opacity=".75"');
  if (l.glasses === "half") return `${shape("M74 100H104Q104 114 89 114Q74 114 74 100Z", "rgba(255,255,255,.3)", 3)}${shape("M119 100H146Q146 114 132 114Q119 114 119 100Z", "rgba(255,255,255,.3)", 3)}${line("M104 102Q111 98 119 102", 3)}${line("M74 101L46 92", 3)}`;
  const box = l.glasses === "square";
  const near = box ? '<rect x="72" y="81" width="33" height="29" rx="7"' : '<circle cx="88.500" cy="96" r="16.500"', far = box ? '<rect x="118" y="81" width="29" height="29" rx="7"' : '<ellipse cx="132.500" cy="96" rx="14.500" ry="16.500"';
  return `${[near, far].map((g) => `${g} fill="#fff" fill-opacity=".22" stroke="${INK}" stroke-width="3.400"/>`).join("")}${line("M105 95Q111 91 118 95", 3.2)}${arm}${shine}`;
}

/* ---- hair and hats ---- */
function hairBack(l: Look): string {
  const c = l.tone, d = tint(c, -0.22);
  switch (l.hair) {
    case "long": return shape("M36 84C28 128 30 158 40 172C60 182 88 176 104 170C124 178 150 178 164 166C174 150 172 112 164 80Z", d);
    case "bob": return shape("M34 84C28 118 32 140 44 148C62 152 140 154 160 146C172 134 170 108 164 80Z", d);
    case "wave": return shape("M34 84C22 112 28 134 38 146C34 156 44 162 56 158C80 156 130 160 152 154C166 156 172 146 166 136C176 122 172 100 164 80Z", d);
    case "bun": return shape("M26 66C16 50 26 32 44 34C60 36 64 54 56 68C48 80 32 78 26 66Z", c) + line("M32 52Q40 42 52 50M34 62Q42 52 54 60", 2.2, tint(c, 0.25));
    case "pony": return shape("M46 54C20 46 8 74 18 104C22 120 14 130 20 138C40 138 54 112 52 82Z", c) + line("M28 70Q22 92 30 116", 2.4, tint(c, 0.25));
    case "plait": return shape("M44 118C32 128 34 142 44 148C34 156 36 170 46 176C40 186 46 198 54 202C64 196 68 184 62 174C70 166 70 154 60 146C68 138 66 124 58 116Z", c) + line("M42 148Q52 144 60 146M46 176Q54 172 62 174", 2.4) + shape("M47 190Q55 186 62 190L60 198Q54 201 49 197Z", l.second ?? "#C0392B", 2.6);
    default: return "";
  }
}
function hairFront(l: Look): string {
  const c = l.tone, hi = tint(c, 0.3);
  const shine = (d: string, w = 4) => line(d, w, hi, 'opacity=".8"');
  switch (l.hair) {
    case "part": return shape("M36 96C26 50 56 16 104 17C148 17 172 46 166 88C161 84 159 76 156 66C136 72 104 68 82 50C78 64 64 74 55 78C53 86 52 92 52 99C46 102 38 101 36 96Z", c) + shine("M70 35Q92 24 118 28") + line("M82 50Q78 42 80 34", 2.4);
    case "slick": return shape("M37 92C30 46 60 18 106 18C146 18 168 44 165 82C160 76 156 64 150 56C124 46 84 48 62 64C56 72 53 84 52 96C47 99 39 98 37 92Z", c) + shine("M62 42Q84 28 112 29") + line("M70 50Q96 36 134 42M60 60Q66 52 76 47", 2, tint(c, 0.16));
    case "swept": return shape("M36 94C24 54 44 22 84 20C98 8 140 12 154 30C172 42 172 68 165 86C160 82 160 72 156 64C140 50 116 58 96 48C86 62 68 70 56 74C53 84 52 90 52 98C46 101 38 100 36 94Z", c) + shine("M66 38Q84 26 106 28") + line("M96 48Q112 40 132 42M84 21Q78 30 80 36", 2.2, tint(c, -0.25));
    case "crop": return shape("M37 92C30 44 62 20 104 20C146 20 170 46 165 86C160 80 158 70 154 62C130 54 84 54 58 66C54 76 53 86 52 96C47 99 39 98 37 92Z", c) + shine("M72 34Q94 27 120 31", 3.4);
    case "curly": return shape("M38 96C26 94 24 78 34 72C26 58 38 44 50 46C50 30 70 20 82 28C92 14 116 14 124 26C140 18 158 30 156 46C170 50 174 68 164 76C168 84 166 90 162 90C158 82 158 76 152 72C142 76 134 70 130 66C120 74 108 70 104 64C96 72 82 72 78 64C72 74 60 76 56 74C52 82 54 92 51 99C47 101 41 100 38 96Z", c) + line("M58 48q8 -8 16 0M88 38q9 -8 17 1M122 44q9 -6 15 3", 2.6, hi);
    case "sides": return shape("M36 98C28 82 32 62 42 54C50 52 54 60 53 72C52 84 54 92 51 99C46 103 39 102 36 98Z", c) + shape("M163 92C169 78 166 64 160 58C154 60 155 70 157 78C158 84 159 90 163 92Z", c) + line("M66 44Q82 34 100 34", 3.4, "#fff", 'opacity=".5"');
    case "bun": case "pony": return shape("M37 94C28 46 60 17 104 18C148 18 170 46 165 86C160 82 158 74 152 66C134 62 116 54 104 42C92 58 70 70 56 76C53 84 53 90 52 97C47 100 39 99 37 94Z", c) + shine("M62 42Q78 28 98 27") + line("M104 42Q102 30 108 20", 2.4);
    case "plait": return shape("M36 100C26 48 58 17 104 18C150 18 172 46 165 92C160 88 160 76 152 66C134 60 116 52 106 38C94 58 72 70 56 76C55 92 58 108 62 122C50 128 40 118 36 100Z", c) + shine("M60 44Q76 29 96 27") + line("M106 38Q104 28 109 19", 2.4);
    case "long": return shape("M35 104C24 48 58 17 104 18C152 18 174 46 166 100C160 98 160 78 152 66C134 62 116 54 104 40C94 58 72 68 56 76C54 92 56 108 58 118C48 124 38 118 35 104Z", c) + shine("M60 44Q76 29 96 27") + line("M104 40Q102 29 108 19", 2.4);
    case "bob": case "wave": return shape("M34 108C22 50 54 16 104 17C154 17 176 48 167 102C160 100 160 80 154 68C130 70 100 64 84 48C78 64 64 72 56 76C53 92 54 106 56 116C48 120 38 118 34 108Z", c) + shine("M64 40Q84 26 110 27") + line("M84 48Q80 38 84 28", 2.4);
    default: return line("M62 46Q80 34 102 34", 4, "#fff", 'opacity=".5"');
  }
}
function hat(l: Look): string {
  const c = l.hatTone ?? "#C0392B", d = tint(c, -0.2), hi = tint(c, 0.3);
  switch (l.hat) {
    case "pagri": return shape("M150 44C176 44 184 62 176 84C172 76 164 70 154 68Z", d) + shape("M30 74C14 34 52 2 104 4C154 4 188 32 172 70C160 76 150 62 104 58C66 58 48 78 30 74Z", c) + line("M34 66Q70 24 150 20M42 72Q82 38 168 42M62 62Q104 44 170 58M52 30Q74 10 110 8", 2.6) + line("M50 46Q72 26 104 18", 4, hi, 'opacity=".8"') + dot(118, 44, 6, "#F1C84B") + `<circle cx="118" cy="44" r="6" fill="none" stroke="${INK}" stroke-width="2.600"/>`;
    case "dastar": return shape("M34 78C18 38 52 4 106 4C158 4 184 38 168 76C156 74 128 62 110 44C92 62 58 78 34 78Z", c) + line("M40 74Q84 52 106 20M46 60Q78 42 96 14M166 72Q128 50 108 20M164 54Q138 38 124 12", 2.6) + line("M54 42Q66 26 84 18", 4, hi, 'opacity=".8"') + shape("M98 50L110 36L122 50Q110 58 98 50Z", d, 2.8);
    case "topi": return shape("M40 62C46 32 70 18 110 14C148 14 166 34 166 62C130 50 78 50 40 62Z", c) + line("M50 50Q100 28 160 46", 2.6) + line("M66 38Q86 28 108 25", 3.4, hi, 'opacity=".9"');
    case "beret": return shape("M38 62C16 52 22 18 78 14C136 8 176 28 170 60C140 46 76 48 38 62Z", c) + shape("M38 62C76 46 140 44 170 60L168 69C138 56 78 58 42 72Z", d, 3) + dot(128, 40, 7, "#E3BE58") + `<circle cx="128" cy="40" r="7" fill="none" stroke="${INK}" stroke-width="2.600"/>` + line("M46 34Q62 24 84 22", 4, hi, 'opacity=".7"');
    case "peak": return shape("M36 54C22 20 66 6 106 6C150 6 186 22 168 56C130 44 76 42 36 54Z", c) + shape("M38 54C76 42 130 42 168 56L166 70C130 58 78 58 42 70Z", d, 3) + shape("M84 64C116 56 158 62 178 78C150 84 112 82 86 76Z", "#20233F", 3) + dot(120, 33, 8, "#E3BE58") + `<circle cx="120" cy="33" r="8" fill="none" stroke="${INK}" stroke-width="2.600"/>`;
    case "flat": return shape("M34 66C26 34 60 12 106 14C152 16 176 40 170 66C130 54 76 54 34 66Z", c) + shape("M96 60C126 54 164 62 180 76C154 82 118 78 98 70Z", d, 3) + line("M50 44Q72 26 104 24", 3.6, hi, 'opacity=".7"');
    case "wool": return shape("M36 70C30 28 64 8 104 8C146 8 174 30 166 70C130 58 74 58 36 70Z", c) + shape("M33 72C72 54 132 54 169 72L167 86C130 70 74 70 37 86Z", tint(c, 0.15), 3.4) + line("M62 60v14M84 56v14M106 55v14M128 57v14M150 62v14", 2.4) + `<circle cx="102" cy="7" r="10" fill="${hi}" stroke="${INK}" stroke-width="${W}"/>`;
    case "scarf": return shape("M30 140C18 92 26 18 104 12C164 14 178 54 170 92C162 84 160 70 150 62C128 50 92 48 66 62C54 84 60 118 72 146C58 154 38 152 30 140Z", c) + line("M42 128Q30 80 62 40M170 88Q164 50 130 36", 2.4, d) + line("M58 44Q76 26 104 23", 4, hi, 'opacity=".8"');
    case "hijab": return shape("M34 150C14 100 24 16 104 12C176 14 184 72 172 122C168 142 150 158 128 160C148 146 166 116 156 78C146 50 78 48 58 74C46 106 62 138 92 152C76 162 46 164 34 150Z", c) + line("M46 138Q32 92 58 50M160 126Q168 96 158 70", 2.4, d) + line("M58 40Q78 25 106 23", 4, hi, 'opacity=".8"');
    default: return "";
  }
}

/* ---- the body ---- */
const TORSO = "M70 146C60 151 55 166 54 186L56 218C72 225 128 225 144 218L146 186C145 166 140 151 130 146C116 139 84 139 70 146Z";
const shadeT = "M118 138H150V230H100C124 214 128 176 118 138Z";
const shoes = (c: string) => shape("M62 259C58 262 57 271 61 273H98C100 265 94 260 86 259Z", c) + shape("M106 259C103 263 102 271 105 273H140C142 265 136 260 128 259Z", c);
const sandals = (skin: string) => shape("M64 258C60 262 60 268 63 270H95C96 264 92 260 86 258Z", skin, 3.4) + shape("M106 258C103 262 103 268 105 270H136C137 264 133 260 127 258Z", skin, 3.4) + line("M60 272H98M103 272H139", 4, "#6B3F22") + line("M74 259l8 10M116 259l8 10", 3.4, "#6B3F22");
const trousers = (u: string, c: string) => shaded(`${u}l`, "M62 208L64 261H97L100 232L104 261H137L139 208Z", c, "M122 200H142V264H118Z M84 230H100V264H92Z");
function arm(c: string, skin: string, side: "near" | "far", cuff?: string): string {
  if (side === "near") return `<circle cx="53" cy="207" r="8.500" fill="${skin}" stroke="${INK}" stroke-width="3.600"/>${shape("M74 150C56 154 45 176 44 199C50 206 59 206 64 201C66 190 70 180 77 172", c)}${cuff ? line("M45 197Q54 203 63 199", 3, cuff) : ""}`;
  return `<circle cx="147" cy="207" r="8" fill="${skin}" stroke="${INK}" stroke-width="3.600"/>${shape("M127 150C144 154 154 176 156 199C150 206 142 206 137 201C135 190 131 180 125 172", c)}${cuff ? line("M138 200Q146 204 155 198", 3, cuff) : ""}`;
}
/** An arm bent across the chest, holding whatever it's holding. */
const bent = (c: string, skin: string) => `${shape("M74 150C55 155 45 174 47 190C49 202 62 205 76 202L102 197L98 180L74 184C72 180 74 174 78 170", c)}<path d="M100 179C110 176 118 181 117 189C116 197 108 200 101 198Z" fill="${skin}" stroke="${INK}" stroke-width="3.600" stroke-linejoin="round"/>${line("M109 184l6 1M109 190l6 0", 2)}`;
function prop(h: Hold | undefined, c: string, skin: string): string {
  switch (h) {
    case "file": return `<g transform="rotate(-7 104 180)">${shape("M84 158H126V202H84Z", "#D9B65C")}${flat("M87.500 162H122.500V170H87.500Z", "#F7F0DC")}${line("M90 178H118M90 185H112", 2.4, "#8C6A22")}</g>${bent(c, skin)}`;
    case "scroll": return `<g transform="rotate(-24 104 184)">${shape("M78 176H134V192H78Z", "#F3E8CC")}${shape("M96 174H104V194H96Z", "#B5322E", 3)}</g>${bent(c, skin)}`;
    case "cup": return `${shape("M104 168H126V184Q126 190 115 190Q104 190 104 184Z", "#F6F1E4", 3.4)}${line("M126 172q8 1 0 11", 3)}${line("M110 162q-4 -5 0 -9M119 162q-4 -5 0 -9", 2.2, "#9AA0B8")}${bent(c, skin)}`;
    case "phone": return `${shape("M106 158L122 161L118 190L103 187Z", "#2A2F52", 3.2)}${flat("M108.500 162L118.500 164L116 180L106.500 178.500Z", "#8FC4E8")}${bent(c, skin)}`;
    case "wheat": return `${line("M104 206L116 150M108 206L126 156M102 206L106 152", 3, "#8F6A1E")}${[[116, 150, 8], [126, 156, 18], [106, 151, -4]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})">${shape("M0 6C-7 2 -7 -12 0 -18C7 -12 7 2 0 6Z", "#E8BE4A", 2.8)}${line("M0 -14V2M-4 -6L0 -2L4 -6", 1.8, "#9C6F16")}</g>`).join("")}${bent(c, skin)}`;
    case "pipe": return `${shape("M110 178L128 170L132 176L114 186Z", "#7A4526", 3)}${shape("M126 160H138V176H128Z", "#5E3319", 3)}${bent(c, skin)}`;
    case "torch": return `${shape("M98 178H124V190H98Z", "#3A4066", 3)}${shape("M122 174L134 170V198L122 194Z", "#E2B23C", 3)}${bent(c, skin)}`;
    case "crossed": return `${shape("M127 152C146 158 156 174 152 188C148 198 132 202 116 200L90 196L94 180L124 183C126 178 124 174 122 170", c)}${shape("M74 150C55 155 45 174 48 188C50 200 64 204 78 200L112 190L108 174L76 182C74 178 76 174 78 170", c)}<path d="M109 172C119 168 126 174 124 181C122 188 116 190 111 190Z" fill="${skin}" stroke="${INK}" stroke-width="3.600" stroke-linejoin="round"/>`;
    default: return "";
  }
}
function body(u: string, l: Look): string {
  const [skin] = SKIN[l.skin], c = l.main, b = l.second ?? tint(c, -0.3), t3 = l.third ?? "#F4EEDF";
  const two = (legs: string, torso: string, sleeve = c, cuff?: string) => {
    const busy = l.hold && !["none", "cane", "case"].includes(l.hold);
    const far = l.hold === "crossed" ? "" : arm(sleeve, skin, "far", cuff);
    const cane = l.hold === "cane" ? shape("M141 200Q141 190 150 190Q160 190 160 200L156 272H151L153 202Q150 198 147 203Z", "#7A4526", 3) : "";
    const kase = l.hold === "case" ? `${line("M44 214Q44 207 53 207Q62 207 62 214", 3.600)}${shape("M30 214H76V244H30Z", "#7A4526")}${line("M30 227H76", 2.4)}${shape("M49 223H57V231H49Z", "#E3BE58", 2.4)}` : "";
    return `${legs}${far}${cane}${torso}${busy ? prop(l.hold, sleeve, skin) : kase + arm(sleeve, skin, "near", cuff)}`;
  };
  const torso = (fill: string, d = TORSO) => shaded(`${u}t`, d, fill, shadeT);
  const collar = `${shape("M84 142L100 162L118 142Q100 136 84 142Z", t3, 3)}`;
  switch (l.wear) {
    case "suit": case "dress": {
      const legs = l.wear === "dress" ? `${shape("M76 236L75 260H92L93 238ZM108 238L109 260H126L126 236Z", tint(skin, -0.06), 3.4)}${shaded(`${u}l`, "M58 212L55 244C74 252 126 252 145 244L142 212Z", c, "M118 200H150V256H112Z")}${shoes("#2A2440")}` : trousers(u, b) + shoes("#2B2233");
      return two(legs, torso(c) + collar + (l.tie ? shape("M95 152H106L109 158L106 190L100 198L94 190L92 158Z", l.tie, 3) : "") + shape("M84 142C74 148 72 156 74 164L84 166L80 172L98 204L100 162Z", tint(c, 0.1), 3) + shape("M118 142C128 148 130 156 128 164L119 166L123 172L102 204L100 162Z", tint(c, 0.04), 3) + line("M100 204V221", 2.6) + dot(104, 211, 2.2, INK), c, l.wear === "suit" ? "#F4EEDF" : undefined);
    }
    case "bandhgala": return two(trousers(u, b) + shoes("#2B2233"), torso(c) + shape("M84 138Q101 146 118 138L116 150Q101 156 86 150Z", tint(c, 0.12), 3) + line("M101 154V222", 2.6) + [164, 180, 196, 211].map((y) => dot(106, y, 2.4, "#E3BE58")).join("") + shape("M116 168H132V177H116Z", tint(c, 0.1), 2.4) + flat("M119 168L124 160L130 168Z", t3));
    case "kurta": case "mundu": {
      const long = "M70 146C60 151 54 168 53 188L51 221C74 230 128 230 149 221L147 188C146 168 140 151 130 146C116 139 84 139 70 146Z";
      const gold = l.third ?? "#D8A93E";
      const legs = l.wear === "mundu"
        ? `${shaded(`${u}l`, "M58 216L60 258C78 264 122 264 140 258L142 216Z", "#FBF6E8", "M124 210H146V266H116Z", "#DDD4BC")}${line("M61 252Q100 261 139 252", 4, gold)}${line("M104 222L112 259", 2.6)}${sandals(skin)}`
        : `${shape("M72 250L73 263H90L91 250ZM109 250L110 263H127L128 250Z", skin, 3.400)}${shaded(`${u}l`, "M56 214C52 234 56 250 66 256C78 258 90 254 100 240C110 254 124 258 136 255C146 250 148 234 144 214Z", "#FBF6E8", "M124 210H150V262H112C124 246 126 230 124 210Z", "#DDD4BC")}${line("M100 240C98 232 98 226 100 218M78 222C74 236 76 246 84 254M90 222C86 232 86 240 92 249M122 222C126 236 124 246 118 253", 2.2, "#A89C7E")}${line("M57 240Q62 254 74 256", 3.400, gold)}${sandals(skin)}`;
      const shawl = l.second ? `${shape("M66 148C58 154 56 168 58 186L61 219L80 222L82 190C82 174 84 160 90 144C80 142 72 144 66 148Z", b)}${line("M62 211L80 214M61 204L80 207", 2.6, gold)}` : "";
      return two(legs, torso(c, l.wear === "mundu" ? TORSO : long) + shape("M86 141L101 150L116 141L112 138Q101 142 90 138Z", tint(c, -0.08), 3) + line("M101 150V186", 2.6) + [160, 170, 180].map((y) => dot(101, y, 2.2, INK)).join("") + shawl);
    }
    case "sari": {
      const drape = `${shape("M128 145C140 150 146 164 147 180L142 220C112 228 78 222 58 214C80 208 112 186 128 145Z", b)}`;
      void drape;
      return `${shaded(`${u}l`, "M58 206C54 232 52 254 52 268C78 276 124 276 148 268C148 250 146 230 142 206Z", c, "M122 200H152V276H114Z")}${line("M53 259Q100 268 148 259", 4.4, b)}${line("M96 220L90 268M104 220L102 270M112 218L114 269", 2.4, tint(c, -0.34))}${two("", torso(t3) + shape("M80 142C64 148 56 160 56 176L58 220C84 230 124 226 143 216L142 196C124 198 108 192 100 180C94 170 92 156 92 141Z", c) + line("M93 142C93 158 97 172 103 181C112 193 126 197 142 195", 4.4, b) + line("M66 158Q70 186 92 214M76 152Q82 180 112 210", 2.4, tint(c, -0.28)), t3)}`;
    }
    case "salwar": return two(`${shaded(`${u}l`, "M66 232L64 262H94L99 240L104 262H134L134 232Z", t3, "M118 226H140V264H116Z")}${shoes("#8A4B2B")}`, torso(c, "M70 146C60 151 54 168 53 190L48 242C74 250 128 250 152 242L147 190C146 168 140 151 130 146C116 139 84 139 70 146Z") + shape("M68 146C60 158 62 176 76 180C100 186 128 176 134 150C128 144 122 142 118 142C112 156 88 158 82 142C76 142 72 144 68 146Z", b) + shape("M74 178C66 196 64 216 66 234L82 236C80 214 82 196 90 181Z", b) + line("M70 156Q96 176 130 156", 2.4, tint(b, -0.25)) + line("M52 234Q100 245 149 234", 4, b));
    case "safari": return two(trousers(u, c) + shoes("#4A3120"), torso(c) + shape("M84 141L100 160L90 168L74 148ZM117 141L101 160L112 168L128 148Z", tint(c, 0.14), 3) + line("M100 160V221", 2.6) + shape("M68 172H90V190H68ZM112 172H134V190H112Z", tint(c, 0.08), 2.8) + line("M68 178H90M112 178H134", 2.4) + [174, 192, 208].map((y) => dot(104, y, 2.3, INK)).join(""));
    case "army": return two(trousers(u, tint(c, -0.12)) + shoes("#3B2417"), torso(c) + shape("M86 141L100 156L115 141Q100 136 86 141Z", "#D8C79A", 3) + shape("M97 152H104L106 176L100 182L95 176Z", "#5A4326", 2.8) + line("M100 182V221", 2.6) + shape("M56 200Q100 212 145 200L144 211Q100 223 56 211Z", "#6B3F22", 3) + shape("M95 203H109V216H95Z", "#E3BE58", 2.8) + shape("M112 166H136V174H112Z", "#B5322E", 2.4) + line("M118 166v8M124 166v8M130 166v8", 2.4, "#E3BE58") + shape("M66 146L82 143L78 153L62 156Z", "#B5322E", 2.6) + shape("M120 143L136 148L140 157L122 152Z", "#B5322E", 2.6));
    case "jacket": return two(trousers(u, b) + shoes("#F1EBDD"), torso(t3) + shape("M70 146C60 151 55 166 54 186L56 218Q72 224 86 223L92 142Q78 142 70 146Z", c) + shape("M130 146C140 151 145 166 146 186L144 218Q128 224 114 223L110 142Q122 142 130 146Z", tint(c, -0.1)));
    case "cardigan": return two(trousers(u, b) + shoes("#4A3120"), torso(c) + collar + shape("M84 142L98 176L100 162ZM118 142L103 176L101 162Z", tint(c, 0.14), 3) + line("M101 176V222", 2.6) + [184, 197, 210].map((y) => dot(106, y, 2.6, "#F4EEDF")).join("") + line("M56 212Q100 224 145 212", 2.4, tint(c, -0.3)));
    case "coat": case "parka": {
      const long = "M70 146C60 151 54 168 53 190L50 244C74 252 128 252 151 244L147 190C146 168 140 151 130 146C116 139 84 139 70 146Z";
      const fur = l.wear === "parka";
      return two(`${shape("M72 240L73 262H94L96 242ZM106 242L107 262H128L129 240Z", b, 3.400)}${shoes("#3B2417")}`, torso(c, long) + (fur ? shape("M66 150C64 138 84 132 101 133C120 132 138 138 136 150C132 160 116 156 101 160C86 156 70 160 66 150Z", t3) + line("M76 146l4 6M90 142l2 7M110 142l-1 7M124 145l-3 6", 2, tint(t3, -0.3)) : shape("M84 142C72 150 74 166 86 172L101 196L116 172C128 166 130 150 118 142L101 160Z", tint(c, 0.12), 3)) + line("M101 196V248", 2.6) + [206, 222].map((y) => dot(108, y, 3, fur ? "#7A4526" : INK)).join("") + line("M62 212h16M124 212h14", 2.8));
    }
    case "doctor": return two(trousers(u, b) + shoes("#F1EBDD"), torso(t3, "M70 146C60 151 54 168 53 190L50 238C74 246 128 246 151 238L147 190C146 168 140 151 130 146C116 139 84 139 70 146Z") + shape("M86 141L101 166L116 141Q101 136 86 141Z", c, 3) + line("M101 166V242", 2.6) + line("M88 142C80 164 84 180 92 182M114 142C124 158 122 168 118 174", 3.4, "#3E5C8A") + `<circle cx="93" cy="186" r="5" fill="#B9C4D6" stroke="${INK}" stroke-width="2.600"/>` + line("M116 200h16", 2.8), t3);
    default: return "";
  }
}

/** The whole figure, or head and shoulders. Every id in it begins with u. */
export function drawPerson(l: Look, mood: Mood, u: string): string {
  const [skin, dark, blush] = SKIN[l.skin];
  const [beardUnder, tacheOver] = facial(l, mood);
  const covered = l.hat === "scarf" || l.hat === "hijab";
  const ear = (x: number, far = false) => `<ellipse cx="${x}" cy="97" rx="${far ? 7 : 10}" ry="12" fill="${skin}" stroke="${INK}" stroke-width="${W}"/>${far ? "" : line(`M${x - 3} 93q-4 4 1 9`, 2.4, dark)}`;
  const shade = "M150 30C176 60 170 130 120 148H60C110 142 148 118 150 82C151 62 150 44 150 30Z";
  const hairShade = l.hair === "none" || l.hair === "sides" ? "" : flat("M40 76C70 84 92 70 104 60C124 74 146 78 162 78V60H40Z", dark, 'opacity=".55"');
  const anger = mood === "furious" ? `<g class="steam">${shape("M22 52C12 50 12 36 24 36C26 26 42 28 40 40C46 50 34 58 22 52Z", "#fff", 3)}${shape("M178 52C188 50 188 36 176 36C174 26 158 28 160 40C154 50 166 58 178 52Z", "#fff", 3)}</g>` : "";
  const age = l.old ? line("M76 111Q80 116 84 116M144 111Q141 115 138 116M92 60Q104 57 118 60", 2, dark) : "";
  return `<ellipse cx="100" cy="275" rx="62" ry="9" fill="#000" opacity=".22"/>${covered ? "" : hairBack(l)}<g class="torso">${l.stout ? `<g transform="translate(100 0) scale(1.14 1) translate(-100 0)">${body(u, l)}</g>` : body(u, l)}</g><g class="head">${flat("M88 132H116V148Q102 154 88 148Z", dark)}${covered ? "" : ear(41) + (l.hair === "long" || l.hair === "bob" || l.hair === "wave" ? "" : ear(162, true))}${shaded(`${u}h`, HEAD, skin, shade, dark)}<g clip-path="url(#${u}h)">${hairShade}</g><ellipse cx="74" cy="113" rx="9" ry="5.500" fill="${blush}" opacity="${mood === "furious" ? 0.9 : mood === "cross" ? 0.6 : 0.34}"/><ellipse cx="146" cy="113" rx="7" ry="5.500" fill="${blush}" opacity="${mood === "furious" ? 0.9 : mood === "cross" ? 0.6 : 0.34}"/>${beardUnder}${age}${line("M112 104Q118 107 113 110", 2.8, l.skin >= 5 ? INK : tint(dark, -0.3))}${mouth(mood, l)}${tacheOver}${eye(89, 97, 9.6, true, mood, skin, l)}${eye(132, 97, 8.2, false, mood, skin, l)}${brows(l, mood)}${l.bindi ? dot(112, 76, 3.4, "#C0282D") : ""}${covered ? "" : hairFront(l)}${l.hat ? hat(l) : ""}${glasses(l)}${l.earrings && !covered ? `<circle cx="40" cy="112" r="4" fill="#E3BE58" stroke="${INK}" stroke-width="2.400"/>` : ""}</g>${anger}`;
}
