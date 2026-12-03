import type { Metadata } from "next";
import DetailPageShell from "@/components/layout/DetailPageShell";
import ExperiencePanel from "@/components/sections/ExperiencePanel";

export const metadata: Metadata = {
  title: "Experience — Aditya Sharma",
  description: "Software development internships and production engineering experience.",
};

export default function ExperiencePage() {
  return (
    <DetailPageShell
      activeRoute="/experience"
      title="Experience"
      subtitle="Software engineering internships across Next.js App Router, React.js, TypeScript, Node.js, and Express.js."
    >
      <ExperiencePanel />
    </DetailPageShell>
  );
}
