import PageTop from "@/components/PageTop";
import ProjectList from "@/components/ProjectList";
import { meta } from "@/lib/meta";

export const metadata = meta("/projects", "Projects", "Reinforcement learning, SMS scam detection, student well-being analytics, groundwater forecasting and voice automation.");

export default function ProjectsPage() {
  return (
    <>
      <PageTop title="Projects"><p>Two research papers under review and three projects, with what each one does and which part was mine.</p></PageTop>
      <ProjectList />
    </>
  );
}
