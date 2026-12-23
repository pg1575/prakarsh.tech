import Image from "next/image";
import Link from "next/link";
import { site, socials, stack } from "@/content/site";
import { hero, quote, nowPlaying, leetcode } from "@/content/extra";
import LeetCode from "@/components/LeetCode";
import { certs } from "@/content/certs";
import { ArrowUpRight, Mail, Phone, Pin, Doc, Clip } from "@/components/icons";
import CopyBtn from "@/components/Copy";
import MapCard from "@/components/MapCard";
import GitHubHeatmap, { contributionTotal } from "@/components/GitHubHeatmap";

export const revalidate = 21600;

const Rail = () => <div className="rail" aria-hidden><i /></div>;

export default async function Home() {
  const total = await contributionTotal(site.github);
  const all = [...socials.primary, ...socials.secondary];
  const elsewhere = ["LinkedIn", "GitHub", "Instagram", "Medium"].map((n) => all.find((s) => s.name === n)!).filter(Boolean);
  const issuers = new Set(certs.map((c) => c.issuer)).size;
  const topIssuers = ["DeepLearning.AI", "Johns Hopkins University", "Google", "IBM"].map((n) => ({ n, c: certs.filter((x) => x.issuer === n).length }));

  const agentMd = `# ${site.name}

**Role:** ${hero.role}
**Location:** ${site.location.city}
**Status:** QA Intern at Arcfront (formerly Evaratus, Scaler AI Labs)
**Education:** ${site.education.degree}, ${site.education.school} (${site.education.years})

## Current focus
${site.focus.map((f) => `- ${f}`).join("\n")}

## Contact
- Email: ${site.contact.email}
- WhatsApp: ${site.contact.whatsapp}

## Index
- [Work](${site.url}/work)
- [Education](${site.url}/work#education)
- [Projects](${site.url}/projects)
- [Paper shelf](${site.url}/paper-shelf)
- [Certifications](${site.url}/certifications)
- [LeetCode](https://leetcode.com/u/${leetcode.user}/)
- [Blog](${site.url}/blog)
- [Resume](${site.url}/resume)`;

  return (
    <div className="gutter">
      <div className="agent"><pre>{agentMd}</pre></div>

      {/* hero */}
      <section className="hero not-agent" data-mm>
        <p className="hola glow-acc">hola &nbsp;·&nbsp; i’m ◢</p>
        <div className="hero-grid">
          <div className="avatar">
            <Image src="/images/portrait.webp" alt="Prakarsh Goel" width={160} height={160} priority />
          </div>

          <div>
            <p className="label">{hero.role}</p>
            <h1 className="glow-text">{hero.name[0]}<br />{hero.name[1]}</h1>
            {hero.lines.map((l) => <p className="body" key={l}>{l}</p>)}
            <p className="body">
              {hero.accentLine[0]}<span className="acc">{hero.accentLine[1]}</span>{hero.accentLine[2]}
              <br />{hero.extraLine} <span className="hand" style={{ fontSize: 22 }}>{hero.extraHand}</span>
            </p>
            <p className="hand-line">
              {hero.handLine}
              <Image src={site.education.logo} alt="Bennett University" width={30} height={30} />
            </p>
            <div className="pills">
              {hero.pills.map((p) => (
                <span className="pill-sm" key={p.text}>{p.kind === "signal" ? <span className="sig" /> : <Pin />}{p.text}</span>
              ))}
            </div>
          </div>

          <div className="focus-col">
            <div className="focus-card">
              <Clip className="clip" />
              <p className="label">Current focus</p>
              <ul>{site.focus.map((f) => <li key={f}>{f}</li>)}</ul>
            </div>
            <div className="copy-row">
              <span className="ic"><Mail /></span>
              <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
              <CopyBtn value={site.contact.email} label="email" />
            </div>
            <div className="copy-row">
              <span className="ic"><Phone /></span>
              <a href={site.contact.whatsappLink} target="_blank" rel="noreferrer">{site.contact.whatsapp} <span style={{ color: "var(--fg-subtle)" }}>(WhatsApp)</span></a>
              <CopyBtn value={site.contact.whatsapp.replace(/\s/g, "")} label="WhatsApp number" />
            </div>
          </div>
        </div>
      </section>

      {/* §01 status */}
      <section className="sec not-agent" data-mm>
        <div className="sec-head"><div><p className="eyebrow">§01 · status</p><h2 className="glow-text">Where, what, who.</h2></div></div>
        <div className="status">
          <MapCard />

          <div className="card pad" style={{ minHeight: 336 }}>
            <p className="label tiny sub">{nowPlaying ? "On loop" : "Right now"}</p>
            <div className="np-row live"><span className="dot" /><span className="label">{nowPlaying ? "Now playing" : "Building · Arcfront"}</span></div>
            <p className="np-title">{nowPlaying ? nowPlaying.title : "RL environments"}</p>
            <p className="np-artist" style={{ margin: 0 }}>{nowPlaying ? nowPlaying.artist : "Validating tasks, hunting edge cases"}</p>
            <div className="np-bars" aria-hidden>{Array.from({ length: 12 }).map((_, i) => <i key={i} style={{ animationDelay: `${i * 0.11}s` }} />)}</div>
          </div>

          <div className="card pad">
            <p className="label tiny sub">Find me elsewhere</p>
            <div className="elsewhere">
              {elsewhere.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noreferrer">
                  <span><small>{s.name}</small><b>{s.handle.startsWith("@") ? s.handle : `@${s.handle}`}</b></span>
                  <ArrowUpRight />
                </a>
              ))}
            </div>
            <Link href="/resume" className="resume-mini">
              <Clip className="clip" />
              <Doc className="doc" />
              <span><b>RESUME</b><small>PDF · open in tab</small></span>
              <ArrowUpRight className="go" />
            </Link>
          </div>
        </div>
        <blockquote className="quote">{quote}</blockquote>
      </section>

      <Rail />

      {/* §02 stack */}
      <section className="sec not-agent" data-mm>
        <div className="sec-head">
          <div><p className="eyebrow">§02 · stack</p><h2 className="glow-text">What I reach for.</h2></div>
          <p className="aside">A snapshot of my employability as of this morning. Tomorrow’s snapshot is still training.</p>
        </div>
        <div className="stack">
          {stack.map((g) => (
            <div className="card" key={g.group}>
              <h3>{g.group}<span>{g.items.length}</span></h3>
              <p>{g.note}</p>
              <ul className="chips">{g.items.map((t) => <li className="chip" key={t}>{t}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      {/* §03 git */}
      <section className="sec not-agent" data-mm>
        <div className="sec-head"><div><p className="eyebrow">§03 · git activity</p><h2 className="glow-text">{total !== null ? `${total} contributions this year` : "Commit history"}</h2></div></div>
        <GitHubHeatmap user={site.github} />
      </section>

      <Rail />

      {/* §04 coding profile */}
      <section className="sec not-agent" data-mm>
        <LeetCode user={leetcode.user} />
      </section>

      <Rail />

      {/* §05 credentials */}
      <section className="sec not-agent" data-mm>
        <div className="sec-head">
          <div>
            <p className="eyebrow">§05 · credentials</p>
            <h2 className="glow-text">{certs.length} certifications <small>- across {issuers} issuers</small></h2>
          </div>
          <Link href="/certifications" className="label" style={{ color: "var(--fg-muted)" }}>Full shelf ↗</Link>
        </div>
        <div className="creds-line">
          {topIssuers.map((t) => <Link key={t.n} href="/certifications">{t.n}<b>{t.c}</b> ↗</Link>)}
        </div>
      </section>

    </div>
  );
}
