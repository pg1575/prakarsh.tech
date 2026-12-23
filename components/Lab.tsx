"use client";
import { useCallback, useEffect, useRef, useState } from "react";

// A small Flappy-style environment for visitors to stress-test.
// The pilot is a hand-written rule, not the trained DQN, and the page says so.
// Physics run in fixed steps from a seeded generator, and each run records the frames it flapped on,
// so any logged failure can be replayed exactly, including the visitor's own.
const W = 960, H = 400, X = 190, R = 13, PIPE = 62, G = 0.42, FLAP = -6.9;
type Cfg = { speed: number; gap: number; drift: number };
type Fail = { id: number; seed: number; pipes: number; why: string; cfg: Cfg; you: boolean; flaps: number[] };
type Replay = { seed: number; flaps?: number[] }; // without flaps, the pilot flies it again, which gives the same result
type Pipe = { x: number; c: number; p: number; hit: boolean };
const presets: { name: string; cfg: Cfg }[] = [
  { name: "Gentle", cfg: { speed: 3.5, gap: 170, drift: 0 } },
  { name: "Fast", cfg: { speed: 8, gap: 140, drift: 0 } },
  { name: "Cruel", cfg: { speed: 6, gap: 112, drift: 60 } },
];
const rng = (s: number) => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

const at = (v: number, lo: number, hi: number) => ({ ["--at" as string]: `${((v - lo) / (hi - lo)) * 100}%` });
const newSeed = () => (Math.random() * 9000 + 1000) | 0;

export default function Lab() {
  const cv = useRef<HTMLCanvasElement>(null);
  const [cfg, setCfg] = useState<Cfg>(presets[0].cfg);
  const [run, setRun] = useState(false);
  const [you, setYou] = useState(false);
  const [log, setLog] = useState<Fail[]>([]);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [replay, setReplay] = useState<Replay | null>(null);
  const [copied, setCopied] = useState(0);
  const live = useRef({ cfg, you, run, replay });
  live.current = { cfg, you, run, replay };
  const g = useRef({ seed: 1, rand: rng(1), y: H / 2, v: 0, pipes: [] as Pipe[], n: 0, t: 0, dead: 0, trail: [] as number[], flaps: [] as number[], want: false });

  const reset = useCallback((seed: number) => {
    const rand = rng(seed);
    g.current = { seed, rand, y: H / 2, v: 0, pipes: [], n: 0, t: 0, dead: 0, trail: [], flaps: [], want: false };
    setScore(0);
  }, []);
  const flap = useCallback(() => { const s = g.current; if (!s.dead) s.want = true; }, []);

  const draw = useCallback(() => {
    const el = cv.current, c = el?.getContext("2d"); if (!el || !c) return;
    // Draw at the screen's own pixel density, up to 2x, so edges stay sharp.
    const k = Math.min(2, Math.max(1, devicePixelRatio || 1));
    if (el.width !== W * k) { el.width = W * k; el.height = H * k; }
    c.setTransform(k, 0, 0, k, 0, 0);
    const s = g.current;
    c.fillStyle = "#1d1330"; c.fillRect(0, 0, W, H);
    s.pipes.forEach((p) => {
      const c0 = p.c + Math.sin(s.t / 38 + p.p) * live.current.cfg.drift, h = live.current.cfg.gap / 2;
      c.fillStyle = p.hit ? "#ff6a2b" : "#7d2bf5";
      c.fillRect(p.x, 0, PIPE, c0 - h); c.fillRect(p.x, c0 + h, PIPE, H - c0 - h);
    });
    c.strokeStyle = "#b79af0"; c.lineWidth = 2; c.setLineDash([3, 7]); c.beginPath();
    s.trail.forEach((y, i) => { const x = X - (s.trail.length - i) * 4; if (i) c.lineTo(x, y); else c.moveTo(x, y); }); c.stroke(); c.setLineDash([]);
    c.save(); c.translate(X, s.y); c.rotate(Math.max(-0.5, Math.min(1.1, s.v * 0.07)));
    c.fillStyle = "#ff6a2b";
    if (s.dead) { [[-9, -7, -0.4], [7, -4, 0.5], [-2, 9, 0.2]].forEach(([dx, dy, r]) => { c.save(); c.translate(dx * 1.7, dy * 1.7); c.rotate(r * 2); c.fillRect(-7, -6, 14, 12); c.restore(); }); }
    else { c.fillRect(-R, -R, R * 2, R * 2); c.fillStyle = "#1d1330"; c.fillRect(3, -7, 5, 5); }
    c.restore();
  }, []);

  const step = useCallback(() => {
    const s = g.current, { cfg: k, you, replay: rp } = live.current;
    if (s.dead) { if (++s.dead > 55) { if (rp) { setReplay(null); setYou(false); } reset(newSeed()); } return; }
    s.t++;
    const last = s.pipes[s.pipes.length - 1];
    if (!last || last.x < W - 290) s.pipes.push({ x: last ? last.x + 290 + PIPE : W, c: 110 + s.rand() * (H - 220), p: s.rand() * 6.28, hit: false });
    s.pipes.forEach((p) => (p.x -= k.speed));
    if (s.pipes[0].x < -PIPE) s.pipes.shift();
    const mid = (p: Pipe) => p.c + Math.sin(s.t / 38 + p.p) * k.drift;
    const next = s.pipes.find((p) => p.x + PIPE > X - R)!;
    // The rule: flap when the bird is about to sink below a line just under the middle of the next gap.
    const auto = s.y + s.v * 2 > mid(next) + Math.min(k.gap / 2 - R - 14, 34) && s.v > -1;
    if (rp?.flaps ? rp.flaps.includes(s.t) : you ? s.want : auto) { s.v = FLAP; s.flaps.push(s.t); }
    s.want = false;
    s.v += G; s.y += s.v;
    s.trail.push(s.y); if (s.trail.length > 44) s.trail.shift();
    const n = s.pipes.find((p) => p.x + PIPE <= X - R && !(p as Pipe & { done?: boolean }).done) as (Pipe & { done?: boolean }) | undefined;
    if (n) { n.done = true; s.n++; setScore(s.n); setBest((b) => Math.max(b, s.n)); }
    let why = "";
    if (s.y > H - R) why = "hit the floor"; else if (s.y < R) why = "hit the ceiling";
    else if (next.x < X + R && next.x + PIPE > X - R) {
      if (s.y - R < mid(next) - k.gap / 2) why = "clipped the upper pipe"; else if (s.y + R > mid(next) + k.gap / 2) why = "clipped the lower pipe";
      if (why) next.hit = true;
    }
    if (why) { s.dead = 1; if (rp?.flaps) return; const f = { id: Date.now(), seed: s.seed, pipes: s.n, why, cfg: k, you, flaps: s.flaps }; setLog((l) => [f, ...l].slice(0, 4)); }
  }, [reset]);

  // Fixed 60 Hz physics, whatever the display's refresh rate. Stops when off screen or in a background tab.
  useEffect(() => {
    reset(4821); draw();
    let raf = 0, prev = 0, acc = 0, seen = false, first = true;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(60, t - prev); prev = t;
      if (!seen || !live.current.run) return;
      acc += dt; while (acc >= 1000 / 60) { step(); acc -= 1000 / 60; }
      draw();
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting; cancelAnimationFrame(raf);
      if (seen) { if (first && !calm) { first = false; setRun(true); } prev = performance.now(); raf = requestAnimationFrame(loop); }
    }, { threshold: 0.25 });
    io.observe(cv.current!);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [draw, reset, step]);

  // Any change starts a fresh run, so the settings in the log always describe the whole run.
  // Opened from a shared link: load that crash and play it.
  useEffect(() => {
    const m = location.search.match(/[?&]crash=(\d{1,6})-(\d+(?:\.5)?)-(\d+)-(\d+)/);
    if (!m) return;
    const [seed, speed, gap, drift] = m.slice(1).map(Number);
    if (speed < 2 || speed > 12 || gap < 90 || gap > 210 || drift > 90) return;
    setCfg({ speed, gap, drift }); setReplay({ seed }); setRun(true); reset(seed);
    document.getElementById("lab")?.scrollIntoView();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const change = (c: Partial<Cfg>) => { setReplay(null); setCfg({ ...cfg, ...c }); reset(newSeed()); };
  const again = (f: Fail) => { setReplay(f); setYou(false); setCfg(f.cfg); setRun(true); reset(f.seed); cv.current?.scrollIntoView({ block: "nearest" }); };
  // A link that replays one of the pilot's crashes for whoever opens it.
  const share = (f: Fail) => {
    const url = `${location.origin}/?crash=${[f.seed, f.cfg.speed, f.cfg.gap, f.cfg.drift].join("-")}#lab`;
    navigator.clipboard?.writeText(url).then(() => { setCopied(f.id); setTimeout(() => setCopied(0), 2000); }, () => {});
  };
  const takeOver = () => { setReplay(null); setYou(!you); setRun(true); reset(newSeed()); if (!you) cv.current?.focus(); };

  return (
    <div className="lab">
      <div className="lab-stage">
        <canvas ref={cv} width={W} height={H} tabIndex={you ? 0 : -1} role={you ? "application" : "img"}
          aria-label={you ? "You are flying. Press Space to flap." : "A square bird flies itself through gaps in moving pipes."}
          onPointerDown={(e) => { if (you) { e.preventDefault(); flap(); } }}
          onKeyDown={(e) => { if (you && (e.code === "Space" || e.code === "ArrowUp")) { e.preventDefault(); if (!e.repeat) flap(); } }} />
        <p className="lab-score"><b>{score}</b> {score === 1 ? "pipe" : "pipes"}<span>Best {best}</span></p>
        {replay && <p className="lab-hint">Replaying seed {replay.seed}</p>}
        {you && <p className="lab-hint">Space, click or tap to flap</p>}
      </div>
      <div className="lab-side">
        <div className="lab-presets" role="group" aria-label="Presets">
          {presets.map((p) => <button key={p.name} aria-pressed={JSON.stringify(p.cfg) === JSON.stringify(cfg)} onClick={() => change(p.cfg)}>{p.name}</button>)}
        </div>
        <label>Pipe speed <output>{cfg.speed}</output><input type="range" min={2} max={12} step={0.5} value={cfg.speed} style={at(cfg.speed, 2, 12)} onChange={(e) => change({ speed: +e.target.value })} /></label>
        <label>Gap <output>{cfg.gap}</output><input type="range" min={90} max={210} step={2} value={cfg.gap} style={at(cfg.gap, 90, 210)} onChange={(e) => change({ gap: +e.target.value })} /></label>
        <label>Drift <output>{cfg.drift}</output><input type="range" min={0} max={90} step={5} value={cfg.drift} style={at(cfg.drift, 0, 90)} onChange={(e) => change({ drift: +e.target.value })} /></label>
        <div className="lab-btns">
          <button className="btn" onClick={() => setRun(!run)}>{run ? "Pause" : "Start"}</button>
          <button className="btn line" onClick={takeOver}>{you ? "Give it back" : "Fly it yourself"}</button>
        </div>
      </div>
      <div className="lab-log">
        <h3>Failure log</h3>
        {log.length === 0 ? <p>Nothing has broken yet. Turn something up.</p> : (
          <ol>{log.map((f) => <li key={f.id}><b>{f.you ? "You" : "It"} {f.why} after {f.pipes} {f.pipes === 1 ? "pipe" : "pipes"}</b><span>Seed {f.seed}, speed {f.cfg.speed}, gap {f.cfg.gap}, drift {f.cfg.drift}</span><button onClick={() => again(f)} aria-label={`Replay it, seed ${f.seed}`}>Replay it</button>{!f.you && <button onClick={() => share(f)} aria-label={copied === f.id ? "Link copied" : `Copy link to seed ${f.seed}`}>{copied === f.id ? "Link copied" : "Copy link"}</button>}</li>)}</ol>
        )}
      </div>
    </div>
  );
}
