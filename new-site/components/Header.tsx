"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { SourcesToggle, ThemeToggle } from "./Toggles";

const nav = [
  { href: "/projects", label: "Projects" },
  { href: "/work", label: "Experience" },
  { href: "/blog", label: "Writing" },
  { href: "/resume", label: "Resume" },
  { href: "/off-hours", label: "Off hours" },
];
const offHours = ["/off-hours", "/social", "/music", "/loadout"];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => setOpen(false), [path]);

  // While the menu is open: lock scroll, move focus in, keep Tab inside, close on Escape or on resize to desktop.
  useEffect(() => {
    if (!open) return;
    const main = [document.getElementById("main"), document.querySelector("footer")];
    main.forEach((m) => m?.setAttribute("inert", ""));
    document.body.style.overflow = "hidden";
    panel.current?.querySelector("a")?.focus();
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    const mq = matchMedia("(min-width: 58.8125em)");
    const wide = () => mq.matches && setOpen(false);
    addEventListener("keydown", key);
    mq.addEventListener("change", wide);
    return () => {
      main.forEach((m) => m?.removeAttribute("inert"));
      document.body.style.overflow = "";
      removeEventListener("keydown", key);
      mq.removeEventListener("change", wide);
    };
  }, [open]);

  const current = (href: string) => (href === "/off-hours" ? offHours.includes(path) : path === href || path.startsWith(`${href}/`)) ? "page" as const : undefined;

  return (
    <header className="top">
      <div className="wrap top-in">
        <Link href="/" className="mark">{site.name}</Link>
        <nav className="top-nav" aria-label="Main">
          <ul>{nav.map((l) => <li key={l.href}><Link href={l.href} aria-current={current(l.href)}>{l.label}</Link></li>)}</ul>
        </nav>
        <div className="top-end">
          <SourcesToggle className="wide-only" />
          <ThemeToggle />
          <a className="btn small wide-only" href={`mailto:${site.email}`}>Email me</a>
          <button ref={btn} className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu">{open ? "Close" : "Menu"}</button>
        </div>
      </div>
      <div id="menu" ref={panel} className="menu" hidden={!open}>
        <nav aria-label="Menu">
          <ul>{nav.map((l) => <li key={l.href}><Link href={l.href} aria-current={current(l.href)} onClick={() => setOpen(false)}>{l.label}</Link></li>)}</ul>
        </nav>
        <div className="menu-end"><a className="btn" href={`mailto:${site.email}`}>Email me</a><SourcesToggle /></div>
      </div>
    </header>
  );
}
