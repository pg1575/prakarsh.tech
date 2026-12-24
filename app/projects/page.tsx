import type { Metadata } from "next";
import Head from "@/components/Head";
import ProjectIndex from "@/components/ProjectIndex";
import { TechChips } from "@/components/tech";
import { FlappyArt, VoiceArt, ScamArt, WaterArt } from "@/components/ProjectArt";
import { GitHub, ArrowUpRight } from "@/components/icons";
import { work } from "@/content/site";

export const metadata: Metadata = { title: "Projects", alternates: { canonical: "/projects" } };
const art: Record<string, React.ReactNode> = { "scamshield-ai": <ScamArt />, "groundwater-forecasting": <WaterArt />, "flappybird-rl": <FlappyArt />, "virtual-assistant": <VoiceArt /> };
const cat: Record<string, string> = { "mood-reliability": "Statistics · AI agents", mindscope: "Web app · Data analytics", "scamshield-ai": "NLP · Security", "groundwater-forecasting": "Time series · Climate", "flappybird-rl": "Reinforcement learning", "virtual-assistant": "Automation · Voice", "boston-housing": "Statistics · Data analysis" };

export default function ProjectsPage() {
  return (
    <div className="gutter">
      <Head label="projects" title="A collection of things I’ve built." />
      <div className="proj-layout" style={{ paddingBottom: 40 }}>
        <ProjectIndex items={work.map((w) => ({ id: w.slug, title: w.title }))} />
        <div className="proj-list">
          {work.map((w) => (
            <article className="proj" id={w.slug} key={w.slug} data-mm>
              <div className="window">
                <div className="window-bar"><i /><i /><i /><span>{w.slug}</span></div>
                <div className="window-body">{w.media?.[0] ? (w.demo ? <a className="to-demo" href={w.demo} target="_blank" rel="noreferrer"><img src={w.media[0].src} alt={w.media[0].alt} /></a> : <img src={w.media[0].src} alt={w.media[0].alt} />) : art[w.slug]}</div>
              </div>
              <p className="label sub">{cat[w.slug]} · {w.year}{w.status && <> · <span className="review">{w.status}</span></>}</p>
              <h2>{w.title}</h2>
              <p>{w.summary}</p>
              {w.metrics && (
                <div className="metrics">{w.metrics.map((m) => <div className="metric" key={m.label}><b>{m.value}</b><span>{m.label}</span></div>)}</div>
              )}
              <div className="chips lg"><TechChips items={w.stack} /></div>
              {w.sections.map((s) => (
                <div key={s.heading} style={{ marginTop: 16 }}>
                  <p className="label sub" style={{ marginBottom: 6 }}>{s.heading}</p>
                  {s.body.map((b) => <p key={b} style={{ marginBottom: 8 }}>{b}</p>)}
                </div>
              ))}
              <div className="proj-links">
                {w.demo && <a className="chip demo" href={w.demo} target="_blank" rel="noreferrer"><ArrowUpRight /> Live demo</a>}
                {w.repo ? <a className="chip" href={w.repo} target="_blank" rel="noreferrer"><GitHub /> Source code</a> : <span className="chip" style={{ color: "var(--fg-subtle)" }}><GitHub /> Source · coming soon</span>}
                {w.paper && <a className="chip" href={w.paper} target="_blank" rel="noreferrer"><ArrowUpRight /> Paper</a>}
                {w.advisor && <span className="chip" style={{ color: "var(--fg-subtle)" }}>With {w.advisor}</span>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
