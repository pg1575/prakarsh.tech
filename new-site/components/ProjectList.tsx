"use client";
import Link from "next/link";
import { useState } from "react";
import { projects } from "@/content/site";
import Src from "./Src";
import Visual from "./Visual";

// The list on the left drives the preview on the right. On small screens each project shows its own preview instead.
export default function ProjectList() {
  const [cur, setCur] = useState(projects[0].slug);
  const shown = projects.find((p) => p.slug === cur)!;
  return (
    <div className="index wrap">
      <ol>
        {projects.map((p, i) => (
          <li key={p.slug} id={p.slug} className={p.slug === cur ? "on" : undefined} onPointerEnter={(e) => e.pointerType === "mouse" && setCur(p.slug)} onFocus={() => setCur(p.slug)}>
            <Link href={`/projects/${p.slug}`}>
              <span className="index-title">{p.title}</span>
              <span className="index-line">{p.line}</span>
              <span className="index-meta">{p.kind}, {p.year}{p.status && <>. {p.status}</>}</span>
            </Link>
            <div className="index-peek" aria-hidden inert><Visual p={p} still priority={i === 0} /></div>
            <Src repo={p.repo}>{p.src}</Src>
          </li>
        ))}
      </ol>
      <div className="index-panel" aria-hidden inert><div key={cur}><Visual p={shown} still priority={cur === projects[0].slug} /></div></div>
    </div>
  );
}
