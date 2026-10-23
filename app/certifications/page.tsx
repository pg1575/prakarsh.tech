import type { Metadata } from "next";
import Head from "@/components/Head";
import CertShelf from "@/components/CertShelf";
import { certs } from "@/content/certs";
export const metadata: Metadata = { title: "Certifications", description: "Every certification, with a credential ID and a link to verify it.", alternates: { canonical: "/certifications" } };
export default function CertificationsPage() {
  const sorted = [...certs].sort((a, b) => b.issued.localeCompare(a.issued));
  return (
    <div className="gutter">
      <div style={{ paddingBottom: 40 }}>
        <Head label="cert shelf" title="Cert shelf." lede={`The ${certs.length} credentials I’ve collected so far. Two ways in: a timeline of when I earned them, or grouped by who issued them. Every row links to the issuer’s verify page.`} />
        <CertShelf certs={sorted} />
      </div>
    </div>
  );
}
