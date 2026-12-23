"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Instagram, Play, Pause, Mute, Volume } from "./icons";
import { nowPlaying } from "@/content/extra";
import { socials } from "@/content/site";

export const navLinks = [
  { href: "/work", label: "Work" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/paper-shelf", label: "Paper-shelf" },
  { href: "/certifications", label: "Certs" },
  { href: "/social", label: "Social" },
  { href: "/music", label: "Music" },
  { href: "/loadout", label: "Loadout" },
];

function Player() {
  const [on, setOn] = useState(false);
  const [muted, setMuted] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  if (!nowPlaying) return null;
  const np = nowPlaying;
  const toggle = () => {
    const a = audio.current;
    const fallback = () => window.open(np.link, "_blank", "noopener");
    if (!a) { fallback(); return; }
    if (a.paused) { a.play().then(() => setOn(true)).catch(fallback); } else { a.pause(); setOn(false); }
  };
  return (
    <div className={`player${on ? " playing" : ""}`}>
      {nowPlaying.src && <audio ref={audio} src={nowPlaying.src} loop muted={muted} preload="none" />}
      <button onClick={toggle} aria-label={on ? "Pause" : "Play"}>{on ? <Pause /> : <Play />}</button>
      <span className="eq" aria-hidden><i /><i /><i /><i /><i /></span>
      <span className="player-meta"><b>{nowPlaying.title}</b><small>{nowPlaying.artist}</small></span>
      {nowPlaying.src && <button onClick={() => setMuted(!muted)} aria-label={muted ? "Unmute" : "Mute"}>{muted ? <Mute /> : <Volume />}</button>}
    </div>
  );
}

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const ig = socials.secondary.find((s) => s.name === "Instagram")!;
  return (
    <header className="nav">
      <div className="gutter nav-in">
        <Link href="/" className="logo" aria-label="Prakarsh Goel, home">pg<i aria-hidden /></Link>
        <nav aria-label="Main" style={{ flex: 1, display: "flex" }}>
          <ul className={`nav-links${open ? " open" : ""}`}>
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={path.startsWith(l.href) ? "page" : undefined}>
                  <span className="arr" aria-hidden>→</span>{l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav-right">
          <Player />
          <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? "Close" : "Menu"}</button>
          <a className="btn-plus-square" href={ig.href} target="_blank" rel="noreferrer" aria-label="Instagram @pg_1575"><Instagram /></a>
        </div>
      </div>
    </header>
  );
}
