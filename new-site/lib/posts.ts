import { knownPosts } from "@/content/posts";

export type Post = { title: string; link: string; date: string; excerpt?: string; tags?: string[]; mins?: number };

const pick = (b: string, t: string) => (b.match(new RegExp(`<${t}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${t}>`)) ?? [])[1]?.trim() ?? "";
const strip = (h: string) => h.replace(/<figure[\s\S]*?<\/figure>/g, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&#39;|&rsquo;/g, "’").replace(/&quot;/g, "\"").replace(/\s+/g, " ").trim();

export const postDate = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

// The live feed, kept for six hours once it arrives. Medium sometimes refuses servers, above all during a build,
// so pages that use this also retry every 15 minutes and show the known list until then.
export async function loadPosts(user: string): Promise<Post[]> {
  try {
    const res = await fetch(`https://medium.com/feed/@${user}`, {
      headers: { Accept: "application/rss+xml", "User-Agent": "Mozilla/5.0 (compatible; prakarsh.tech feed reader; +https://www.prakarsh.tech)" },
      next: { revalidate: 21600 },
    });
    if (!res.ok) return knownPosts;
    const posts = ((await res.text()).match(/<item>[\s\S]*?<\/item>/g) ?? []).map((item) => {
      const body = strip(pick(item, "content:encoded"));
      return {
        title: strip(pick(item, "title")),
        link: pick(item, "link").split("?")[0],
        date: new Date(pick(item, "pubDate")).toISOString().slice(0, 10),
        excerpt: body.split(/(?<=[.!?])\s/).slice(0, 2).join(" ").slice(0, 200),
        tags: [...item.matchAll(/<category>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/category>/g)].map((m) => m[1]).slice(0, 2),
        mins: Math.ceil(body.split(" ").length / 265 + 0.2), // the way Medium counts: 265 words a minute, a little for the image, rounded up
      };
    });
    return posts.length ? posts : knownPosts;
  } catch { return knownPosts; }
}
