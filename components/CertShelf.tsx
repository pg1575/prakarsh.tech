"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Cert } from "@/content/certs";
import { ArrowUpRight, Search } from "./icons";

const fmt = (ym: string) => { const [y, m] = ym.split("-").map(Number); return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" }); };

export default function CertShelf({ certs }: { certs: Cert[] }) {
  const [mode, setMode] = useState<"timeline" | "issuer">("timeline");
  const [q, setQ] = useState("");
  const [searching, setSearching] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setSearching(true); setTimeout(() => input.current?.focus(), 0); }
      if (e.key === "Escape") { setSearching(false); setQ(""); }
    };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, []);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? certs.filter((c) => `${c.title} ${c.issuer} ${c.category} ${c.id ?? ""}`.toLowerCase().includes(s)) : certs;
  }, [q, certs]);

  const groups = useMemo(() => {
    const m = new Map<string, Cert[]>();
    list.forEach((c) => { const k = mode === "timeline" ? c.issued.slice(0, 4) : c.issuer; m.set(k, [...(m.get(k) ?? []), c]); });
    const arr = [...m.entries()];
    return mode === "timeline" ? arr.sort((a, b) => b[0].localeCompare(a[0])) : arr.sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]));
  }, [list, mode]);

  return (
    <>
      <div className="shelf-bar">
        <div className="seg">
          <button aria-pressed={mode === "timeline"} onClick={() => setMode("timeline")}>Timeline</button>
          <button aria-pressed={mode === "issuer"} onClick={() => setMode("issuer")}>By issuer</button>
        </div>
        <button className="search-btn" onClick={() => { setSearching(!searching); setTimeout(() => input.current?.focus(), 0); }}><kbd>⌘ K</kbd> Search</button>
      </div>
      {searching && <input ref={input} className="search-input" placeholder="Search by title, issuer, domain or credential ID…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search certifications" />}
      {groups.length === 0 && <div className="empty-box">No certification matches “{q}”. Try an issuer like <b>Google</b> or a topic like <b>neural</b>.</div>}
      {groups.map(([k, items]) => (
        <section key={k} data-mm>
          <div className="year-h"><b style={mode === "issuer" ? { fontSize: 26 } : undefined}>{k}</b><span>{items.length} {items.length === 1 ? "certificate" : "certificates"}</span></div>
          <ul className="shelf">
            {items.map((c) => {
              const inner = (<>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.logo} alt="" />
                <div>
                  <h3>{c.title}</h3>
                  <div className="meta">{mode === "timeline" ? c.issuer : fmt(c.issued)} · {c.category}{c.id && <> · <span className="cid">{c.id}</span></>}</div>
                </div>
                {c.url ? <ArrowUpRight /> : <span />}
              </>);
              return <li key={c.title + c.issued}>{c.url ? <a href={c.url} target="_blank" rel="noreferrer">{inner}</a> : <div className="row">{inner}</div>}</li>;
            })}
          </ul>
        </section>
      ))}
      <noscript><Search /></noscript>
    </>
  );
}
