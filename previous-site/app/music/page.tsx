import type { Metadata } from "next";
import Head from "@/components/Head";
import Tracklist from "@/components/Tracklist";
import { Note, ArrowUpRight } from "@/components/icons";
import playlist from "@/content/playlist.json";
export const metadata: Metadata = { title: "Music", alternates: { canonical: "/music" } };

const secs = (t: string) => t.split(":").map(Number).reduce((a, b) => a * 60 + b, 0);

export default function MusicPage() {
  const total = playlist.tracks.reduce((a, t) => a + secs(t.time || "0"), 0);
  const length = `${Math.floor(total / 3600)} hr ${Math.round((total % 3600) / 60)} min`;
  return (
    <div className="gutter" style={{ paddingBottom: 40 }}>
      <Head label="music" title="Curated chaos!" />
      <div className="shelf-bar">
        <p style={{ margin: 0 }}>On loop lately. Punjabi, Haryanvi, Bollywood, and zero skips.</p>
        <a className="search-btn" href={playlist.url} target="_blank" rel="noreferrer">Open in YouTube Music <ArrowUpRight width={11} height={11} /></a>
      </div>
      <a className="pl-head" href={playlist.url} target="_blank" rel="noreferrer">
        <span className="t"><span className="ic"><Note /></span>{playlist.name} by Prakarsh · YouTube Music</span>
        <span className="label tiny sub">{playlist.tracks.length} songs · {length}</span>
      </a>
      <Tracklist tracks={playlist.tracks} list="PLRGI32KeHAT0" />
    </div>
  );
}
