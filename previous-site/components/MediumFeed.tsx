import { ArrowUpRight, Medium } from "./icons";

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
    return <div className="empty-box">New posts show up here automatically. <a className="acc" href={`https://medium.com/@${user}`} target="_blank" rel="noreferrer">Read on Medium ↗</a></div>;
  }
  return (
    <ul className="posts">
      {posts.map((p) => (
        <li key={p.link}>
          <a className="post" href={p.link} target="_blank" rel="noreferrer">
            <time dateTime={p.date}>{p.date}</time>
            <div>
              <h2>{p.title}</h2>
              <p>{p.excerpt}</p>
              <span className="label tiny sub">{[...p.tags, `${p.mins} min read`].join(" · ")}</span>
            </div>
            <ArrowUpRight />
          </a>
        </li>
      ))}
      <li style={{ paddingTop: 20 }}><a className="btn btn-secondary" href={`https://medium.com/@${user}`} target="_blank" rel="noreferrer"><Medium /> All posts on Medium</a></li>
    </ul>
  );
}
