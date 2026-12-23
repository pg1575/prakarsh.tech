import { card, size } from "@/lib/og";
import { projects } from "@/content/site";
export const alt = "A project by Prakarsh Goel";
export { size };
export const contentType = "image/png";
export default async function OG({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug) ?? projects[0];
  return card([p.title, "Prakarsh Goel"], 1, p.line, false, 150);
}
