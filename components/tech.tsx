import * as si from "simple-icons";

type Icon = { path: string; hex: string };
const pick = (k: keyof typeof si) => si[k] as unknown as Icon;

// Brand icons from Simple Icons (CC0). Names not listed render with a plain marker.
const map: Record<string, Icon> = {
  Python: pick("siPython"),
  PyTorch: pick("siPytorch"),
  NumPy: pick("siNumpy"),
  Pandas: pick("siPandas"),
  "scikit-learn": pick("siScikitlearn"),
  Git: pick("siGit"),
  GitHub: pick("siGithub"),
  "C++": pick("siCplusplus"),
  SQL: pick("siMysql"),
  Jupyter: pick("siJupyter"),
  Kaggle: pick("siKaggle"),
  "Hugging Face": pick("siHuggingface"),
  TensorFlow: pick("siTensorflow"),
  Medium: pick("siMedium"),
  YouTube: pick("siYoutube"),
  X: pick("siX"),
  Instagram: pick("siInstagram"),
  WhatsApp: pick("siWhatsapp"),
  Gmail: pick("siGmail"),
  macOS: pick("siApple"),
  AppleScript: pick("siApple"),
  Pytest: pick("siPytest"),
  Claude: pick("siClaude"),
  SciPy: pick("siScipy"),
  Gemini: pick("siGooglegemini"),
  Docker: pick("siDocker"),
  Selenium: pick("siSelenium"),
  "Next.js": pick("siNextdotjs"),
  TypeScript: pick("siTypescript"),
  "Express.js": pick("siExpress"),
  MongoDB: pick("siMongodb"),
  "Chart.js": pick("siChartdotjs"),
  pytest: pick("siPytest"),
  "GitHub Actions": pick("siGithubactions"),
  JavaScript: pick("siJavascript"),
  "Qwen3-4B": pick("siQwen"),
};

// Dark brand colours vanish on the dark page, so lift them to the text colour.
function visible(hex: string) {
  const n = parseInt(hex, 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return lum < 0.28 ? "var(--fg)" : `#${hex}`;
}

export function TechIcon({ name, size = 14 }: { name: string; size?: number }) {
  const icon = map[name];
  if (!icon) return <span className="tech-dot" aria-hidden />;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden fill={visible(icon.hex)}>
      <path d={icon.path} />
    </svg>
  );
}

export function TechChip({ name }: { name: string }) {
  return (
    <li className="chip">
      <TechIcon name={name} />
      {name}
    </li>
  );
}

export function TechChips({ items }: { items: string[] }) {
  return (
    <ul className="chips lg">
      {items.map((t) => (
        <TechChip key={t} name={t} />
      ))}
    </ul>
  );
}
