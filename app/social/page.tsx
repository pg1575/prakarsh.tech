import type { Metadata } from "next";
import Feed from "@/components/Feed";
import PageTop from "@/components/PageTop";
import { socialPosts } from "@/content/extra";
export const metadata: Metadata = { title: "Photos", description: "Photos from off the training loop.", alternates: { canonical: "/social" } };
export default function SocialPage() {
  return <><PageTop title="Photos"><p>Off the training loop.</p></PageTop><div className="wrap"><Feed posts={socialPosts} /></div></>;
}
