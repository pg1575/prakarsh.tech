"use client";
import { useState } from "react";
import type { SocialPost } from "@/content/extra";
import { Chat, Share, Bookmark } from "./icons";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const monthYear = (d: string) => { const [y, m] = d.split("-").map(Number); return m ? `${MONTHS[m - 1]} ${y}` : String(y); };

function Post({ p }: { p: SocialPost }) {
  const [v, setV] = useState(0);
  const [saved, setSaved] = useState(false);
  const [shared, setShared] = useState(false);
  const share = () => {
    const url = `${location.origin}/social#${p.id}`;
    (navigator.share ? navigator.share({ title: p.title, url }) : navigator.clipboard.writeText(url)).then(() => { setShared(true); setTimeout(() => setShared(false), 1400); }).catch(() => {});
  };
  return (
    <article className="post-card" id={p.id} data-mm>
      <div className="votes">
        <button className={v === 1 ? "on" : ""} onClick={() => setV(v === 1 ? 0 : 1)} aria-label="Upvote">▲</button>
        <span>{p.votes + v}</span>
        <button className={v === -1 ? "on" : ""} onClick={() => setV(v === -1 ? 0 : -1)} aria-label="Downvote">▼</button>
      </div>
      <div className="post-body">
        <div className="post-top">
          <div>
            <small><b>r/social</b> · Posted by u/pg1575 · <time dateTime={p.date}>{monthYear(p.date)}</time></small>
            <h2>{p.title}</h2>
            <p>{p.body}</p>
          </div>
          <span className="pin-mini" aria-hidden />
        </div>
        <div className={`gallery-grid${p.images.length === 1 ? " one" : ""}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {p.images.map((im) => <img key={im.src} src={im.src} alt={im.alt} loading="lazy" />)}
        </div>
        <div className="post-actions">
          <a href="https://www.linkedin.com/in/prakarshgoel1575/" target="_blank" rel="noreferrer" style={{ display: "inline-flex", gap: 6, alignItems: "center" }}><Chat width={12} height={12} /> Say hi on LinkedIn</a>
          <button onClick={share} style={{ background: "none", border: 0, display: "inline-flex", gap: 6, alignItems: "center", font: "inherit", color: "inherit", textTransform: "inherit", letterSpacing: "inherit" }}><Share width={12} height={12} /> {shared ? "Link copied" : "Share"}</button>
          <button onClick={() => setSaved(!saved)} style={{ background: "none", border: 0, display: "inline-flex", gap: 6, alignItems: "center", font: "inherit", color: saved ? "var(--accent)" : "inherit", textTransform: "inherit", letterSpacing: "inherit" }}><Bookmark width={12} height={12} /> {saved ? "Saved" : "Save"}</button>
        </div>
      </div>
    </article>
  );
}

export default function Feed({ posts }: { posts: SocialPost[] }) {
  const [sort, setSort] = useState<"hot" | "new" | "top">("hot");
  const list = sort === "top" ? [...posts].sort((a, b) => b.votes - a.votes) : sort === "new" ? [...posts].sort((a, b) => b.date.localeCompare(a.date)) : posts;
  return (
    <>
      <div className="sorts">
        {(["hot", "new", "top"] as const).map((s) => (
          <button key={s} onClick={() => setSort(s)} className="tag" style={sort === s ? { background: "var(--accent)", borderColor: "var(--accent)", color: "#fff" } : { background: "transparent" }}>{s === "hot" ? "● Hot" : s}</button>
        ))}
      </div>
      <div className="feed">{list.map((p) => <Post key={p.id} p={p} />)}</div>
    </>
  );
}
