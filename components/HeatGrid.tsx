// Seven rows, one column per week, with the month named above the week it starts in.
export type Cell = { date: string; count: number; level: number };
const M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function HeatGrid({ days, unit, label, latest }: { days: Cell[]; unit: string; label: string; latest?: boolean }) {
  const offset = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const weeks = Math.ceil((offset + days.length) / 7);
  const months = days
    .map((d, i) => ({ m: Number(d.date.slice(5, 7)) - 1, first: d.date.endsWith("-01"), col: Math.floor((i + offset) / 7) + 1 }))
    .filter((d) => d.first && d.col <= weeks - 2);
  return (
    <div className={latest ? "heat latest" : "heat"} tabIndex={0} role="img" aria-label={label}>
      <div className="heat-in" style={{ ["--weeks" as string]: weeks }}>
        <div className="heat-months" aria-hidden>{months.map((x) => <span key={x.col} style={{ gridColumn: x.col }}>{M[x.m]}</span>)}</div>
        <div className="heat-grid">
          {Array.from({ length: offset }, (_, i) => <i key={i} className="off" />)}
          {days.map((d) => <i key={d.date} data-l={d.level} title={`${d.count} ${d.count === 1 ? unit : `${unit}s`} on ${d.date}`} />)}
        </div>
      </div>
    </div>
  );
}
