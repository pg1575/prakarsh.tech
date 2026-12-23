import Feed from "@/components/Feed";
import PageTop from "@/components/PageTop";
import { socialPosts } from "@/content/extra";
import { meta } from "@/lib/meta";
export const metadata = meta("/social", "Photos", "Photos from off the training loop.");
export default function SocialPage() {
  return <><PageTop title="Photos"><p>Off the training loop.</p></PageTop><div className="wrap"><Feed posts={socialPosts} /></div></>;
}
