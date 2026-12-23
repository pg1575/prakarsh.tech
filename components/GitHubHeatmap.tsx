import { GitHub } from "./icons";
type Day = { date: string; count: number; level: number };

async function load(user: string): Promise<{ total: number; days: Day[] } | null> {
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`, { next: { revalidate: 21600 } });
    if (!res.ok) return null;
    const json = await res.json();
    const days: Day[] = json.contributions ?? [];
    return { total: json.total?.lastYear ?? days.reduce((n, d) => n + d.count, 0), days };
  } catch { return null; }
}
export default async function GitHubHeatmap({ user }: { user: string }) {
  const data = await load(user);
  if (!data || !data.days.length) {
    return <a className="btn line" href={`https://github.com/${user}`} target="_blank" rel="noreferrer"><GitHub /> Open GitHub</a>;
  }
  const offset = new Date(data.days[0].date + "T00:00:00Z").getUTCDay();
  const cells: (Day | null)[] = [...Array(offset).fill(null), ...data.days];
  return (
    <div className="heat-block">
      <h3>{data.total} GitHub contributions <small>in the last year</small></h3>
      <div className="heat" tabIndex={0} role="img" aria-label={`${data.total} GitHub contributions in the last year`}>
        <div className="heat-grid">
          {cells.map((d, i) => d ? <i key={d.date} data-l={d.level} title={`${d.count} on ${d.date}`} /> : <i key={i} style={{ visibility: "hidden" }} />)}
        </div>
      </div>
    </div>
  );
}
