import { education, experience } from "@/content/site";

// Every role and the degree on one axis, so the overlap is visible. The resume gives the degree
// in years only, so its bar covers whole years and fades at both ends.
const from = 2023, to = 2028;
const at = (y: number, m: number) => ((y + (m - 1) / 12 - from) / (to - from)) * 100;
const parse = (s: string) => s.split("-").map(Number) as [number, number];

export default function Timeline() {
  const now = new Date();
  const today = at(now.getFullYear(), now.getMonth() + 1 + now.getDate() / 31);
  const rows = [
    { id: "education", label: "Bennett University", note: education.years, a: 0, b: at(2028, 1), cls: "soft" },
    ...[...experience].sort((x, y) => x.start.localeCompare(y.start)).map((j) => {
      const [y, m] = parse(j.start), e = j.end ? parse(j.end) : null;
      return { id: j.id, label: j.company, note: j.period, a: at(y, m), b: e ? at(e[0], e[1] + 1) : today, cls: j.end ? "done" : "now" };
    }),
  ];
  return (
    <div className="tl">
      <div className="tl-axis" aria-hidden>{Array.from({ length: to - from }, (_, i) => <span key={i}>{from + i}</span>)}</div>
      <ol>
        {rows.map((r) => (
          <li key={r.id}>
            <a href={`/work#${r.id}`}>
              <span className="tl-label" style={{ ["--a" as string]: `${r.a}%` }}><b>{r.label}</b> {r.note}</span>
              <span className="tl-track" aria-hidden><i className={r.cls} style={{ left: `${r.a}%`, width: `${r.b - r.a}%` }} /></span>
            </a>
          </li>
        ))}
      </ol>
      <div className="tl-now" style={{ left: `${today}%` }} aria-hidden><span>Today</span></div>
    </div>
  );
}
