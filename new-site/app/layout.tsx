import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site, links, education } from "@/content/site";

// One variable family. The width axis (62–125) does the work a second typeface would.
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: builds models, then breaks them`, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  openGraph: { type: "website", locale: "en_IN", siteName: site.name, url: "/", title: `${site.name} builds models, then breaks them`, description: site.description },
  twitter: { card: "summary_large_image", creator: "@pg_1575" },
  alternates: { canonical: "/" },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#edebf4" },
    { media: "(prefers-color-scheme: dark)", color: "#130c1f" },
  ],
};

// Applies saved theme and Sources state before first paint, so nothing flashes.
const boot = `try{var d=document.documentElement,t=localStorage.getItem('pg-theme');if(t)d.dataset.theme=t;if(localStorage.getItem('pg-sources')==='1')d.dataset.sources='on'}catch(e){}`;

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  image: `${site.url}/images/hero.webp`,
  email: `mailto:${site.email}`,
  jobTitle: "QA Intern, Reinforcement Learning",
  worksFor: { "@type": "Organization", name: "Arcfront" },
  affiliation: { "@type": "CollegeOrUniversity", name: education.school },
  address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
  sameAs: [links.linkedin.href, links.github.href, ...links.others.map((l) => l.href)],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
