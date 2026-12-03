import type { Metadata } from "next";
import DetailPageShell from "@/components/layout/DetailPageShell";
import EducationPanel from "@/components/sections/EducationPanel";

export const metadata: Metadata = {
  title: "Education & Awards — Aditya Sharma",
  description: "Academic background and hackathon achievements of Aditya Sharma.",
};

export default function EducationPage() {
  return (
    <DetailPageShell
      activeRoute="/education"
      title="Education & Awards"
      subtitle="B.Tech in Computer Science (Shobhit University), CBSE schooling, and hackathon podium finishes."
    >
      <EducationPanel />
    </DetailPageShell>
  );
}
