import Image from "next/image";
import Link from "next/link";
import Fracture from "@/components/Fracture";
import LabLoader from "@/components/LabLoader";
import SkillMap from "@/components/SkillMap";
import Src from "@/components/Src";
import Timeline from "@/components/Timeline";
import { SourcesToggle } from "@/components/Toggles";
import Visual from "@/components/Visual";
import { loadPosts, postDate } from "@/components/MediumFeed";
import { education, experience, projects, quote, site } from "@/content/site";

export const revalidate = 21600;

export default async function Home() {
  const posts = (await loadPosts(site.medium)).slice(0, 3);
  const job = experience[0];
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>
            <span className="sr">Prakarsh Goel builds models, then breaks them.</span>
            <span className="hero-type" aria-hidden>
              <span className="l1">Prakarsh Goel</span>
              <span className="l2">builds models,</span>
              <span className="l3">then <Fracture word="breaks" /> them.</span>
            </span>
          </h1>
          <div className="hero-foot">
            <Image src="/images/portrait.webp" alt="Prakarsh Goel" width={132} height={132} priority />
            <div>
              <p>I test reinforcement-learning environments as a QA intern at Arcfront, and study Computer Science (Data Science) at Bennett University.</p>
              <Src>Resume, Experience and Education</Src>
            </div>
            <div className="hero-cta">
              <a className="btn" href="#projects">See the projects</a>
              <Link className="btn line" href="/resume">Read my resume</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="sec wrap" id="projects" aria-labelledby="projects-h">
        <div className="sec-top">
          <h2 id="projects-h">Things I built</h2>
          <p>Two research papers under review and three projects. Every claim about my work comes from my resume or a public repository. <SourcesToggle /></p>
        </div>
        <div className="spreads">
          {projects.map((p) => (
            <article className={`spread ${p.slug}`} key={p.slug}>
              {p.shots?.[0].video
                ? <div className="spread-art"><Visual p={p} /></div>
                : <Link className="spread-art" href={`/projects/${p.slug}`} tabIndex={-1} aria-hidden><Visual p={p} /></Link>}
              <div className="spread-text">
                <p className="meta">{p.area}, {p.year}{p.status && <>. {p.status}</>}</p>
                <h3><Link href={`/projects/${p.slug}`}>{p.title}</Link></h3>
                <p>{p.line}</p>
                {p.figure && <p className="figure"><b>{p.figure.value}</b> {p.figure.label}</p>}
                <Src>{p.src}</Src>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="lab-sec" id="lab" aria-labelledby="lab-h">
        <div className="wrap">
          <div className="sec-top">
            <h2 id="lab-h">Your turn to break something</h2>
            <p>At work I push environments until they fail, then write down how to make it happen again. Try it. This pilot follows a simple hand-written rule, not my trained agent, so it will crack. Every failure can be replayed.</p>
          </div>
          <LabLoader />
        </div>
      </section>

      <section className="sec wrap" aria-labelledby="exp-h">
        <div className="sec-top">
          <h2 id="exp-h">Working while studying</h2>
          <p>Three roles alongside my degree. Right now I’m at {job.company}, testing RL environments.</p>
        </div>
        <Timeline />
        <dl className="verbs">
          {job.points.map((p) => <div key={p.lead}><dt>{p.lead}</dt><dd>{p.body}</dd></div>)}
        </dl>
        <Src>{job.src}</Src>
        <p className="more"><Link href="/work">All experience and education</Link></p>
      </section>

      <section className="sec wrap" aria-labelledby="skills-h">
        <div className="sec-top">
          <h2 id="skills-h">What I work with</h2>
          <p>Pick an underlined skill to see where I’ve used it.</p>
        </div>
        <SkillMap />
        <Src>Resume, Technical Skills. Some MindScope tools: repository README</Src>
      </section>

      {posts.length > 0 && (
        <section className="sec wrap" aria-labelledby="writing-h">
          <div className="sec-top">
            <h2 id="writing-h">Recently written</h2>
            <p>I write up what I build and test. <Link href="/blog">All posts</Link></p>
          </div>
          <ul className="recent">
            {posts.map((p) => <li key={p.link}><a href={p.link} target="_blank" rel="noreferrer"><h3>{p.title}</h3><p>{postDate(p.date)}, {p.mins} min read</p></a></li>)}
          </ul>
        </section>
      )}

      <section className="about" aria-labelledby="about-h">
        <div className="wrap about-in">
          <Image src="/images/hero.webp" alt="Prakarsh at his desk, giving two thumbs up behind an office mug" width={768} height={960} sizes="(max-width: 860px) 100vw, 40vw" />
          <div>
            <h2 id="about-h" className="sr">About</h2>
            <blockquote>{quote}</blockquote>
            <p>{education.short}, {education.school}, {education.years}. CGPA {education.cgpa}.</p>
            <Src>{education.src}</Src>
            <p className="more"><Link href="/certifications">Certifications</Link> <Link href="/off-hours">What I do off hours</Link></p>
          </div>
        </div>
      </section>
    </>
  );
}
