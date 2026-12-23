import type { Metadata } from "next";
import Link from "next/link";
import PageTop from "@/components/PageTop";
import Src from "@/components/Src";
import Visual from "@/components/Visual";
import { projects } from "@/content/site";

export const metadata: Metadata = { title: "Projects", description: "Reinforcement learning, SMS scam detection, student well-being analytics, groundwater forecasting and voice automation.", alternates: { canonical: "/projects" } };

export default function ProjectsPage() {
  return (
    <>
      <PageTop title="Projects"><p>Two research papers under review and three projects, with what each one does and which part was mine.</p></PageTop>
      <ol className="index wrap">
        {projects.map((p) => (
          <li key={p.slug} id={p.slug}>
            <Link href={`/projects/${p.slug}`}>
              <span className="index-title">{p.title}</span>
              <span className="index-line">{p.line}</span>
              <span className="index-meta">{p.kind}, {p.year}{p.status && <><br />{p.status}</>}</span>
            </Link>
            <div className="index-peek" aria-hidden inert><Visual p={p} still /></div>
            <Src>{p.src}</Src>
          </li>
        ))}
      </ol>
    </>
  );
}
