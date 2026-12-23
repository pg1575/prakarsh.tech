"use client";
import Link from "next/link";
import { useState } from "react";
import { experience, projects, skills } from "@/content/site";

const place = (id: string) => {
  const j = experience.find((x) => x.id === id);
  if (j) return { href: `/work#${id}`, name: j.company, note: j.role };
  const p = projects.find((x) => x.slug === id)!;
  return { href: `/projects/${id}`, name: p.title, note: p.area };
};

// Skills as running text. The ones the resume shows in use can be opened to see where.
export default function SkillMap() {
  const [sel, setSel] = useState("Python");
  const cur = skills.flatMap((g) => g.items).find((s) => s.name === sel)!;
  return (
    <div className="skills">
      <div className="skills-list">
        {skills.map((g) => (
          <div className="skills-group" key={g.group}>
            <h3>{g.group}</h3>
            <ul>{g.items.map((s) => (
              <li key={s.name}>{s.where ? <button aria-pressed={sel === s.name} onClick={() => setSel(s.name)}>{s.name}</button> : <span>{s.name}</span>}</li>
            ))}</ul>
          </div>
        ))}
      </div>
      <div className="skills-where" aria-live="polite">
        <h3>Where I’ve used {cur.name}</h3>
        <ul>{cur.where!.map(place).map((w) => <li key={w.href}><Link href={w.href}><b>{w.name}</b><span>{w.note}</span></Link></li>)}</ul>
      </div>
    </div>
  );
}
