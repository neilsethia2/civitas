import type { Look } from "./draw";

const BLACK = "#2A2438", BROWN = "#5B3A29", GREY = "#A9A7B4", WHITE = "#ECEAF0", SAND = "#C89B5A", RED = "#A8502E";
/** What each invented person looks like. Keyed by the id they have in the game. */
export const LOOKS: Record<string, Look> = {
  /* India, 1991 */
  sen: { skin: 3, hair: "slick", tone: GREY, glasses: "square", old: true, wear: "bandhgala", main: "#3A4468", hold: "file" },
  chaturvedi: { skin: 3, hair: "none", tone: WHITE, hat: "topi", hatTone: "#F6F1E4", face: "tache", faceTone: WHITE, brow: "bushy", old: true, wear: "kurta", main: "#F6F1E4", second: "#C96F2E", stout: true },
  iyer: { skin: 4, hair: "bun", tone: BLACK, lashes: true, bindi: true, glasses: "round", wear: "sari", main: "#7A2F52", second: "#E0AE44", third: "#E0AE44", hold: "file", earrings: true },
  kaul: { skin: 2, hair: "swept", tone: BLACK, wear: "suit", main: "#44507E", tie: "#C0392B", hold: "phone", brow: "thick" },
  bhosle: { skin: 4, hair: "part", tone: BLACK, face: "tache", brow: "bushy", wear: "safari", main: "#9C8A63", hold: "crossed" },
  reddy: { skin: 5, hair: "plait", tone: BLACK, lashes: true, bindi: true, earrings: true, wear: "sari", main: "#1F7A5C", second: "#E6B23E", third: "#C0392B", stout: true },
  jadhav: { skin: 4, hair: "none", tone: BLACK, hat: "pagri", hatTone: "#E07B2C", face: "handlebar", brow: "thick", wear: "kurta", main: "#F6F1E4", hold: "wheat" },
  kaur: { skin: 3, hair: "none", tone: GREY, hat: "scarf", hatTone: "#8FB7D8", lashes: true, glasses: "round", old: true, wear: "salwar", main: "#5B86B8", second: "#8FB7D8", hold: "wheat" },
  ram: { skin: 5, hair: "crop", tone: BLACK, face: "stubble", wear: "kurta", main: "#C9D6E4", second: "#3E7D63" },
  rathore: { skin: 3, hair: "crop", tone: GREY, hat: "beret", hatTone: "#7C2D34", face: "handlebar", faceTone: WHITE, brow: "bushy", old: true, wear: "army", main: "#6D7347", hold: "cane" },
  qureshi: { skin: 2, hair: "wave", tone: BLACK, lashes: true, lips: "#C4565E", wear: "salwar", main: "#3B3F66", second: "#F4EEDF", hold: "scroll" },
  menon: { skin: 4, hair: "sides", tone: WHITE, glasses: "square", brow: "bushy", old: true, wear: "mundu", main: "#F6F1E4", third: "#D8A93E", stout: true },
  tripathi: { skin: 3, hair: "bob", tone: GREY, lashes: true, bindi: true, earrings: true, lips: "#B54A55", wear: "sari", main: "#3D4C86", second: "#C7CEDF", third: "#C7CEDF", hold: "cup" },
  sinha: { skin: 3, hair: "sides", tone: WHITE, face: "long", faceTone: WHITE, glasses: "round", old: true, wear: "kurta", main: "#C96F2E", second: "#F6F1E4", hold: "cane" },
  nambiar: { skin: 5, hair: "curly", tone: BLACK, face: "tache", wear: "mundu", main: "#5FA3A0", hold: "case" },
  /* The United Kingdom, 2010 */
  ashworth: { skin: 1, hair: "part", tone: BROWN, wear: "suit", main: "#41538C", tie: "#9CC4EE", hold: "file" },
  okafor: { skin: 6, hair: "crop", tone: BLACK, lashes: true, earrings: true, lips: "#B5484E", wear: "dress", main: "#8E3B5E", hold: "crossed" },
  pym: { skin: 1, hair: "sides", tone: WHITE, brow: "bushy", glasses: "half", old: true, wear: "suit", main: "#54586B", tie: "#8C2F39", hold: "cane", stout: true },
  drummond: { skin: 1, hair: "none", tone: RED, face: "short", brow: "thick", wear: "cardigan", main: "#3E6B5A", hold: "crossed" },
  vale: { skin: 1, hair: "bob", tone: SAND, lashes: true, glasses: "square", wear: "dress", main: "#3C6E8F", hold: "file" },
  moss: { skin: 2, hair: "curly", tone: RED, face: "stubble", wear: "jacket", main: "#B9812F", second: "#3A4468", hold: "cup" },
  larkin: { skin: 1, hair: "slick", tone: GREY, glasses: "round", wear: "suit", main: "#56707A", tie: "#3E8B7A", hold: "file" },
  bassett: { skin: 5, hair: "pony", tone: BLACK, lashes: true, wear: "doctor", main: "#4E8FA0", hold: "none" },
  fell: { skin: 2, hair: "crop", tone: GREY, wear: "jacket", main: "#5A6AA0", second: "#4A5578", third: "#2A2D44", hold: "phone" },
  hurst: { skin: 1, hair: "wave", tone: WHITE, lashes: true, old: true, earrings: true, lips: "#9C3E4A", wear: "dress", main: "#4A5FA0", hold: "crossed" },
  sandhu: { skin: 4, hair: "none", tone: BLACK, hat: "dastar", hatTone: "#27408B", face: "beard", wear: "suit", main: "#4B4F70", tie: "#C9A13C", hold: "scroll" },
  crewe: { skin: 1, hair: "crop", tone: SAND, hat: "beret", hatTone: "#2F4B3A", face: "pencil", wear: "army", main: "#5F6B45", hold: "crossed" },
  quayle: { skin: 1, hair: "none", tone: GREY, glasses: "round", brow: "thick", old: true, wear: "cardigan", main: "#A65E2E", hold: "cup" },
  thorne: { skin: 2, hair: "long", tone: RED, lashes: true, lips: "#C4565E", wear: "jacket", main: "#5E8A4A", second: "#4A3B2E" },
  ellis: { skin: 2, hair: "crop", tone: BLACK, hat: "flat", hatTone: "#6B6F7E", face: "stubble", brow: "thick", wear: "coat", main: "#4A5063", hold: "none", stout: true },
  /* Crisis Room. Envoys are keyed by crisis and seat. */
  "sarrow.ard": { skin: 1, hair: "crop", tone: GREY, lashes: true, brow: "thick", wear: "jacket", main: "#C96F2E", second: "#3A4468", third: "#E8E2D2", hold: "crossed" },
  "sarrow.kor": { skin: 3, hair: "sides", tone: WHITE, face: "tache", brow: "bushy", old: true, wear: "cardigan", main: "#7A4B5E", hold: "cup", stout: true },
  "sarrow.mer": { skin: 5, hair: "bun", tone: BLACK, lashes: true, glasses: "round", wear: "coat", main: "#2F7F86", second: "#3A4468", hold: "file" },
  "sarrow.val": { skin: 2, hair: "slick", tone: BROWN, face: "pencil", wear: "suit", main: "#5A5470", tie: "#E0AE44", hold: "case" },
  "karrow.tev": { skin: 1, hair: "bob", tone: WHITE, lashes: true, old: true, wear: "coat", main: "#3A3D55", hold: "file" },
  "karrow.sol": { skin: 2, hair: "curly", tone: RED, face: "beard", brow: "bushy", wear: "cardigan", main: "#3F7FA8", hold: "cup", stout: true },
  "karrow.bel": { skin: 6, hair: "crop", tone: BLACK, lashes: true, lips: "#A8434C", wear: "dress", main: "#8C2F39", hold: "crossed" },
  "karrow.qui": { skin: 1, hair: "swept", tone: SAND, glasses: "round", hat: "wool", hatTone: "#D0433D", wear: "parka", main: "#E0A52E", third: "#F6F1E4", hold: "torch" },
  "fever.omb": { skin: 4, hair: "pony", tone: BLACK, lashes: true, wear: "doctor", main: "#7FB59A", second: "#3E5C55", hold: "file" },
  "fever.cas": { skin: 2, hair: "crop", tone: GREY, face: "pencil", brow: "thick", wear: "army", main: "#56617F", hold: "scroll" },
  "fever.vel": { skin: 1, hair: "wave", tone: GREY, lashes: true, glasses: "square", wear: "cardigan", main: "#7B5EA0", second: "#3A4468", hold: "cup" },
  "fever.tam": { skin: 5, hair: "curly", tone: BROWN, lashes: true, earrings: true, lips: "#D05A5A", wear: "jacket", main: "#E98B72", second: "#2F7F86", third: "#FFF8E7", stout: true },
  "ilmar.ilm": { skin: 3, hair: "sides", tone: GREY, face: "goatee", faceTone: GREY, glasses: "half", old: true, wear: "cardigan", main: "#3E63B8", hold: "scroll" },
  "ilmar.hal": { skin: 1, hair: "swept", tone: WHITE, lashes: true, old: true, earrings: true, lips: "#9C3E4A", wear: "coat", main: "#7A2F52", second: "#F6F1E4", hold: "file" },
  "ilmar.dor": { skin: 4, hair: "long", tone: BLACK, lashes: true, brow: "thick", earrings: true, lips: "#B5322E", wear: "dress", main: "#2A2F4A", hold: "crossed", stout: true },
  "ilmar.ser": { skin: 2, hair: "curly", tone: BLACK, face: "tache", brow: "bushy", wear: "suit", main: "#E0A52E", tie: "#B5322E", hold: "none", stout: true },
  "nine.tyr": { skin: 2, hair: "crop", tone: GREY, lashes: true, brow: "thick", wear: "army", main: "#4A6A9A", hat: "peak", hatTone: "#2E4470", hold: "cup" },
  "nine.vos": { skin: 1, hair: "slick", tone: WHITE, face: "pencil", faceTone: GREY, glasses: "round", old: true, wear: "suit", main: "#3A3D4C", tie: "#8C2F39", hold: "crossed" },
  "nine.nor": { skin: 1, hair: "pony", tone: RED, lashes: true, hat: "wool", hatTone: "#3F7A5C", wear: "parka", main: "#C96F2E", third: "#F6F1E4", hold: "torch" },
  "nine.cal": { skin: 5, hair: "curly", tone: BLACK, glasses: "square", wear: "jacket", main: "#5E8A4A", second: "#FFF8E7", hold: "file" },
  "winter.dra": { skin: 2, hair: "sides", tone: GREY, hat: "wool", hatTone: "#6B4A3A", face: "beard", faceTone: GREY, brow: "bushy", wear: "parka", main: "#6B4A3A", third: "#E8DCC2", hold: "pipe", stout: true },
  "winter.cor": { skin: 3, hair: "long", tone: BLACK, lashes: true, lips: "#C23B4E", wear: "coat", main: "#B5322E", hold: "crossed" },
  "winter.mar": { skin: 2, hair: "part", tone: SAND, wear: "suit", main: "#3F6FA8", tie: "#F6F1E4", hold: "phone" },
  "winter.sen": { skin: 1, hair: "plait", tone: SAND, lashes: true, second: "#4F8FB0", wear: "parka", main: "#4F8FB0", third: "#FFFBEF", hold: "none" },
};

/** What you start as, until you change it. */
export const YOU: Look = { skin: 3, hair: "part", tone: BLACK, wear: "bandhgala", main: "#2F5D62", hold: "none" };
/** What's in the wardrobe. */
export const WARDROBE = {
  skin: [1, 2, 3, 4, 5, 6] as const,
  hair: [["part", "Parted"], ["slick", "Combed back"], ["swept", "Swept"], ["crop", "Short"], ["curly", "Curly"], ["sides", "Just the sides"], ["none", "None"], ["bob", "Bob"], ["long", "Long"], ["wave", "Wavy"], ["bun", "Bun"], ["pony", "Ponytail"], ["plait", "Plait"]] as const,
  tone: [BLACK, BROWN, RED, SAND, GREY, WHITE] as const,
  face: [["", "None"], ["stubble", "Stubble"], ["pencil", "Pencil"], ["tache", "Moustache"], ["handlebar", "Handlebar"], ["goatee", "Goatee"], ["short", "Short beard"], ["beard", "Beard"], ["long", "Long beard"]] as const,
  glasses: [["", "None"], ["round", "Round"], ["square", "Square"], ["half", "Half moon"]] as const,
  hat: [["", "None"], ["pagri", "Pagri"], ["dastar", "Dastar"], ["topi", "Topi"], ["scarf", "Scarf"], ["hijab", "Hijab"], ["beret", "Beret"], ["flat", "Flat cap"], ["wool", "Woolly hat"]] as const,
  wear: [["bandhgala", "Bandhgala"], ["kurta", "Kurta and dhoti"], ["suit", "Suit"], ["sari", "Sari"], ["salwar", "Salwar kameez"], ["dress", "Jacket and skirt"], ["mundu", "Mundu"], ["safari", "Safari suit"], ["cardigan", "Cardigan"], ["jacket", "Jacket"], ["coat", "Overcoat"]] as const,
  cloth: ["#2F5D62", "#41538C", "#8E3B5E", "#B5322E", "#C96F2E", "#3E7D63", "#5A5470", "#F6F1E4"] as const,
};
