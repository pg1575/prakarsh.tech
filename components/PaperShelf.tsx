"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Paper } from "@/content/extra";
import { ArrowUpRight } from "./icons";

export default function PaperShelf({ papers }: { papers: Paper[] }) {
  const [mode, setMode] = useState<"timeline" | "publisher">("timeline");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen(true); setTimeout(() => input.current?.focus(), 0); }
      if (e.key === "Escape") { setOpen(false); setQ(""); }
    };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, []);
  const groups = useMemo(() => {
    const s = q.trim().toLowerCase();
    const list = s ? papers.filter((p) => `${p.title} ${p.authors} ${p.venue} ${p.publisher}`.toLowerCase().includes(s)) : papers;
    const m = new Map<string, Paper[]>();
    [...list].sort((a, b) => b.date.localeCompare(a.date)).forEach((p) => { const k = mode === "timeline" ? p.date.slice(0, 4) : p.publisher; m.set(k, [...(m.get(k) ?? []), p]); });
    return [...m.entries()].sort((a, b) => (mode === "timeline" ? b[0].localeCompare(a[0]) : b[1].length - a[1].length));
  }, [papers, mode, q]);
  return (
    <>
      <div className="shelf-bar">
        <div className="seg">
          <button aria-pressed={mode === "timeline"} onClick={() => setMode("timeline")}>Timeline</button>
          <button aria-pressed={mode === "publisher"} onClick={() => setMode("publisher")}>By publisher</button>
        </div>
        <button className="search-btn" onClick={() => { setOpen(!open); setTimeout(() => input.current?.focus(), 0); }}><kbd>⌘ K</kbd> Search</button>
      </div>
      {open && <input ref={input} className="search-input" placeholder="Search by title, author or journal…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search papers" />}
      {groups.length === 0 && <div className="empty-box">No paper matches “{q}”. Try <b>stress</b> or <b>Frontiers</b>.</div>}
      {groups.map(([k, items]) => (
        <section key={k} data-mm>
          <div className="year-h"><b style={mode === "publisher" ? { fontSize: 26 } : undefined}>{k}</b><span>{items.length} {items.length === 1 ? "paper" : "papers"}</span></div>
          <ul className="shelf">
            {items.map((p) => (
              <li key={p.url}>
                <a href={p.url} target="_blank" rel="noreferrer">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.logo} alt="" />
                  <div>
                    <h3>{p.title}</h3>
                    <div className="meta">{p.authors} · {mode === "timeline" ? p.venue : p.date} · {p.kind}</div>
                  </div>
                  <ArrowUpRight />
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
