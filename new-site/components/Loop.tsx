"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "./icons";

// Silent project clip: loads only when near the screen, plays only while visible, and can always be paused.
export default function Loop({ src, poster, alt, w, h }: { src: string; poster: string; alt: string; w: number; h: number }) {
  const v = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  const held = useRef(false);
  useEffect(() => {
    const el = v.current!;
    held.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !held.current) el.play().catch(() => {}); else el.pause(); }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const flip = () => { const el = v.current!; held.current = !el.paused; if (el.paused) el.play().catch(() => {}); else el.pause(); };
  return (
    <div className="loop">
      <video ref={v} src={src} poster={poster} width={w} height={h} muted loop playsInline preload="none" aria-label={alt} onPlay={() => setOn(true)} onPause={() => setOn(false)} />
      <button className="icon-btn" onClick={flip} aria-label={on ? "Pause clip" : "Play clip"}>{on ? <Pause /> : <Play />}</button>
    </div>
  );
}
