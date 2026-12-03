import {
  Briefcase,
  Cpu,
  FolderGit2,
  GitBranch,
  GraduationCap,
  Mail,
} from "lucide-react";

export type WindowId =
  | "projects"
  | "experience"
  | "skills"
  | "education"
  | "neural"
  | "contact";

export interface WindowConfig {
  id: WindowId;
  title: string;
  shortLabel: string;
  href: string;
  titleGradient: string;
  icon: React.ReactNode;
}

export const WINDOWS: WindowConfig[] = [
  {
    id: "neural",
    title: "NEURAL GRAPH",
    shortLabel: "Neural Map",
    href: "/neural-graph",
    titleGradient: "from-sky-400/90 via-cyan-400/85 to-amber-400/80",
    icon: <GitBranch size={14} />,
  },
  {
    id: "education",
    title: "EDUCATION & AWARDS",
    shortLabel: "Education",
    href: "/education",
    titleGradient: "from-cyan-400/90 via-sky-400/80 to-cyan-500/75",
    icon: <GraduationCap size={14} />,
  },
  {
    id: "experience",
    title: "EXPERIENCE",
    shortLabel: "Experience",
    href: "/experience",
    titleGradient: "from-fuchsia-500/85 via-pink-500/80 to-cyan-400/80",
    icon: <Briefcase size={14} />,
  },
  {
    id: "projects",
    title: "PROJECTS",
    shortLabel: "Projects",
    href: "/projects",
    titleGradient: "from-cyan-400/90 via-fuchsia-500/85 to-pink-500/85",
    icon: <FolderGit2 size={14} />,
  },
  {
    id: "skills",
    title: "SKILLS",
    shortLabel: "Skills",
    href: "/skills",
    titleGradient: "from-cyan-400/90 via-teal-400/85 to-sky-500/80",
    icon: <Cpu size={14} />,
  },
  {
    id: "contact",
    title: "COMMS / CONTACT",
    shortLabel: "Contact",
    href: "/contact",
    titleGradient: "from-emerald-400/85 via-cyan-400/85 to-sky-500/80",
    icon: <Mail size={14} />,
  },
];

export const SLOT_TRANSFORMS: {
  yPx: number;
  scale: number;
  z: number;
  opacity: number;
  blurPx: number;
}[] = [
  { yPx: 18, scale: 1, z: 50, opacity: 1, blurPx: 0 },
  { yPx: -6, scale: 0.96, z: 40, opacity: 0.84, blurPx: 2 },
  { yPx: -30, scale: 0.92, z: 30, opacity: 0.7, blurPx: 3 },
  { yPx: -52, scale: 0.88, z: 20, opacity: 0.56, blurPx: 4 },
  { yPx: -74, scale: 0.84, z: 10, opacity: 0.42, blurPx: 5 },
  { yPx: -96, scale: 0.8, z: 5, opacity: 0.3, blurPx: 6 },
];
