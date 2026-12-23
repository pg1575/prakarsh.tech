import Image from "next/image";
import PageTop from "@/components/PageTop";
import { site } from "@/content/site";
import { Download } from "@/components/icons";
import { meta } from "@/lib/meta";
export const metadata = meta("/resume", "Resume", "Prakarsh Goel’s one-page resume, to read or download as a PDF.");
export default function ResumePage() {
  return (
    <>
      <PageTop title="Resume">
        <p>One page, and the source for what this site says about my work.</p>
        <p className="btns"><a className="btn" href={site.resume} download="Prakarsh-Goel-Resume.pdf"><Download /> Download PDF</a> <a className="btn line" href={site.resume} target="_blank" rel="noreferrer">Open in a new tab</a></p>
        <p className="aside">The same facts are also in a <a href="/llms.txt">plain-text version</a>.</p>
      </PageTop>
      <div className="wrap paper"><a href={site.resume} target="_blank" rel="noreferrer"><Image src="/images/resume-1.webp" alt="Preview of the resume. Open the PDF for selectable text." width={1275} height={1650} sizes="(max-width: 900px) 100vw, 860px" priority /></a></div>
    </>
  );
}
