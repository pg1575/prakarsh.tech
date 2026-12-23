import type { MetadataRoute } from "next";
import { projects, site } from "@/content/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (p: string, priority: number) => ({ url: `${site.url}${p}`, priority });
  return [
    page("", 1), page("/projects", 0.9), page("/work", 0.9), page("/resume", 0.9),
    ...projects.map((p) => page(`/projects/${p.slug}`, 0.8)),
    page("/blog", 0.6), page("/certifications", 0.6), page("/paper-shelf", 0.4),
    ...["/off-hours", "/social", "/music", "/loadout"].map((p) => page(p, 0.3)),
  ];
}
