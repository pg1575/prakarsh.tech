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
  if (!d) return <p className="heat-block"><a className="btn line" href={url} target="_blank" rel="noreferrer">See my LeetCode profile</a></p>;
  return (
    <div className="heat-block">
      <h3><a href={url} target="_blank" rel="noreferrer">{d.solved.All} LeetCode problems solved</a> <small>{d.solved.Easy} easy, {d.solved.Medium} medium, {d.solved.Hard} hard</small></h3>
      <LeetCal years={d.years} />
    </div>
  );
}
