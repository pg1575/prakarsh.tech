import { knownPosts } from "@/content/posts";
import { education, experience, links, projects, site, skills } from "@/content/site";
export const dynamic = "force-static";
// Plain-text version of the site for people and tools that want only the facts.
export function GET() {
  const t = `# ${site.name}

> ${site.description}

Email: ${site.email}
- [LinkedIn](${links.linkedin.href})
- [GitHub](${links.github.href})
- [Resume, PDF](${site.url}${site.resume})

## Experience
${experience.map((j) => `### ${j.role}, ${j.company}${j.formerly ? ` (${j.formerly})` : ""}\n${j.period}. ${j.mode}.\n${j.points.map((p) => `- ${p.lead} ${p.body}`).join("\n")}`).join("\n\n")}

## Education
${education.degree}, ${education.school}, ${education.years}. CGPA ${education.cgpa}.
Coursework: ${education.coursework.join(", ")}.

## Projects and research
${projects.map((p) => `### ${p.fullTitle ?? p.title} (${p.year}${p.status ? `, ${p.status.toLowerCase()}` : ""})\n${p.line}\n${(p.results ?? []).map((r) => `- ${r.value} ${r.label}`).join("\n")}${p.results ? "\n" : ""}Built with: ${p.stack.join(", ")}\n[Project page](${site.url}/projects/${p.slug})${p.repo ? ` [Code](${p.repo})` : ""}`).join("\n\n")}

## Writing
${knownPosts.map((p) => `- [${p.title}](${p.link}), ${p.date}`).join("\n")}

## Skills
${skills.map((g) => `- ${g.group}: ${g.items.map((s) => s.name).join(", ")}`).join("\n")}
`;
  return new Response(t.replace(/\u2060/g, ""), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
