import type { Metadata } from "next";
import Link from "next/link";
import Fracture from "@/components/Fracture";
export const metadata: Metadata = { title: "Page not found" };
export default function NotFound() {
  return (
    <section className="hero lost"><div className="wrap">
      <h1><span className="sr">Page not found</span><span className="lost-type" aria-hidden><Fracture word="404" /></span></h1>
      <div className="hero-foot"><p>You found a broken link. That’s my job, but thank you.</p><div className="hero-cta"><Link className="btn" href="/">Go home</Link><Link className="btn line" href="/projects">See the projects</Link></div></div>
    </div></section>
  );
}
