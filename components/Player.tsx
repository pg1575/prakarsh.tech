"use client";
import { useRef, useState } from "react";
import { nowPlaying as np } from "@/content/extra";
import { Pause, Play } from "./icons";
export default function Player() {
  const a = useRef<HTMLAudioElement>(null);
  const [on, setOn] = useState(false);
  const flip = () => { const el = a.current!; if (el.paused) el.play().catch(() => open(np.link, "_blank", "noopener")); else el.pause(); };
  return (
    <div className="player">
      <audio ref={a} src={np.src} loop preload="none" onPlay={() => setOn(true)} onPause={() => setOn(false)} />
      <button className="icon-btn" onClick={flip} aria-label={on ? `Pause ${np.title}` : `Play ${np.title} by ${np.artist}`}>{on ? <Pause /> : <Play />}</button>
      <p><b>{np.title}</b><span>{np.artist}</span></p>
    </div>
  );
}
