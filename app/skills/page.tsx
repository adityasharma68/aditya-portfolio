import type { Metadata } from "next";
import DetailPageShell from "@/components/layout/DetailPageShell";
import SkillsPanel from "@/components/sections/SkillsPanel";

export const metadata: Metadata = {
  title: "Skills — Aditya Sharma",
  description: "Technical skills across full-stack JavaScript, databases, cloud platforms, and AI integration.",
};

export default function SkillsPage() {
  return (
    <DetailPageShell
      activeRoute="/skills"
      title="Skills"
      subtitle="Languages, frameworks, databases, deployment tools, core CS concepts, and AI integration."
    >
      <SkillsPanel />
    </DetailPageShell>
  );
}
