import type { Metadata } from "next";
import Head from "@/components/Head";
import ResumeViewer from "@/components/ResumeViewer";
import { site } from "@/content/site";
import { Download, ArrowUpRight } from "@/components/icons";
export const metadata: Metadata = { title: "Resume", alternates: { canonical: "/resume" } };
export default function ResumePage() {
  return (
    <div className="gutter" style={{ paddingBottom: 40 }}>
      <div>
        <Head label="resume" title="Resume." lede="Every bullet point on this PDF has survived at least three rewrites and one ‘wait, is this impressive?’ moment.">
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
            <a className="btn btn-primary" href={site.resume} download="Prakarsh-Goel-Resume.pdf"><Download /> Download PDF</a>
            <a className="btn btn-secondary" href={site.resume} target="_blank" rel="noreferrer">Open in new tab <ArrowUpRight /></a>
          </div>
        </Head>
      </div>
      <ResumeViewer pages={["/images/resume-1.webp"]} />
    </div>
  );
}
