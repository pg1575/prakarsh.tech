import type { Metadata } from "next";
import { site } from "@/content/site";

// One place for page metadata, so title, description, canonical address and share data always agree.
export function meta(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_IN", siteName: site.name, url: path, title: `${title} · ${site.name}`, description },
  };
}
