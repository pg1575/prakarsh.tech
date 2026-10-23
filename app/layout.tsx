import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Caveat } from "next/font/google";
import "./globals.css";
import Chrome from "@/components/Chrome";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { site } from "@/content/site";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const hand = Caveat({ subsets: ["latin"], variable: "--font-caveat", display: "swap" });

const description = `${site.role} at Bennett University. QA intern at Evaratus. Reinforcement learning, Transformer–RAG scam detection, time-series forecasting.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s · ${site.name}` },
  description,
  applicationName: `${site.name} - Portfolio`,
  authors: [{ name: site.name, url: site.url }],
  keywords: ["Prakarsh Goel", "data science", "machine learning", "reinforcement learning", "QA", "Evaratus", "Bennett University"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_IN", url: site.url, siteName: site.name, title: site.name, description },
  twitter: { card: "summary_large_image", creator: "@pg_1575", title: site.name, description },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#8e1cff" };

const boot = `try{if(sessionStorage.getItem('pg-loaded'))document.documentElement.setAttribute('data-loaded','1')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${hand.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: boot }} /></head>
      <body>
        <div className="curtain" aria-hidden>
          <div className="curtain-inner"><div className="curtain-blocks"><i /><i /><i /><i /></div><span>Loading</span></div>
        </div>
        <a className="skip" href="#main">Skip to content</a>
        <Chrome />
        <div className="page dot-grid tex-noise">
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
