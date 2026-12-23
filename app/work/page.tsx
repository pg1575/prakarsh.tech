import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import GitHubHeatmap from "@/components/GitHubHeatmap";
import LeetCode from "@/components/LeetCode";
import PageTop from "@/components/PageTop";
import Src from "@/components/Src";
import Timeline from "@/components/Timeline";
import { education, experience, site } from "@/content/site";

export const metadata: Metadata = { title: "Experience", description: "QA intern on reinforcement learning at Arcfront. Finance operations at Climetrix. Managed Network Expert at Chegg. B.Tech at Bennett University.", alternates: { canonical: "/work" } };
export const revalidate = 21600;

export default function WorkPage() {
  return (
    <>
      <PageTop title="Experience"><p>What I’ve done, when, and how it overlapped.</p></PageTop>
      <div className="wrap"><Timeline /></div>
      <div className="wrap jobs">
        {experience.map((j) => (
          <article className="job" id={j.id} key={j.id}>
            <div className="job-when"><p>{j.period}</p><p>{j.mode}</p></div>
            <div>
              <h2>{j.logo && <Image src={j.logo} alt="" width={44} height={44} className={j.logoDark ? "logo dark" : "logo"} />}{j.company}{j.formerly && <small>{j.formerly}</small>}</h2>
              <p className="job-role">{j.role}</p>
              <ul>{j.points.map((p) => <li key={p.lead}><b>{p.lead}</b> {p.body}</li>)}</ul>
              <Src>{j.src}</Src>
            </div>
          </article>
        ))}
        <article className="job" id="education">
          <div className="job-when"><p>{education.years}</p><p>{education.place}</p></div>
          <div>
            <h2><Image src={education.logo} alt="" width={44} height={44} className="logo" />{education.school}</h2>
            <p className="job-role">{education.degree}</p>
            <ul>
              <li><b>CGPA</b> {education.cgpa}</li>
              <li><b>Coursework</b> {education.coursework.join(", ")}</li>
              <li><b>Capstone</b> <Link href="/projects/mindscope">MindScope</Link></li>
            </ul>
            <Src>{education.src}</Src>
            <p className="more"><Link href="/certifications">Certifications</Link></p>
          </div>
        </article>
      </div>
      <section className="wrap sec practice" aria-labelledby="practice-h">
        <div className="sec-top"><h2 id="practice-h">Practice, day by day</h2><p>Live from GitHub and LeetCode.</p></div>
        <GitHubHeatmap user={site.github} />
        <LeetCode user={site.leetcode} />
      </section>
    </>
  );
}
