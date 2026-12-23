"use client";
import { useState } from "react";

type Y = { year: number; active: number; cal: Record<string, number> };
const lvl = (n: number) => (n === 0 ? 0 : n < 3 ? 1 : n < 8 ? 2 : n < 20 ? 3 : 4);

export default function LeetCal({ years }: { years: Y[] }) {
  const [sel, setSel] = useState((years.find((x) => x.active > 0) ?? years[0])?.year);
  const y = years.find((x) => x.year === sel) ?? years[0];
  const byDay = new Map<string, number>();
  Object.entries(y.cal).forEach(([ts, n]) => byDay.set(new Date(Number(ts) * 1000).toISOString().slice(0, 10), n));
  const start = new Date(Date.UTC(y.year, 0, 1));
  const days: { d: string; n: number }[] = [];
  for (let t = start.getTime(); new Date(t).getUTCFullYear() === y.year; t += 864e5) {
    const d = new Date(t).toISOString().slice(0, 10);
    days.push({ d, n: byDay.get(d) ?? 0 });
  }
  const subs = days.reduce((a, b) => a + b.n, 0);
  const offset = start.getUTCDay();
  return (
    <>
      <div className="shelf-bar">
        <p>{subs} submissions on {y.active} days in {y.year}</p>
        <div className="seg" role="group" aria-label="Year">
          {years.map((x) => <button key={x.year} aria-pressed={x.year === sel} onClick={() => setSel(x.year)}>{x.year}</button>)}
        </div>
      </div>
      <div className="heat" tabIndex={0} role="img" aria-label={`${subs} LeetCode submissions in ${y.year}`}>
        <div className="heat-grid">
          {Array.from({ length: offset }).map((_, i) => <i key={`p${i}`} style={{ visibility: "hidden" }} />)}
          {days.map((x) => <i key={x.d} data-l={lvl(x.n)} title={`${x.n} submissions on ${x.d}`} />)}
        </div>
      </div>
    </>
  );
}
