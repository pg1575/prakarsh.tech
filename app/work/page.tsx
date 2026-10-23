import type { Metadata } from "next";
import Image from "next/image";
import Head from "@/components/Head";
import { TechChips } from "@/components/tech";
import { experience } from "@/content/site";

export const metadata: Metadata = { title: "Work experience", alternates: { canonical: "/work" } };

export default function WorkPage() {
  return (
    <div className="gutter">
      <Head label="work" title="Work experience." lede="Roles + what I actually shipped at each. Newest at the top." />
      {experience.map((job) => (
        <article className="entry" key={job.company} data-mm>
          <div className="entry-side">
            <p className="label sub">{job.period}</p>
            <span className="badge-box">{job.type}</span>
            {job.current && <div className="current"><span className="sig" />Current</div>}
            {job.logo && <span className={`entry-logo${job.logoDark ? "" : " light"}`}><Image src={job.logo} alt={`${job.company} logo`} width={30} height={30} /></span>}
          </div>
          <div>
            <p className="label sub">{job.mode}</p>
            <h2 className="glow-text">{job.role}<span className="sep">·</span><span className="co">{job.company}</span></h2>
            {job.formerly ? <p className="formerly">(formerly {job.formerly})</p> : <div style={{ height: 18 }} />}
            <div className="chips lg"><TechChips items={job.tech} /></div>
            <ul className="shipped">
              {job.points.map((p) => (
                <li key={p.title}>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                  {p.tags && <div className="chips">{p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>}
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}
