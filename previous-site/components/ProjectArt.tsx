// Schematic previews shown in each project window until real screenshots are added (content/site.ts → media).
const M = "var(--font-geist-mono), monospace";
const A = "#8e1cff";

export function ScamArt() {
  const rows = [
    { t: "Your KYC expires today. Update at bit.ly/…", c: "PHISHING", p: "0.98", hot: true },
    { t: "Congrats! You won ₹50,000 in the lucky draw", c: "LOTTERY", p: "0.95", hot: true },
    { t: "Your OTP for login is 482913. Do not share.", c: "LEGIT", p: "0.03", hot: false },
    { t: "Part-time job, earn ₹8k/day, WhatsApp now", c: "JOB SCAM", p: "0.91", hot: true },
  ];
  return (
    <svg viewBox="0 0 360 202" role="img" aria-label="Schematic: SMS messages classified by scam type with confidence scores">
      <rect width="360" height="202" fill="#0a0a0a" />
      <text x="14" y="20" fontSize="8" fill="#a1a1aa" fontFamily={M} letterSpacing="1.5">SCAMSHIELD · LIVE INBOX</text>
      {rows.map((r, i) => (
        <g key={i} transform={`translate(14 ${32 + i * 40})`}>
          <rect width="332" height="32" fill="#111" stroke={r.hot ? A : "#242424"} strokeOpacity={r.hot ? 0.6 : 1} />
          <text x="10" y="13" fontSize="8.5" fill="#d4d4d8" fontFamily={M}>{r.t}</text>
          <rect x="10" y="18" width="58" height="9" fill={r.hot ? A : "#22c55e"} fillOpacity=".18" />
          <text x="14" y="25" fontSize="6.5" fill={r.hot ? "#c79bff" : "#22c55e"} fontFamily={M} letterSpacing="1">{r.c}</text>
          <text x="318" y="25" fontSize="9" textAnchor="end" fill={r.hot ? "#c79bff" : "#a1a1aa"} fontFamily={M}>{r.p}</text>
        </g>
      ))}
    </svg>
  );
}

export function WaterArt() {
  const pts = (seed: number, amp: number) => Array.from({ length: 40 }, (_, i) => {
    const x = 20 + i * 8.2;
    const y = 110 + Math.sin(i / 4 + seed) * 26 * amp + Math.sin(i / 1.7 + seed * 2) * 6 + (i > 28 ? (i - 28) * 1.2 * seed : 0);
    return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 360 202" role="img" aria-label="Schematic: groundwater level forecasts from several models">
      <rect width="360" height="202" fill="#0a0a0a" />
      {[50, 90, 130, 170].map((y) => <line key={y} x1="20" x2="345" y1={y} y2={y} stroke="#1f1f1f" />)}
      <line x1="250" x2="250" y1="30" y2="180" stroke="#3a3a3a" strokeDasharray="3 4" />
      <text x="254" y="38" fontSize="7" fill="#a1a1aa" fontFamily={M}>forecast →</text>
      <path d={pts(0.2, 1)} fill="none" stroke="#d4d4d8" strokeWidth="1.4" />
      <path d={pts(0.5, 0.9)} fill="none" stroke={A} strokeWidth="1.6" opacity=".95" />
      <path d={pts(0.8, 0.8)} fill="none" stroke="#c79bff" strokeWidth="1" opacity=".6" />
      <g fontSize="7" fontFamily={M} letterSpacing="1">
        <text x="20" y="22" fill="#a1a1aa">GROUNDWATER LEVEL · ITALY</text>
        <text x="20" y="194" fill="#d4d4d8">— observed</text>
        <text x="90" y="194" fill={A}>— LSTM</text>
        <text x="140" y="194" fill="#c79bff">— XGBoost</text>
        <text x="205" y="194" fill="#a1a1aa">RMSE / MAE</text>
      </g>
    </svg>
  );
}

export function FlappyArt() {
  const pipes = [80, 180, 280];
  const gaps = [52, 90, 44];
  return (
    <svg viewBox="0 0 360 202" role="img" aria-label="Schematic: the agent's flight path through pipes">
      <rect width="360" height="202" fill="#0a0a0a" />
      {pipes.map((x, i) => (
        <g key={x} fill="#141414" stroke="#3a3a3a">
          <rect x={x} y={-2} width={32} height={gaps[i]} />
          <rect x={x} y={gaps[i] + 62} width={32} height={202 - gaps[i] - 60} />
        </g>
      ))}
      <path d="M10 140 C 40 110, 66 88, 96 86 S 140 136, 196 122 S 250 60, 296 74 S 340 96, 350 92" fill="none" stroke={A} strokeWidth="2.4" strokeDasharray="2 6" strokeLinecap="round" />
      <rect x="345" y="87" width="10" height="10" fill={A} />
      <text x="14" y="192" fontSize="8" fill="#a1a1aa" fontFamily={M} letterSpacing="1">EPISODE 1,024 · ε 0.05 · SCORE ↑</text>
    </svg>
  );
}

export function VoiceArt() {
  const bars = Array.from({ length: 44 }, (_, i) => ({ x: 20 + i * 7.4, h: 8 + Math.abs(Math.sin(i * 0.55) * 54) + Math.abs(Math.sin(i * 1.7) * 22) }));
  return (
    <svg viewBox="0 0 360 202" role="img" aria-label="Schematic: a voice waveform turned into commands">
      <rect width="360" height="202" fill="#0a0a0a" />
      {bars.map((b, i) => <rect key={i} x={b.x} y={101 - b.h / 2} width={3} height={b.h} fill={i > 26 ? A : "#3a3a3a"} />)}
      <g fontSize="8" fontFamily={M}>
        <text x="20" y="186" fill="#d4d4d8">“what’s the AQI today?”</text>
        <text x="340" y="24" textAnchor="end" fill="#c79bff">→ weather.aqi(&quot;Bengaluru&quot;)</text>
      </g>
    </svg>
  );
}
