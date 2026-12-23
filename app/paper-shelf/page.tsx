import type { Metadata } from "next";
import Head from "@/components/Head";
import PaperShelf from "@/components/PaperShelf";
import { papers } from "@/content/extra";
export const metadata: Metadata = { title: "Paper shelf", description: "Research papers on predicting student stress with machine learning, read for my capstone, MindScope.", alternates: { canonical: "/paper-shelf" } };
export default function PaperShelfPage() {
  return (
    <div className="gutter">
      <div style={{ paddingBottom: 40 }}>
        <Head label="paper shelf" title="Paper shelf." lede="Papers on predicting student stress with machine learning, read for my capstone, MindScope. Two ways in: a timeline of when they were published, or grouped by publisher." />
        <PaperShelf papers={papers} />
      </div>
    </div>
  );
}
