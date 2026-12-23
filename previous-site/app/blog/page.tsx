import type { Metadata } from "next";
import Head from "@/components/Head";
import MediumFeed from "@/components/MediumFeed";
import { site } from "@/content/site";
export const metadata: Metadata = { title: "Blog", alternates: { canonical: "/blog" } };
export const revalidate = 21600;
export default function BlogPage() {
  return (
    <div className="gutter">
      <div><Head label="blog" title="Things I’d explain over chai, but in markdown." /></div>
      <div data-mm style={{ paddingBottom: 40 }}><MediumFeed user={site.medium} /></div>
    </div>
  );
}
