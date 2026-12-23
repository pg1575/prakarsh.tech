"use client";
import { useEffect, useMemo, useRef, useState } from "react";

type T = { title: string; artist: string; album: string; time: string; id: string; thumb: string };
const PER = 10;

function pages(cur: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const set = new Set([1, total, cur - 1, cur, cur + 1].filter((n) => n >= 1 && n <= total));
  const arr = [...set].sort((a, b) => a - b);
  const out: (number | "…")[] = [];
  arr.forEach((n, i) => { if (i && n - arr[i - 1] > 1) out.push("…"); out.push(n); });
  return out;
}

export default function Tracklist({ tracks, list }: { tracks: T[]; list: string }) {
  const total = Math.ceil(tracks.length / PER);
  const [page, setPage] = useState(1);
  const top = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const m = location.hash.match(/^#p(\d+)$/);
    if (m) setPage(Math.min(total, Math.max(1, Number(m[1]))));
  }, [total]);
  const go = (p: number) => {
    setPage(p);
    history.replaceState(null, "", p === 1 ? location.pathname : `#p${p}`);
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const rows = useMemo(() => tracks.slice((page - 1) * PER, page * PER), [tracks, page]);
  return (
    <div ref={top} style={{ scrollMarginTop: 90 }}>
      <ol className="tracks" data-mm>
        {rows.map((t, i) => (
          <li key={t.id}>
            <a className="track" href={`https://music.youtube.com/watch?v=${t.id}&list=${list}`} target="_blank" rel="noreferrer">
              <span className="n">{(page - 1) * PER + i + 1}</span>
              <span className="track-main">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="cover" src={t.thumb} alt="" loading="lazy" referrerPolicy="no-referrer" />
                <span className="track-text"><b>{t.title}</b><small>{t.artist}{t.album && t.album !== t.title ? ` · ${t.album}` : ""}</small></span>
              </span>
              <time>{t.time}</time>
            </a>
          </li>
        ))}
      </ol>
      <nav className="pager" aria-label="Playlist pages">
        <button onClick={() => go(page - 1)} disabled={page === 1} aria-label="Previous page">‹ Prev</button>
        <div className="pager-nums">
          {pages(page, total).map((p, i) => p === "…" ? <span key={`e${i}`}>…</span> : (
            <button key={p} aria-current={p === page ? "page" : undefined} onClick={() => go(p)}>{p}</button>
          ))}
        </div>
        <button onClick={() => go(page + 1)} disabled={page === total} aria-label="Next page">Next ›</button>
      </nav>
      <p className="label tiny sub" style={{ textAlign: "center", marginTop: 12 }}>
        Tracks {(page - 1) * PER + 1}–{Math.min(page * PER, tracks.length)} of {tracks.length}
      </p>
    </div>
  );
}
