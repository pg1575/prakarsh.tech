import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Head from "@/components/Head";
import { TechChips } from "@/components/tech";
import { experience, site } from "@/content/site";

export const metadata: Metadata = { title: "Work experience", alternates: { canonical: "/work" } };

export default function WorkPage() {
  const edu = site.education;
  return (
    <div className="gutter">
      <Head label="work" title="Work experience." lede="Roles + what I actually shipped at each. Newest at the top, education at the bottom." />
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

      <article className="entry" id="education" data-mm>
        <div className="entry-side">
          <p className="label sub">{edu.years}</p>
          <span className="badge-box">Education</span>
          <div className="current"><span className="sig" />{edu.status}</div>
          <span className="entry-logo"><Image src={edu.logo} alt={`${edu.school} logo`} width={30} height={30} /></span>
        </div>
        <div>
          <p className="label sub">{edu.place}</p>
          <h2 className="glow-text">{edu.degree}<span className="sep">·</span><span className="co">{edu.school}</span></h2>
          <p className="entry-note">Capstone + key coursework</p>
          <ul className="shipped">
            <li>
              <h3>Capstone · {edu.capstone.name}</h3>
              <p>{edu.capstone.note} <Link className="acc" href={edu.capstone.href}>See the project →</Link></p>
            </li>
            {edu.coursework.map((g) => (
              <li key={g.group}>
                <h3>{g.group}</h3>
                <ul className="chips">
                  {g.courses.map((c) => (
                    <li className="chip" key={c}>{edu.current.includes(c) && <span className="sig" aria-label="This semester" />}{c}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <p className="label tiny sub edu-legend"><span className="sig" aria-hidden />This semester</p>
        </div>
      </article>
    </div>
  );
}
