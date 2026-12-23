import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageTop from "@/components/PageTop";
import Player from "@/components/Player";
import playlist from "@/content/playlist.json";
export const metadata: Metadata = { title: "Off hours", description: "Photos, music and hardware.", alternates: { canonical: "/off-hours" } };
const rooms = [
  { href: "/social", title: "Photos", line: "Hills, runways and the new desk.", img: "/images/runway.webp", alt: "Prakarsh leaning on a flyover railing beside an airport runway" },
];
export default function OffHours() {
  return (
    <>
      <PageTop title="Off hours"><p>The part that isn’t on the resume.</p></PageTop>
      <div className="wrap rooms">
        {rooms.map((r) => (
          <Link href={r.href} key={r.href} className="room"><Image src={r.img} alt={r.alt} width={1000} height={1250} sizes="(max-width: 860px) 100vw, 45vw" /><b>{r.title}</b><span>{r.line}</span></Link>
        ))}
        <Link href="/music" className="room"><span className="specimen alt" aria-hidden><i>Punjabi</i><i>Haryanvi</i><i>Bollywood</i></span><b>Music</b><span>{playlist.tracks.length} tracks, zero skips.</span></Link>
        <div className="room-side"><Player /><Link href="/loadout" className="room"><b>Hardware</b><span>Two MacBooks and two phones.</span></Link><Link href="/paper-shelf" className="room"><b>Paper shelf</b><span>What I read for my capstone.</span></Link></div>
      </div>
    </>
  );
}
