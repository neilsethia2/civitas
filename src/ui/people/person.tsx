"use client";
import { memo, useId, useMemo } from "react";
import { drawPerson, type Look, type Mood } from "./draw";

/** Somebody from the cast. They face right unless they're turned round. */
export const Person = memo(function Person({ look, mood = "calm", crop = "full", flip, label, className = "" }: { look: Look; mood?: Mood; crop?: "full" | "seated" | "bust"; flip?: boolean; label?: string; className?: string }) {
  const u = `p${useId().replace(/[^\w]/g, "")}`;
  const html = useMemo(() => drawPerson(look, mood, u), [look, mood, u]);
  const box = crop === "full" ? "-8 -16 216 306" : crop === "seated" ? "-8 -16 216 236" : "6 -14 188 176";
  const late = useMemo(() => -([...u].reduce((n, c) => n * 7 + c.charCodeAt(0), 3) % 50) / 10, [u]);
  return <svg className={`person ${crop} ${className}`} viewBox={box} style={{ "--late": `${late}s`, ...(flip ? { transform: "scaleX(-1)" } : {}) } as React.CSSProperties} {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })} dangerouslySetInnerHTML={{ __html: html }} />;
});
/** How somebody looks when they're this loyal. */
export const moodOf = (n: number): Mood => (n > 72 ? "glad" : n > 52 ? "calm" : n > 39 ? "wary" : n > 27 ? "cross" : "furious");
