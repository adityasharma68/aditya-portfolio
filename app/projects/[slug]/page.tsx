import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ExternalLink, GitBranch } from "lucide-react";
import DetailPageShell from "@/components/layout/DetailPageShell";
import { projects } from "@/lib/data";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <DetailPageShell
      activeRoute="/projects"
      title={project.name}
      subtitle={project.tagline}
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 rounded border border-cyan-400/30 bg-[#071523] px-3 py-1.5 font-mono text-xs text-cyan-200 hover:border-cyan-300"
          >
            <ArrowLeft size={12} />
            All Projects
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 font-mono text-xs font-semibold text-emerald-300">
              <CheckCircle2 size={13} />
              {project.status} · FUNCTIONAL
            </span>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded border border-amber-400/50 bg-amber-500/15 px-3 py-1 font-mono text-xs text-amber-200 hover:bg-amber-500/25"
              >
                {project.linkLabel ?? "Open Live App"}
                <ExternalLink size={12} />
              </a>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-cyan-400/25 bg-[#071523]/85 p-5">
          <h3 className="font-mono text-xs uppercase tracking-wider text-cyan-300">
            Overview
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-text/90">
            {project.description}
          </p>

          <h3 className="mt-5 font-mono text-xs uppercase tracking-wider text-cyan-300">
            Key Engineering Highlights
          </h3>
          <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-muted">
            {project.points.map((pt, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          <h3 className="mt-5 font-mono text-xs uppercase tracking-wider text-cyan-300">
            Tech Stack
          </h3>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-cyan-400/35 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex justify-end">
          <Link
            href="/neural-graph"
            className="inline-flex items-center gap-1.5 rounded border border-cyan-400/40 bg-cyan-500/15 px-3.5 py-2 font-mono text-xs text-cyan-200 hover:bg-cyan-500/25"
          >
            <GitBranch size={13} />
            Explore in Neural Graph
          </Link>
        </div>
      </div>
    </DetailPageShell>
  );
}
