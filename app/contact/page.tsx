import type { Metadata } from "next";
import DetailPageShell from "@/components/layout/DetailPageShell";
import ContactPanel from "@/components/sections/ContactPanel";
import { profile } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact — Aditya Sharma",
  description: "Contact Aditya Sharma for full-stack developer roles and collaborations.",
};

export default function ContactPage() {
  return (
    <DetailPageShell
      activeRoute="/contact"
      title="Contact"
      subtitle={profile.availability}
    >
      <ContactPanel showComposer={true} />
    </DetailPageShell>
  );
}
