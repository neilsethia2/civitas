"use client";
/** Three small sounds, made on the spot. Silent unless the player has turned sound on. */
import { snapshot } from "./store";

let ctx: AudioContext | null = null;
export function play(kind: "right" | "wrong" | "page" | "stamp" | "ring") {
  const { sound, volume } = snapshot().settings;
  if (!sound || volume === 0) return;
  try {
    ctx ??= new AudioContext();
    void ctx.resume();
    const t = ctx.currentTime;
    const out = ctx.createGain();
    out.gain.value = volume * 0.35;
    out.connect(ctx.destination);
    const tone = (freq: number, at: number, len: number, type: OscillatorType = "sine") => {
      const o = ctx!.createOscillator();
      const g = ctx!.createGain();
      o.type = type;
      o.frequency.value = freq;
      g.gain.setValueAtTime(0, t + at);
      g.gain.linearRampToValueAtTime(1, t + at + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, t + at + len);
      o.connect(g).connect(out);
      o.start(t + at);
      o.stop(t + at + len);
    };
    if (kind === "right") { tone(523.25, 0, 0.5); tone(783.99, 0.1, 0.7); }
    if (kind === "wrong") tone(146.83, 0, 0.28, "triangle");
    if (kind === "stamp") { tone(92, 0, 0.16, "triangle"); tone(61, 0.02, 0.22); }
    if (kind === "ring") for (const at of [0, 0.09, 0.18, 0.27]) tone(at % 0.18 < 0.05 ? 1174 : 1396, at, 0.09, "triangle");
    if (kind === "page") {
      const n = ctx.createBufferSource();
      const b = ctx.createBuffer(1, ctx.sampleRate * 0.12, ctx.sampleRate);
      const d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 2 * 0.25;
      n.buffer = b;
      n.connect(out);
      n.start(t);
    }
  } catch { /* no audio on this device */ }
}
