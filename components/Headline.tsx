"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Fracture from "./Fracture";

// The headline can be broken. Clicking "breaks" (or the button under it) knocks every letter off the page,
// and the space it leaves holds a bug report about itself. "Fix it" puts the letters back.
type Piece = { el: HTMLElement; x: number; y: number; vx: number; vy: number; r: number; vr: number; wait: number };
type State = "whole" | "falling" | "broken" | "mending";

export default function Headline() {
  const type = useRef<HTMLSpanElement>(null);
  const debris = useRef<HTMLDivElement>(null);
  const fix = useRef<HTMLButtonElement>(null);
  const [state, setState] = useState<State>("whole");
  const now = useRef<State>("whole");
  const raf = useRef(0);
  const fixed = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const go = (s: State) => { now.current = s; setState(s); };

  const clear = useCallback(() => {
    cancelAnimationFrame(raf.current);
    clearTimeout(timer.current);
    debris.current?.replaceChildren();
  }, []);

  // Copies each glyph into an absolutely placed element exactly over the original, so nothing shifts.
  const cut = () => {
    const box = debris.current!.getBoundingClientRect();
    const out: HTMLElement[] = [];
    const add = (el: HTMLElement, r: DOMRect) => { el.style.left = `${r.left - box.left}px`; el.style.top = `${r.top - box.top}px`; debris.current!.append(el); out.push(el); };
    type.current!.querySelectorAll<HTMLElement>(":scope > span").forEach((line) => {
      const css = getComputedStyle(line);
      const walk = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
      for (let n = walk.nextNode(); n; n = walk.nextNode()) {
        if ((n.parentElement as HTMLElement).closest(".fracture")) continue;
        [...n.textContent!].forEach((ch, i) => {
          if (!ch.trim()) return;
          const range = document.createRange(); range.setStart(n!, i); range.setEnd(n!, i + 1);
          const r = range.getBoundingClientRect();
          const el = document.createElement("b");
          el.textContent = ch;
          el.style.fontSize = css.fontSize; el.style.fontStretch = css.fontStretch; el.style.lineHeight = `${r.height}px`;
          add(el, r);
        });
      }
      line.querySelectorAll<HTMLElement>(".fracture i").forEach((shard) => {
        const word = shard.parentElement!.getBoundingClientRect();
        const el = document.createElement("b");
        el.textContent = shard.textContent; el.className = "shard";
        el.style.fontSize = css.fontSize; el.style.fontStretch = css.fontStretch; el.style.lineHeight = getComputedStyle(shard).lineHeight; el.style.clipPath = shard.style.clipPath;
        add(el, word);
      });
    });
    return out;
  };

  const smash = useCallback((cx?: number, cy?: number) => {
    if (now.current !== "whole") return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { go("broken"); return; }
    clear();
    const word = type.current!.querySelector(".fracture")!.getBoundingClientRect();
    const px = cx ?? word.left + word.width / 2, py = cy ?? word.top + word.height / 2;
    const deep = type.current!.closest("section")!.getBoundingClientRect().height + 300;
    const pieces: Piece[] = cut().map((el) => {
      const b = el.getBoundingClientRect(), dx = b.left + b.width / 2 - px, dy = b.top + b.height / 2 - py, d = Math.hypot(dx, dy) || 1;
      const push = 520 * Math.exp(-d / 420);
      return { el, x: 0, y: 0, vx: (dx / d) * push + (Math.random() - 0.5) * 90, vy: (dy / d) * push - 120 - Math.random() * 160, r: 0, vr: (Math.random() - 0.5) * 260, wait: d * 0.75 };
    });
    go("falling");
    let prev = performance.now(); const start = prev;
    const tick = (t: number) => {
      const dt = Math.min(0.034, (t - prev) / 1000); prev = t;
      let left = false;
      for (const p of pieces) {
        if (t - start < p.wait) { left = true; continue; }
        p.vy += 2900 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt;
        p.el.style.transform = `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px) rotate(${p.r.toFixed(1)}deg)`;
        if (p.y < deep) left = true;
      }
      if (left && t - start < 4000) raf.current = requestAnimationFrame(tick); else go("broken");
    };
    raf.current = requestAnimationFrame(tick);
  }, [clear]);

  const mend = () => {
    const pieces = [...(debris.current?.children ?? [])] as HTMLElement[];
    const done = () => { clear(); fixed.current = true; go("whole"); };
    if (!pieces.length) return done();
    go("mending");
    pieces.forEach((el, i) => { el.style.transition = `transform .7s cubic-bezier(.2,.9,.25,1) ${i * 14}ms`; el.style.transform = "none"; });
    timer.current = setTimeout(done, 720 + pieces.length * 14);
  };

  // Keep keyboard focus with the action that makes sense next.
  useEffect(() => {
    if (state === "broken") fix.current?.focus({ preventScroll: true });
    if (state === "whole" && fixed.current) { fixed.current = false; document.getElementById("break-it")?.focus({ preventScroll: true }); }
  }, [state]);

  // The button lives in the row below the headline. A resize makes the saved positions wrong, so start over.
  useEffect(() => {
    const on = () => smash();
    let w = innerWidth;
    const reset = () => { if (innerWidth === w) return; w = innerWidth; if (now.current !== "whole") { clear(); go("whole"); } };
    addEventListener("pg-break", on); addEventListener("resize", reset);
    return () => { removeEventListener("pg-break", on); removeEventListener("resize", reset); clear(); };
  }, [smash, clear]);

  return (
    <div className="headline" data-state={state}>
      <h1>
        <span className="sr">Prakarsh Goel builds models, then breaks them.</span>
        <span className="hero-type" ref={type} aria-hidden>
          <span className="l1">Prakarsh Goel</span>
          <span className="l2">builds models,</span>
          <span className="l3">then <Fracture word="breaks" onBreak={smash} /> them.</span>
        </span>
      </h1>
      <div className="debris" ref={debris} aria-hidden />
      <div className="report" aria-live="polite">
        {state === "broken" && (
          <>
            <p className="report-title">The headline fell off.</p>
            <dl>
              <div><dt>Steps to reproduce</dt><dd>Open prakarsh.tech. Click “breaks”.</dd></div>
              <div><dt>Expected</dt><dd>A headline.</dd></div>
              <div><dt>Actual</dt><dd>This.</dd></div>
            </dl>
            <button className="btn" ref={fix} onClick={mend}>Fix it</button>
          </>
        )}
      </div>
    </div>
  );
}

export function BreakButton() {
  return <button id="break-it" className="text-btn" onClick={() => dispatchEvent(new Event("pg-break"))}>Break this headline</button>;
}
