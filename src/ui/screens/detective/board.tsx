"use client";
/** The board. Cards go where the player puts them, and thread runs between the ones that are tied together. */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { LinkKind, Status } from "../../../content/detective/types";
import { join, onDesk, passageOf, SORTS, TIES, tie, unpin, type Night } from "./common";
import type { Tying } from "./papers";

const W = 212, GAP = 22;
export interface Strand { a: string; b: string; as: LinkKind; tone?: "found" | "missed" | "wrong" }
/** Cards nobody has moved fill the board in rows. */
function spot(i: number, across: number) { return { x: GAP + (i % across) * (W + GAP * 1.6) + (Math.floor(i / across) % 2) * 14, y: GAP + Math.floor(i / across) * 196 + ((i % across) % 2) * 18 }; }

export function Canvas({ open, cards, strands, picked, onPick, onMove, label }: {
  open: Night["open"]; cards: string[]; strands: Strand[]; picked: string | null; onPick?: (id: string) => void; onMove?: (id: string, at: { x: number; y: number }) => void; label: string;
}) {
  const { view, desk } = open;
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(720);
  const [tall, setTall] = useState<Record<string, number>>({});
  const [drag, setDrag] = useState<{ id: string; x: number; y: number } | null>(null);
  const hold = useRef<{ id: string; px: number; py: number; x: number; y: number; moved: boolean } | null>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const see = new ResizeObserver(() => setWidth(el.clientWidth));
    see.observe(el);
    return () => see.disconnect();
  }, []);
  useLayoutEffect(() => {
    const next: Record<string, number> = {};
    box.current?.querySelectorAll<HTMLElement>("[data-card]").forEach((c) => { next[c.dataset.card!] = c.offsetHeight; });
    setTall((old) => (Object.keys(next).length === Object.keys(old).length && Object.entries(next).every(([k, v]) => old[k] === v) ? old : next));
  }, [cards, open, width]);
  const across = Math.max(1, Math.floor((width - GAP) / (W + GAP * 1.6)));
  const where = (id: string, i: number) => (drag?.id === id ? drag : desk.at[id] ?? spot(i, across));
  const at = new Map(cards.map((id, i) => [id, where(id, i)]));
  const right = Math.max(width, ...[...at.values()].map((p) => p.x + W + GAP));
  const bottom = Math.max(420, ...cards.map((id) => at.get(id)!.y + (tall[id] ?? 150) + 50));
  return (
    <div className="corkscroll" ref={box}>
      <div className="cork" style={{ width: right, height: bottom }} role="group" aria-label={label}>
        <svg width={right} height={bottom} aria-hidden="true">{strands.map((s) => {
          const a = at.get(s.a), b = at.get(s.b);
          if (!a || !b) return null;
          const [x1, y1, x2, y2] = [a.x + W / 2, a.y + 6, b.x + W / 2, b.y + 6];
          const sag = Math.min(46, Math.hypot(x2 - x1, y2 - y1) * 0.14);
          return <path key={`${s.a}${s.b}${s.as}`} className={`strand ${s.as} ${s.tone ?? ""}${picked === s.a || picked === s.b ? " lit" : ""}`} d={`M${x1} ${y1} Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + sag} ${x2} ${y2}`} />;
        })}</svg>
        {cards.map((id) => {
          const p = passageOf(view, desk, id);
          if (!p) return null;
          const pos = at.get(id)!;
          const nudge = (dx: number, dy: number) => onMove?.(id, { x: Math.max(0, pos.x + dx), y: Math.max(0, pos.y + dy) });
          return (
            <button key={id} type="button" data-card={id} className={`slip-card${desk.sorted[id] ? ` is-${desk.sorted[id]}` : ""}${p.where === "Your note" ? " own" : ""}${picked === id ? " on" : ""}${drag?.id === id ? " held" : ""}`} style={{ left: pos.x, top: pos.y, width: W }} aria-pressed={picked === id}
              aria-label={`${p.where}. ${p.text}`}
              onPointerDown={(e) => { if (!onMove || e.button !== 0) return; hold.current = { id, px: e.clientX, py: e.clientY, x: pos.x, y: pos.y, moved: false }; e.currentTarget.setPointerCapture(e.pointerId); }}
              onPointerMove={(e) => { const h = hold.current; if (!h || h.id !== id) return; const dx = e.clientX - h.px, dy = e.clientY - h.py; if (!h.moved && Math.hypot(dx, dy) < 5) return; h.moved = true; setDrag({ id, x: Math.max(0, h.x + dx), y: Math.max(0, h.y + dy) }); }}
              onPointerUp={() => { const h = hold.current; if (h?.moved && drag) onMove?.(id, { x: drag.x, y: drag.y }); setDrag(null); setTimeout(() => { hold.current = null; }, 0); }}
              onPointerCancel={() => { hold.current = null; setDrag(null); }}
              onClick={() => { if (!hold.current?.moved) onPick?.(id); }}
              onKeyDown={(e) => { const by = ({ ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] } as Record<string, [number, number]>)[e.key]; if (by && onMove) { e.preventDefault(); nudge(...by); } }}>
              <i className="tack" aria-hidden="true" /><span>{p.text.length > 128 ? `${p.text.slice(0, 124).trimEnd()}...` : p.text}</span><small>{p.where}</small>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function Board({ id, open, tying, setTying, onOpen }: Night & { tying: Tying | null; setTying: (t: Tying | null) => void; onOpen: (paper: string, n: number) => void }) {
  const { view, desk } = open;
  const [picked, pick] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const cards = [...desk.pins, ...desk.notes.map((n) => n.id)];
  const p = picked ? passageOf(view, desk, picked) : null;
  const ties = picked ? desk.links.filter((l) => l.a === picked || l.b === picked) : [];
  const tap = (card: string) => {
    if (tying) { if (tying.from !== card) join(id, tying.from, card, tying.as); setTying(null); pick(card); return; }
    pick(picked === card ? null : card);
  };
  const isNote = (x: string) => desk.notes.some((n) => n.id === x);
  return (
    <div className="boarding">
      {tying && <p className="clash" role="status">Now tap the card that it {tie(tying.as)}. Or find a passage in the papers.<button onClick={() => setTying(null)}>Never mind</button></p>}
      {cards.length ? <Canvas open={open} cards={cards} strands={desk.links} picked={tying?.from ?? picked} onPick={tap} onMove={(c, at) => onDesk(id, (d) => ({ ...d, at: { ...d.at, [c]: at } }))} label="Your board. Arrow keys move a card." />
        : <div className="bare"><p>Nothing's up yet. Open a paper, tap a paragraph and pin it. Cards go wherever you drag them.</p></div>}
      <div className="under">
        {p && picked ? <div className="held-card" role="region" aria-label="The card you picked">
          <p className="full">{p.text}</p><p className="caption">{p.where}</p>
          {!isNote(picked) && <fieldset className="choice"><legend>What do you make of it?</legend><div>{SORTS.map(([s, name]) => <label key={s}><input type="radio" name="sort" checked={desk.sorted[picked] === s} onChange={() => onDesk(id, (d) => ({ ...d, sorted: { ...d.sorted, [picked]: s as Status } }))} /><span>{name}</span></label>)}</div></fieldset>}
          <p className="tie-row"><b>Tie it to another card</b>{TIES.map(([k, name]) => <button key={k} className="btn line" onClick={() => setTying({ from: picked, as: k })}>{name}</button>)}</p>
          {ties.length > 0 && <ul className="ties">{ties.map((l) => { const o = l.a === picked ? l.b : l.a; return <li key={o}><span><b>{l.a === picked || l.as !== "before" ? tie(l.as) : "comes after"}</b> {passageOf(view, desk, o)?.text}</span><button className="btn text" onClick={() => join(id, l.a, l.b, l.as)}>Cut</button></li>; })}</ul>}
          <div className="moves">{!isNote(picked) && <button className="btn text" onClick={() => { const [d, n] = picked.split("."); onOpen(n ? d! : "", Number(n ?? 0)); }}>Show me where it's from</button>}<button className="btn text" onClick={() => { unpin(id, picked); pick(null); }}>Take it down</button><button className="btn text" onClick={() => pick(null)}>Done</button></div>
        </div>
          : <p className="caption">{cards.length ? `${desk.pins.length} pinned, ${desk.links.length} tied. Tap a card to sort it or tie it to another.` : ""}</p>}
        {note === null ? <button className="btn text" onClick={() => setNote("")}>Write a note of your own</button>
          : <form className="put" onSubmit={(e) => { e.preventDefault(); if (!note.trim()) return; onDesk(id, (d) => ({ ...d, notes: [...d.notes, { id: `n${Date.now().toString(36)}`, text: note.trim() }] })); setNote(null); }}>
            <label htmlFor="own-note">Your note</label><div><input id="own-note" value={note} maxLength={160} autoFocus onChange={(e) => setNote(e.target.value)} placeholder="Who rang whom?" /><button className="btn gold">Pin it up</button><button type="button" className="btn text" onClick={() => setNote(null)}>Cancel</button></div></form>}
      </div>
    </div>
  );
}
