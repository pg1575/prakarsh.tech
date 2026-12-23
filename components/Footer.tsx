import Link from "next/link";
import { site, links } from "@/content/site";
import Clock from "./Clock";
import Fracture from "./Fracture";
import CopyEmail from "./CopyEmail";
import Visits from "./Visits";
import Src from "./Src";

export default function Footer() {
  return (
    <footer>
      <section className="contact" id="contact" aria-labelledby="contact-h">
        <div className="wrap">
          <h2 id="contact-h"><span className="sr">Got something worth breaking?</span><span aria-hidden>Got something<br />worth <Fracture word="breaking?" /></span></h2>
          <a className="contact-mail" href={`mailto:${site.email}`}>{site.email.split("@")[0]}<wbr />@{site.email.split("@")[1]}</a>
          <div className="contact-row">
            <CopyEmail value={site.email} />
            <a className="btn line" href={links.linkedin.href} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn line" href={links.github.href} target="_blank" rel="noreferrer">GitHub</a>
            <p><Clock /></p>
          </div>
          <Src>Resume, header</Src>
        </div>
      </section>
      <div className="foot">
        <div className="wrap foot-in">
          <div><h3>Work</h3><ul>
            <li><Link href="/projects">Projects</Link></li><li><Link href="/work">Experience</Link></li><li><Link href="/certifications">Certifications</Link></li><li><Link href="/resume">Resume</Link></li>
          </ul></div>
          <div><h3>Reading and writing</h3><ul>
            <li><Link href="/blog">Writing</Link></li><li><Link href="/paper-shelf">Paper shelf</Link></li>
          </ul></div>
          <div><h3>Off hours</h3><ul>
            <li><Link href="/social">Photos</Link></li><li><Link href="/music">Music</Link></li><li><Link href="/loadout">Hardware</Link></li>
          </ul></div>
          <div><h3>Elsewhere</h3><ul>
            {links.others.map((l) => <li key={l.name}><a href={l.href} target="_blank" rel="noreferrer">{l.name}</a></li>)}
          </ul></div>
          <div className="foot-end"><p>© {new Date().getFullYear()} {site.name}</p><Visits /><a href="/llms.txt">Plain-text version</a></div>
        </div>
      </div>
    </footer>
  );
}
