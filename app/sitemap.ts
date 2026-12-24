import type { MetadataRoute } from "next";
import { site } from "@/content/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "weekly", priority: 1 },
    ...["work", "projects", "blog", "paper-shelf", "certifications", "social", "music", "loadout", "resume", "mood", "flappy", "boston"].map((p) => ({ url: `${site.url}/${p}`, priority: 0.8 })),
    
  ];
}
