import { loadPosts, postDate } from "@/lib/posts";
import { ArrowUpRight, Medium } from "./icons";

export default async function MediumFeed({ user }: { user: string }) {
  const posts = await loadPosts(user);
  return (
    <ul className="posts">
      {posts.map((p) => (
        <li key={p.link}>
          <a className="post" href={p.link} target="_blank" rel="noreferrer">
            <time dateTime={p.date}>{postDate(p.date)}</time>
            <div>
              <h2>{p.title}</h2>
              {p.excerpt && <p>{p.excerpt}</p>}
              {p.mins && <span className="meta">{[...(p.tags ?? []), `${p.mins} min read`].join(", ")}</span>}
            </div>
            <ArrowUpRight />
          </a>
        </li>
      ))}
      <li className="posts-end"><a className="btn line" href={`https://medium.com/@${user}`} target="_blank" rel="noreferrer"><Medium /> All posts on Medium</a></li>
    </ul>
  );
}
