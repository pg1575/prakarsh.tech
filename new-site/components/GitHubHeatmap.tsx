import HeatGrid, { type Cell } from "./HeatGrid";

async function load(user: string): Promise<{ total: number; days: Cell[] } | null> {
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`, { next: { revalidate: 21600 } });
    if (!res.ok) return null;
    const json = await res.json();
    const days: Cell[] = json.contributions ?? [];
    return days.length ? { total: json.total?.lastYear ?? days.reduce((n, d) => n + d.count, 0), days } : null;
  } catch { return null; }
}

export default async function GitHubHeatmap({ user }: { user: string }) {
  const url = `https://github.com/${user}`;
  const data = await load(user);
  if (!data) return <p className="heat-block"><a className="btn line" href={url} target="_blank" rel="noreferrer">See my GitHub activity</a></p>;
  return (
    <div className="heat-block">
      <h3><a href={url} target="_blank" rel="noreferrer">{data.total} GitHub contributions</a> <small>in the last year</small></h3>
      <HeatGrid days={data.days} unit="contribution" label={`${data.total} GitHub contributions in the last year, shown by day`} latest />
    </div>
  );
}
