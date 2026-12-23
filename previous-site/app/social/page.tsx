import type { Metadata } from "next";
import Head from "@/components/Head";
import Feed from "@/components/Feed";
import { socialPosts } from "@/content/extra";
export const metadata: Metadata = { title: "Social", alternates: { canonical: "/social" } };
export default function SocialPage() {
  return (
    <div className="gutter">
      <div style={{ paddingBottom: 40 }}>
        <Head label="social" title="Off the training loop." />
        <div className="sub-head">r/social <span>·</span> <b>personal feed</b></div>
        <Feed posts={socialPosts} />
      </div>
    </div>
  );
}
