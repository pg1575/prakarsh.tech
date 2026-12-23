import { site } from "@/content/site";

// The evidence line for a claim, hidden until the visitor turns Sources on.
// "Resume, …" links to the PDF; "repository README" or "repository workflow" links to the project's repository.
const parts = /(Resume,[^.]*|[Rr]epository README(?:, section \d+)?|[Rr]epository workflow)/;

export default function Src({ children, repo }: { children: string; repo?: string }) {
  const href = (t: string) => {
    if (t.startsWith("Resume,")) return site.resume;
    if (!repo || !/^repository/i.test(t)) return null;
    return t.toLowerCase().includes("workflow") ? `${repo}/actions` : `${repo}#readme`;
  };
  return (
    <small className="src">
      Source: {children.split(parts).map((t, i) => {
        const to = href(t);
        return to ? <a key={i} href={to} target="_blank" rel="noreferrer">{t}</a> : t;
      })}
    </small>
  );
}
