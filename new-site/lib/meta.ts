import type { Metadata } from "next";
import { site } from "@/content/site";

// One place for page metadata, so title, description, canonical address and share data always agree.
// Pages with their own share image pass its address; the rest use the site's.
export function meta(path: string, title: string, description: string, image = { url: "/opengraph-image", alt: "Prakarsh Goel builds models, then breaks them." }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_IN", siteName: site.name, url: path, title: `${title} · ${site.name}`, description, images: [{ ...image, width: 1200, height: 630 }] },
  };
}
