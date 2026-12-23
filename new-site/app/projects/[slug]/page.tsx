import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Loop from "@/components/Loop";
import PostList from "@/components/PostList";
import Src from "@/components/Src";
import Visual from "@/components/Visual";
import { knownPosts } from "@/content/posts";
import { projects, site } from "@/content/site";
import { meta } from "@/lib/meta";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const q = projects.find((x) => x.slug === slug);
  if (!q) return {};
  return meta(`/projects/${q.slug}`, q.title, q.line, { url: `/projects/${q.slug}/opengraph-image`, alt: `${q.title}, by Prakarsh Goel` });
}

export default async function ProjectPage({ params }: P) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i], next = projects[(i + 1) % projects.length];
  const written = knownPosts.filter((x) => x.project === p.slug);
  const ld = { "@context": "https://schema.org", "@type": p.repo ? "SoftwareSourceCode" : "CreativeWork", name: p.fullTitle ?? p.title, description: p.line, url: `${site.url}/projects/${p.slug}`, author: { "@type": "Person", name: site.name, url: site.url }, dateCreated: p.year, ...(p.repo && { codeRepository: p.repo }) };
  const crumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Projects", item: `${site.url}/projects` },
    { "@type": "ListItem", position: 2, name: p.title, item: `${site.url}/projects/${p.slug}` },
  ] };
  return (
    <article className="case">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([ld, crumbs]) }} />
      <header className="case-top">
        <div className="wrap">
          <p className="crumb"><Link href="/projects">Projects</Link></p>
          <h1>{p.title}</h1>
          <p className="case-line">{p.line}</p>
          <dl className="facts">
            <div><dt>Role</dt><dd>{p.role}</dd></div>
            <div><dt>Year</dt><dd>{p.year}</dd></div>
            {p.status && <div><dt>Status</dt><dd>{p.status}</dd></div>}
            <div><dt>Built with</dt><dd>{p.stack.join(", ")}</dd></div>
          </dl>
          {p.repo && <a className="btn" href={p.repo} target="_blank" rel="noreferrer">View the code on GitHub</a>}
        </div>
      </header>
      <div className="wrap case-art"><Visual p={p} priority />{p.shots?.[0] && <p className="cap">{p.shots[0].caption}</p>}</div>
      {p.results && (
        <section className="wrap results" aria-label="Results">
          <dl>{p.results.map((r) => <div key={r.label}><dt>{r.value}</dt><dd>{r.label}</dd></div>)}</dl>
          <Src repo={p.repo}>{p.src}</Src>
        </section>
      )}
      <div className="wrap case-body">
        {p.sections.map((s) => (
          <section key={s.heading}><h2>{s.heading}</h2><div>{s.body.map((b) => <p key={b}>{b}</p>)}<Src repo={p.repo}>{s.src}</Src></div></section>
        ))}
      </div>
      {p.slug === "flappybird-rl" && <p className="wrap more"><Link href="/#lab">Try breaking a smaller version on the home page</Link></p>}
      {p.slug === "mindscope" && <p className="wrap more"><Link href="/paper-shelf">The papers I read for this project</Link></p>}
      {p.shots && p.shots.length > 1 && (
        <section className="wrap shots" aria-label="Screenshots">
          {p.shots.slice(1).map((s) => (
            <figure key={s.src} className={s.h > s.w ? "tall" : ""}>
              {s.video ? <Loop src={s.video} poster={s.src} alt={s.alt} w={s.w} h={s.h} /> : <Image src={s.src} alt={s.alt} width={s.w} height={s.h} sizes="(max-width: 860px) 100vw, 50vw" />}
              <figcaption>{s.caption}</figcaption>
            </figure>
          ))}
        </section>
      )}
      {written.length > 0 && (
        <section className="wrap written" aria-labelledby="written-h"><h2 id="written-h">I wrote about this</h2><PostList posts={written} /></section>
      )}
      <nav className="next" aria-label="Next project"><Link className="wrap" href={`/projects/${next.slug}`}><span>Next</span><b>{next.title}</b></Link></nav>
    </article>
  );
}
