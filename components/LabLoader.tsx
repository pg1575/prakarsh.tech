"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

// The game's code loads only when a visitor scrolls near it.
const Lab = dynamic(() => import("./Lab"), { ssr: false, loading: () => <div className="lab-wait" /> });
export default function LabLoader() {
  const el = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (/[?&]crash=/.test(location.search)) { setNear(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "800px" });
    io.observe(el.current!);
    return () => io.disconnect();
  }, []);
  return <div ref={el}>{near ? <Lab /> : <div className="lab-wait"><noscript>The game needs JavaScript. Everything else on this page works without it.</noscript></div>}</div>;
}
