import type { Metadata } from "next";
import Link from "next/link";
import PageTop from "@/components/PageTop";
import PaperShelf from "@/components/PaperShelf";
import { papers } from "@/content/extra";
export const metadata: Metadata = { title: "Paper shelf", description: "Research papers on predicting student stress with machine learning, read for my capstone, MindScope.", alternates: { canonical: "/paper-shelf" } };
export default function PaperShelfPage() {
  return <><PageTop title="Paper shelf"><p>Other people’s papers on predicting student stress with machine learning. I read them for my capstone, <Link href="/projects/mindscope">MindScope</Link>.</p></PageTop><div className="wrap"><h2 className="sr">Papers</h2><PaperShelf papers={papers} /></div></>;
}
