import type { Metadata } from "next";
import PageTop from "@/components/PageTop";
import Player from "@/components/Player";
import Tracklist from "@/components/Tracklist";
import playlist from "@/content/playlist.json";
export const metadata: Metadata = { title: "Music", description: "Prakarsh Goel’s playlist.", alternates: { canonical: "/music" } };

const secs = (t: string) => t.split(":").map(Number).reduce((a, b) => a * 60 + b, 0);

export default function MusicPage() {
  const total = playlist.tracks.reduce((a, t) => a + secs(t.time || "0"), 0);
  return (
    <>
      <PageTop title="Music">
        <p>On loop lately. Punjabi, Haryanvi, Bollywood, and zero skips. {playlist.tracks.length} songs, about {Math.round(total / 3600)} hours.</p>
        <div className="btns"><Player /><a className="btn line" href={playlist.url} target="_blank" rel="noreferrer">Open in YouTube Music</a></div>
      </PageTop>
      <div className="wrap"><Tracklist tracks={playlist.tracks} list="PLRGI32KeHAT0" /></div>
    </>
  );
}
