import Image from "next/image";
import type { SocialPost } from "@/content/extra";
const when = (d: string) => new Date(`${d}-01T00:00:00Z`).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
export default function Feed({ posts }: { posts: SocialPost[] }) {
  return (
    <div className="feed">
      {posts.map((p) => (
        <article id={p.id} key={p.id}>
          <div className={`feed-img n${p.images.length}`}>{p.images.map((im) => <Image key={im.src} src={im.src} alt={im.alt} width={1000} height={1250} sizes="(max-width: 860px) 100vw, 50vw" />)}</div>
          <div><h2>{p.title}</h2><p>{p.body}</p><time dateTime={p.date}>{when(p.date)}</time></div>
        </article>
      ))}
    </div>
  );
}
