import { postDate, type Post } from "@/lib/posts";

// A row of posts, used on the home page and on project pages.
export default function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="recent">
      {posts.map((p) => <li key={p.link}><a href={p.link} target="_blank" rel="noreferrer"><h3>{p.title}</h3><p>{postDate(p.date)}{p.mins ? `, ${p.mins} min read` : ""}</p></a></li>)}
    </ul>
  );
}
