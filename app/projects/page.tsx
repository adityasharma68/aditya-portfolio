import type { Metadata } from "next";
import DetailPageShell from "@/components/layout/DetailPageShell";
import ProjectsPanel from "@/components/sections/ProjectsPanel";

export const metadata: Metadata = {
  title: "Projects — Aditya Sharma",
  description: "Full-stack projects and hackathon builds by Aditya Sharma.",
};

export default function ProjectsPage() {
  return (
    <DetailPageShell
      activeRoute="/projects"
      title="Projects"
      subtitle="Full-stack web applications, AI integrations, and hackathon-winning systems."
    >
      <ProjectsPanel />
    </DetailPageShell>
  );
}
