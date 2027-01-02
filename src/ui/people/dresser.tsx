"use client";
/** Making yourself. */
import { useState } from "react";
import { play } from "../sound";
import { change, useMemory } from "../store";
import type { Look, Mood } from "./draw";
import { WARDROBE as W, YOU } from "./looks";
import { Person } from "./person";

export const useYou = (): Look => useMemory().look ?? YOU;
const set = (look: Look) => { change((m) => ({ ...m, look })); play("page"); };
const any = <T,>(xs: readonly T[]) => xs[Math.floor(Math.random() * xs.length)]!;

export function Dresser() {
  const you = useYou();
  const [mood, setMood] = useState<Mood>("calm");
  const put = (x: Partial<Look>) => { set({ ...you, ...x }); setMood("glad"); setTimeout(() => setMood("calm"), 700); };
  const row = <K extends "hair" | "face" | "glasses" | "hat" | "wear">(key: K, title: string, list: readonly (readonly [string, string])[]) => {
    const at = Math.max(0, list.findIndex(([v]) => v === (you[key] ?? "")));
    const go = (d: number) => { const v = list[(at + d + list.length) % list.length]![0]; put({ [key]: v || undefined } as Partial<Look>); };
    return <div className="pickrow"><span>{title}</span><button type="button" aria-label={`${title}, back`} onClick={() => go(-1)}>&#9664;</button><b aria-live="polite">{list[at]![1]}</b><button type="button" aria-label={`${title}, next`} onClick={() => go(1)}>&#9654;</button></div>;
  };
  const dots = (title: string, list: readonly string[], on: string, pick: (c: string, i: number) => void) => <div className="pickrow dots"><span>{title}</span><div>{list.map((c, i) => <button type="button" key={c} aria-label={`${title} ${i + 1}`} aria-pressed={on === c} style={{ background: c }} onClick={() => pick(c, i)} />)}</div></div>;
  const SK = ["#FBDCC4", "#F3C6A0", "#DDA272", "#BE8153", "#94603C", "#6E4630"];
  return (
    <div className="dresser">
      <div className="mirror"><Person look={you} mood={mood} label="You" /></div>
      <div className="picks">
        {dots("Skin", SK, SK[you.skin - 1]!, (_c, i) => put({ skin: W.skin[i]! }))}
        {row("hair", "Hair", W.hair)}
        {dots("Hair colour", W.tone, you.tone, (tone) => put({ tone, faceTone: undefined }))}
        {row("face", "Face", W.face)}{row("glasses", "Glasses", W.glasses)}{row("hat", "On your head", W.hat)}{row("wear", "Clothes", W.wear)}
        {dots("Colour", W.cloth, you.main, (main) => put({ main }))}
        <button type="button" className="chunky" onClick={() => put({ skin: any(W.skin), hair: any(W.hair)[0], tone: any(W.tone), face: (any(W.face)[0] || undefined) as Look["face"], glasses: (any(W.glasses)[0] || undefined) as Look["glasses"], hat: (Math.random() < 0.6 ? undefined : any(W.hat)[0] || undefined) as Look["hat"], hatTone: any(W.cloth), wear: any(W.wear)[0], main: any(W.cloth), second: any(W.cloth), lashes: Math.random() < 0.5 })}>Surprise me</button>
      </div>
    </div>
  );
}
