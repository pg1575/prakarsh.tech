import LeetCal from "./LeetCal";

const Q = `query($u:String!,$y:Int){ matchedUser(username:$u){ submitStatsGlobal{ acSubmissionNum{ difficulty count } } profile{ ranking } userCalendar(year:$y){ activeYears totalActiveDays submissionCalendar } } }`;

async function gql(u: string, y?: number) {
  const r = await fetch("https://leetcode.com/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json", Referer: "https://leetcode.com", "User-Agent": "Mozilla/5.0" },
    body: JSON.stringify({ query: Q, variables: { u, y } }),
    next: { revalidate: 21600 },
  });
  return (await r.json()).data?.matchedUser;
}

export type LCData = { solved: Record<string, number>; ranking: number; years: { year: number; active: number; cal: Record<string, number> }[] };

export async function loadLeetCode(user: string): Promise<LCData | null> {
  try {
    const base = await gql(user);
    if (!base) return null;
    const solved: Record<string, number> = {};
    base.submitStatsGlobal.acSubmissionNum.forEach((d: { difficulty: string; count: number }) => (solved[d.difficulty] = d.count));
    const yrs: number[] = [...(base.userCalendar?.activeYears ?? [])].sort((a, b) => b - a);
    const thisYear = new Date().getFullYear();
    if (!yrs.includes(thisYear)) yrs.unshift(thisYear);
    const years = await Promise.all(yrs.slice(0, 3).map(async (y) => {
      const u = await gql(user, y);
      return { year: y, active: u?.userCalendar?.totalActiveDays ?? 0, cal: JSON.parse(u?.userCalendar?.submissionCalendar ?? "{}") };
    }));
    return { solved, ranking: base.profile?.ranking ?? 0, years };
  } catch { return null; }
}

export default async function LeetCode({ user }: { user: string }) {
  const d = await loadLeetCode(user);
  const url = `https://leetcode.com/u/${user}/`;
  if (!d) return <a className="btn btn-secondary" href={url} target="_blank" rel="noreferrer">Open LeetCode profile ↗</a>;
  return (
    <>
      <div className="sec-head">
        <div>
          <p className="eyebrow">§04 · coding profile</p>
          <h2 className="glow-text">{d.solved.All} problems solved <small>- on LeetCode</small></h2>
        </div>
        <a href={url} target="_blank" rel="noreferrer" className="label" style={{ color: "var(--fg-muted)" }}>LeetCode profile ↗</a>
      </div>
      <div className="creds-line" style={{ marginBottom: 36 }}>
        <a href={url} target="_blank" rel="noreferrer">Easy<b>{d.solved.Easy}</b></a>
        <a href={url} target="_blank" rel="noreferrer">Medium<b>{d.solved.Medium}</b></a>
        <a href={url} target="_blank" rel="noreferrer">Hard<b>{d.solved.Hard}</b></a>
        {d.ranking > 0 && <a href={url} target="_blank" rel="noreferrer">Rank<b>{d.ranking.toLocaleString("en-IN")}</b></a>}
      </div>
      <LeetCal years={d.years} />
    </>
  );
}
