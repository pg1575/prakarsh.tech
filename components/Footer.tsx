"use client";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { marquee, map } from "@/content/extra";

const WMO: Record<number, string> = { 0: "Clear", 1: "Mostly clear", 2: "Partly cloudy", 3: "Overcast", 45: "Fog", 48: "Fog", 51: "Drizzle", 53: "Drizzle", 55: "Drizzle", 61: "Rain", 63: "Rain", 65: "Heavy rain", 80: "Showers", 81: "Showers", 82: "Heavy showers", 95: "Thunderstorm" };
const ord = (n: number) => { const s = ["th", "st", "nd", "rd"], v = n % 100; return n.toLocaleString("en-IN") + (s[(v - 20) % 10] || s[v] || s[0]); };

export default function Footer() {
  const [now, setNow] = useState<Date | null>(null);
  const [wx, setWx] = useState<string | null>(null);
  const [bat, setBat] = useState<number | null>(null);
  const [visits, setVisits] = useState<number | null>(null);
  const [agent, setAgent] = useState(false);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${map.lat}&longitude=${map.lon}&current=temperature_2m,weather_code`)
      .then((r) => r.json()).then((j) => setWx(`${Math.round(j.current.temperature_2m)}°C · ${WMO[j.current.weather_code] ?? "—"}`)).catch(() => {});
    (navigator as unknown as { getBattery?: () => Promise<{ level: number }> }).getBattery?.().then((b) => setBat(Math.round(b.level * 100))).catch(() => {});
    let first = false;
    try { first = !sessionStorage.getItem("pg-counted"); sessionStorage.setItem("pg-counted", "1"); } catch {}
    fetch("/api/visits", { method: first ? "POST" : "GET" }).then((r) => r.json()).then((j) => j.count && setVisits(j.count)).catch(() => {});
    try { if (localStorage.getItem("pg-agent") === "1") { setAgent(true); document.body.classList.add("agent-mode"); } } catch {}
    return () => clearInterval(id);
  }, []);

  const toggleAgent = () => {
    const next = !agent; setAgent(next);
    document.body.classList.toggle("agent-mode", next);
    try { localStorage.setItem("pg-agent", next ? "1" : "0"); } catch {}
  };

  const tz = site.location.timezone;
  const date = now ? new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "2-digit", month: "short", year: "numeric", timeZone: tz }).format(now).replace(/,/g, "").replace(/^(\w+) /, "$1 · ") : "—";
  const time = now ? new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, timeZone: tz }).format(now) : "--:--:--";

  return (
    <footer style={{ position: "relative", zIndex: 1 }}>
      <div className="marquee not-agent" aria-hidden>
        <div className="marquee-track">
          {[...marquee, ...marquee].map((m, i) => <span key={i}>{m}</span>)}
        </div>
      </div>
      <div className="gutter foot">
        <div className="foot-meta">
          <div>{date} · <b>{time} IST</b></div>
          <div>{map.label}</div>
          <div>{wx ?? "Fetching weather"}{bat !== null && <> · <span className="acc">⚡</span><b>{bat}%</b></>}</div>
        </div>
        <div className="foot-row">
          <span>© {now ? now.getFullYear() : "2026"} {site.name}.</span>
          <span>
            {visits ? <>You’re the <span className="acc">{ord(visits)}</span> visitor.</> : <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>}
            <button className="agent-btn" onClick={toggleAgent} aria-pressed={agent}>{agent ? "Human view" : "Agent view"}</button>
          </span>
        </div>
      </div>
    </footer>
  );
}
