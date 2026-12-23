"use client";
import { useEffect, useState } from "react";
import { Sun, Moon } from "./icons";

const save = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch {} };

export function ThemeToggle() {
  const [dark, setDark] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const read = () => setDark((document.documentElement.dataset.theme ?? (mq.matches ? "dark" : "light")) === "dark");
    read();
    mq.addEventListener("change", read);
    return () => mq.removeEventListener("change", read);
  }, []);
  const flip = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    save("pg-theme", next);
    // The browser's own toolbar follows the page, not the system setting.
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => (m.content = next === "dark" ? "#130c1f" : "#edebf4"));
    setDark(!dark);
  };
  return <button className="icon-btn" onClick={flip} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}>{dark ? <Sun /> : <Moon />}</button>;
}

// Prints the resume line behind each claim. Several switches can be on a page, so they sync through an event.
export function SourcesToggle({ className = "", on: onLabel = "Hide sources", off: offLabel = "Show sources" }: { className?: string; on?: string; off?: string }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const read = () => setOn(document.documentElement.dataset.sources === "on");
    read();
    addEventListener("pg-sources", read);
    return () => removeEventListener("pg-sources", read);
  }, []);
  const flip = () => {
    const d = document.documentElement;
    if (on) delete d.dataset.sources; else d.dataset.sources = "on";
    save("pg-sources", on ? "0" : "1");
    dispatchEvent(new Event("pg-sources"));
  };
  return <button className={`src-toggle ${className}`} onClick={flip}>{on ? onLabel : offLabel}</button>;
}
