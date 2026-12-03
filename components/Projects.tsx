import SectionShell from "./SectionShell";
import EndpointHeader from "./EndpointHeader";
import ScrollReveal from "./ScrollReveal";
import ProjectCard from "./ProjectCard";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <SectionShell id="projects">
      <ScrollReveal>
        <EndpointHeader
          method="GET"
          path="/projects"
          title="Projects"
          description="Full-stack builds — from AI-assisted task management to hackathon-winning systems."
        />
      </ScrollReveal>

      <div className="grid gap-5 sm:grid-cols-2">
        {projects.map((project, i) => (
          <ScrollReveal key={project.slug} delay={i * 70}>
            <ProjectCard project={project} />
          </ScrollReveal>
        ))}
      </div>
    </SectionShell>
  );
}
