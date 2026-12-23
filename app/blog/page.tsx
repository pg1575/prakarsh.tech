import type { Metadata } from "next";
import MediumFeed from "@/components/MediumFeed";
import PageTop from "@/components/PageTop";
import { site } from "@/content/site";
export const metadata: Metadata = { title: "Writing", description: "Posts by Prakarsh Goel, from Medium.", alternates: { canonical: "/blog" } };
export const revalidate = 21600;
export default function BlogPage() {
  return <><PageTop title="Writing"><p>Things I’d explain over chai, but in markdown.</p></PageTop><div className="wrap"><MediumFeed user={site.medium} /></div></>;
}
