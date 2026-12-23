import type { Metadata } from "next";
import Head from "@/components/Head";
import { loadout } from "@/content/extra";
export const metadata: Metadata = { title: "Loadout", alternates: { canonical: "/loadout" } };
export default function LoadoutPage() {
  return (
    <div className="gutter" style={{ paddingBottom: 40 }}>
      <Head label="loadout" title="The loadout." />
      <blockquote className="quote" style={{ marginTop: 8, borderColor: "var(--accent)" }}>{loadout.quote}</blockquote>
      <section className="lo-sec" data-mm>
        <div className="lo-head"><span className="eyebrow">§01 ___</span><h2 className="glow-text">Hardware</h2></div>
        <p className="lo-sub">Workstations on the left, pockets on the right.</p>
        <div className="hw-grid" style={{ ["--laptops" as string]: loadout.hardware.length }}>
          {loadout.hardware.map((h) => (
            <a className="device" key={h.name} href={h.url} target="_blank" rel="noreferrer" aria-label={`${h.name} on apple.com`}>
              <div className="scr"><span>{h.year}</span></div>
              <div className="cap"><div><b>{h.name}</b><small>{h.note}</small></div><span className="tag">{h.os}</span></div>
            </a>
          ))}
          <div style={{ display: "flex", gap: 12 }}>
            {loadout.phones.map((p) => (
              <a key={p.name} className="phone-link" href={p.url} target="_blank" rel="noreferrer"><div className="phone">{p.os}</div><div className="phone-cap"><b className="label tiny">{p.name}</b><br /><small className="label tiny sub">{p.note}</small></div></a>
            ))}
          </div>
        </div>
      </section>
      <section className="lo-sec" data-mm>
        <div className="lo-head"><span className="eyebrow">§02 ___</span><h2 className="glow-text">Daily drivers</h2></div>
        <p className="lo-sub">On screen most of the day: editor, notebooks, terminal, AI pair.</p>
        <div className="apps">
          {loadout.drivers.map((a) => (
            <div className="app" key={a.name}>
              <span className="ltr">{a.name[0]}</span>
              <h3>{a.name}</h3>
              <span className="role">● {a.role}</span>
              <p>{a.note}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
