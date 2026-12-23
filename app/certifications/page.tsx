import type { Metadata } from "next";
import CertShelf from "@/components/CertShelf";
import PageTop from "@/components/PageTop";
import Src from "@/components/Src";
import { certs } from "@/content/certs";
import { resumeCertIds } from "@/content/site";
export const metadata: Metadata = { title: "Certifications", description: "Certifications in neural networks, CUDA C++ and statistics, with links to verify them.", alternates: { canonical: "/certifications" } };
export default function CertificationsPage() {
  const sorted = [...certs].sort((a, b) => b.issued.localeCompare(a.issued));
  const top = resumeCertIds.map((id) => certs.find((c) => c.id === id)!);
  return (
    <>
      <PageTop title="Certifications"><p>Six are on my resume. The rest are below, and nearly all of them link to the issuer’s own verification page.</p></PageTop>
      <section className="wrap" aria-labelledby="top-certs">
        <h2 id="top-certs" className="sr">On my resume</h2>
        <ul className="certs">{top.map((c) => <li key={c.id}><a href={c.url} target="_blank" rel="noreferrer"><span>{c.issuer}</span><b>{c.title}</b><em>Verify</em></a></li>)}</ul>
        <Src>Resume, Certifications</Src>
      </section>
      <section className="wrap sec" aria-labelledby="all-certs"><h2 id="all-certs">Everything else</h2><CertShelf certs={sorted.filter((c) => !resumeCertIds.includes(c.id ?? ""))} /></section>
    </>
  );
}
