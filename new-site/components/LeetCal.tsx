"use client";
import { useState } from "react";
import HeatGrid from "./HeatGrid";

type Y = { year: number; active: number; cal: Record<string, number> };
const level = (n: number) => (n === 0 ? 0 : n < 3 ? 1 : n < 8 ? 2 : n < 20 ? 3 : 4);

export default function LeetCal({ years }: { years: Y[] }) {
  const [sel, setSel] = useState((years.find((x) => x.active > 0) ?? years[0])?.year);
  const y = years.find((x) => x.year === sel) ?? years[0];
  const byDay = new Map(Object.entries(y.cal).map(([ts, n]) => [new Date(Number(ts) * 1000).toISOString().slice(0, 10), n]));
  const days = [];
  for (let t = Date.UTC(y.year, 0, 1); new Date(t).getUTCFullYear() === y.year; t += 864e5) {
    const date = new Date(t).toISOString().slice(0, 10), count = byDay.get(date) ?? 0;
    days.push({ date, count, level: level(count) });
  }
  const total = days.reduce((a, b) => a + b.count, 0);
  return (
    <>
      <div className="shelf-bar">
        <p>{total} submissions on {y.active} days in {y.year}</p>
        <div className="seg" role="group" aria-label="Year">
          {years.map((x) => <button key={x.year} aria-pressed={x.year === sel} onClick={() => setSel(x.year)}>{x.year}</button>)}
        </div>
      </div>
      <HeatGrid days={days} unit="submission" label={`${total} LeetCode submissions in ${y.year}, shown by day`} />
    </>
  );
}
