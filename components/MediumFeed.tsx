import { ArrowUpRight, Medium } from "./icons";

export const postDate = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
export type Post = { title: string; link: string; date: string; excerpt: string; tags: string[]; mins: number };
const pick = (b: string, t: string) => (b.match(new RegExp(`<${t}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${t}>`)) ?? [])[1]?.trim() ?? "";
const strip = (h: string) => h.replace(/<figure[\s\S]*?<\/figure>/g, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&#39;|&rsquo;/g, "’").replace(/&quot;/g, "\"").replace(/\s+/g, " ").trim();

export async function loadPosts(user: string): Promise<Post[]> {
  try {
    const res = await fetch(`https://medium.com/feed/@${user}`, { next: { revalidate: 21600 } });
    if (!res.ok) return [];
    const xml = await res.text();
    return (xml.match(/<item>[\s\S]*?<\/item>/g) ?? []).map((item) => {
      const body = strip(pick(item, "content:encoded"));
      const cats = [...item.matchAll(/<category>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/category>/g)].map((m) => m[1]).slice(0, 2);
      return {
        title: strip(pick(item, "title")),
        link: pick(item, "link").split("?")[0],
        date: new Date(pick(item, "pubDate")).toISOString().slice(0, 10),
        excerpt: body.split(/(?<=[.!?])\s/).slice(0, 2).join(" ").slice(0, 200),
        tags: cats,
        mins: Math.max(1, Math.round(body.split(" ").length / 220)),
      };
    });
  } catch { return []; }
}

export default async function MediumFeed({ user, limit = 20 }: { user: string; limit?: number }) {
  const posts = (await loadPosts(user)).slice(0, limit);
  if (!posts.length) {
    return <div className="empty-box">The posts didn’t load from Medium just now. <a href={`https://medium.com/@${user}`} target="_blank" rel="noreferrer">Read them on Medium</a></div>;
  }
  return (
    <ul className="posts">
      {posts.map((p) => (
        <li key={p.link}>
          <a className="post" href={p.link} target="_blank" rel="noreferrer">
            <time dateTime={p.date}>{postDate(p.date)}</time>
            <div>
              <h2>{p.title}</h2>
              <p>{p.excerpt}</p>
              <span className="meta">{[...p.tags, `${p.mins} min read`].join(", ")}</span>
            </div>
            <ArrowUpRight />
          </a>
        </li>
      ))}
      <li className="posts-end"><a className="btn line" href={`https://medium.com/@${user}`} target="_blank" rel="noreferrer"><Medium /> All posts on Medium</a></li>
    </ul>
  );
}
