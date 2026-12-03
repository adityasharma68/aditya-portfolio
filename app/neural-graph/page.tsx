import type { Metadata } from "next";
import DetailPageShell from "@/components/layout/DetailPageShell";
import NeuralGraphView from "@/components/sections/NeuralGraphView";

export const metadata: Metadata = {
  title: "Neural Graph — Aditya Sharma",
  description: "Interactive Neural Graph & Chronological Career Timeline of Aditya Sharma.",
};

export default function NeuralGraphPage() {
  return (
    <DetailPageShell
      activeRoute="/neural-graph"
      title="Neural Graph & Timeline"
      subtitle="Interactive map connecting Aditya's projects, technical skills, education, and internship timeline."
    >
      <NeuralGraphView />
    </DetailPageShell>
  );
}
