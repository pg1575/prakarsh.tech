import Image from "next/image";
import type { Project } from "@/content/site";
import Loop from "./Loop";

// One visual per project: real screenshots where they exist, plain diagrams of resume facts where they don't.
export default function Visual({ p, priority, still }: { p: Project; priority?: boolean; still?: boolean }) {
  const s = p.shots?.[0];
  if (s?.video && !still) return <Loop src={s.video} poster={s.src} alt={s.alt} w={s.w} h={s.h} />;
  if (s) return <Image className="shot" src={s.src} alt={s.alt} width={s.w} height={s.h} sizes="(max-width: 860px) 100vw, 60vw" priority={priority} />;
  if (p.slug === "scamshield-ai") return (
    <div className="flow" role="img" aria-label="One text message goes into a shared encoder with two heads. Out come a scam decision, one of eight classes, a phishing score for each link, and safety guidance.">
      <div className="flow-in">One text message</div>
      <div className="flow-mid">Shared encoder, two&nbsp;heads, retrieval</div>
      <ul><li>Scam or not</li><li>One of eight classes</li><li>Phishing score for URLs</li><li>Guidance that explains itself</li></ul>
    </div>
  );
  if (p.slug === "groundwater-forecasting") return <ul className="specimen" aria-label="Models compared">{p.stack.map((m) => <li key={m}>{m}</li>)}</ul>;
  return <ul className="specimen alt" aria-label="What it controls">{["Apps", "Bluetooth", "Files", "Weather", "Air quality"].map((m) => <li key={m}>{m}</li>)}</ul>;
}
