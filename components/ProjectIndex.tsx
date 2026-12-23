"use client";
import { useEffect, useState } from "react";
export default function ProjectIndex({ items }: { items: { id: string; title: string }[] }) {
  const [on, setOn] = useState(items[0]?.id);
  useEffect(() => {
    const f = () => {
      let cur = items[0]?.id;
      items.forEach((i) => { const el = document.getElementById(i.id); if (el && el.getBoundingClientRect().top < innerHeight * 0.4) cur = i.id; });
      setOn(cur);
    };
    f(); addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, [items]);
  return (
    <nav className="proj-index" aria-label="Projects index">
      <p className="label sub">Index</p>
      {items.map((i) => <a key={i.id} href={`#${i.id}`} className={on === i.id ? "on" : ""}>{i.title}</a>)}
    </nav>
  );
}
