"use client";
import { useRef } from "react";

// A word cut along uneven crack lines. The shards rest slightly apart and scatter away from the pointer.
// Each cut is [left %, right %]; neighbouring shards share a cut, so the word is whole when closed.
const cuts: [number, number][] = [[-20, -20], [57, 43], [66, 80], [120, 120]];
const rest = [[-0.025, -0.03, -1.4], [0.05, 0.005, 0.5], [-0.02, 0.035, 1.2]];

export default function Fracture({ word, onBreak }: { word: string; onBreak?: (x: number, y: number) => void }) {
  const el = useRef<HTMLSpanElement>(null);
  const set = (x: number, y: number, power: number) => {
    el.current?.querySelectorAll<HTMLElement>("i").forEach((s, i) => {
      const mid = (cuts[i][0] + cuts[i + 1][0] + cuts[i][1] + cuts[i + 1][1]) / 400;
      const near = Math.max(0, 1 - Math.abs(mid - y) * 1.5) * power;
      const dir = i % 2 ? 1 : -1;
      s.style.setProperty("--x", `${(dir * near * (0.14 + 0.22 * Math.abs(x - 0.5))).toFixed(3)}em`);
      s.style.setProperty("--y", `${((mid - y) * near * 0.35).toFixed(3)}em`);
      s.style.setProperty("--r", `${(dir * near * (x - 0.5) * 14).toFixed(2)}deg`);
    });
  };
  const at = (e: React.PointerEvent, power: number) => {
    const b = el.current!.getBoundingClientRect();
    set((e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height, power);
  };
  return (
    <span className={onBreak ? "fracture live" : "fracture"} ref={el}
      onPointerMove={(e) => e.pointerType === "mouse" && at(e, 1)} onPointerLeave={() => set(0, 0, 0)}
      onPointerDown={(e) => { at(e, 1.8); if (e.pointerType !== "mouse") setTimeout(() => set(0, 0, 0), 420); }}
      onClick={(e) => { set(0, 0, 0); onBreak?.(e.clientX, e.clientY); }}>
      <span className="fracture-size">{word}</span>
      {rest.map(([x, y, r], i) => {
        const [a, b] = [cuts[i], cuts[i + 1]];
        return <i key={i} style={{ clipPath: `polygon(-20% ${a[0]}%, 120% ${a[1]}%, 120% ${b[1]}%, -20% ${b[0]}%)`, ["--rx" as string]: `${x}em`, ["--ry" as string]: `${y}em`, ["--rr" as string]: `${r}deg` }}>{word}</i>;
      })}
    </span>
  );
}
