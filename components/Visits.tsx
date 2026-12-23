"use client";
import { useEffect, useState } from "react";
const ord = (n: number) => { const s = ["th", "st", "nd", "rd"], v = n % 100; return n.toLocaleString("en-IN") + (s[(v - 20) % 10] || s[v] || s[0]); };
// Shows nothing unless the Upstash counter is configured (see app/api/visits/route.ts).
export default function Visits() {
  const [n, setN] = useState<number | null>(null);
  useEffect(() => {
    let first = false;
    try { first = !sessionStorage.getItem("pg-counted"); sessionStorage.setItem("pg-counted", "1"); } catch {}
    fetch("/api/visits", { method: first ? "POST" : "GET" }).then((r) => r.json()).then((j) => j.count && setN(j.count)).catch(() => {});
  }, []);
  return n ? <p>You’re the {ord(n)} visitor.</p> : null;
}
