"use client";
import Link from "next/link";
import { useEffect } from "react";
import Fracture from "@/components/Fracture";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return (
    <section className="hero lost"><div className="wrap">
      <h1><span className="sr">Something went wrong</span><span className="lost-type" aria-hidden><Fracture word="Bug" /></span></h1>
      <div className="hero-foot">
        <p>This one broke without being asked. Trying again usually fixes it.{error.digest && <> Reference: {error.digest}</>}</p>
        <div className="hero-cta"><button className="btn" onClick={reset}>Try again</button><Link className="btn line" href="/">Go home</Link></div>
      </div>
    </div></section>
  );
}
