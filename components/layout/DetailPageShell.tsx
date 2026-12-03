import Link from "next/link";
import { ArrowLeft, Layers } from "lucide-react";
import LeftProfileSidebar from "./LeftProfileSidebar";

export default function DetailPageShell({
  title,
  subtitle,
  children,
}: {
  activeRoute?: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="hud-grid-bg min-h-screen w-full text-text">
      <div className="grid min-h-screen w-full grid-cols-1 lg:grid-cols-[360px_1fr] xl:grid-cols-[390px_1fr]">
        <LeftProfileSidebar />

        <main className="flex flex-col gap-5 px-4 py-6 sm:px-8 lg:py-8">
          {/* Top Back Bar */}
          <header className="hud-panel flex items-center justify-between gap-3 rounded-xl px-4 py-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-md border border-cyan-400/40 bg-cyan-500/10 px-3.5 py-1.5 font-mono text-xs text-cyan-200 transition-colors hover:bg-cyan-500/20"
            >
              <ArrowLeft size={13} />
              Back to Holographic OS
            </Link>

            <span className="font-mono text-[11px] tracking-[0.16em] text-muted">
              {title.toUpperCase()}
            </span>
          </header>

          {/* Detail Page Content Card */}
          <section className="hud-panel flex-1 rounded-xl p-5 sm:p-7">
            <div className="mb-6 border-b border-cyan-400/15 pb-4">
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-cyan-300/80">
                <Layers size={13} className="text-cyan-400" />
                <span>DETAIL VIEW // {title.toUpperCase()}</span>
              </div>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-wide text-text sm:text-3xl">
                {title}
              </h2>
              <p className="mt-1 text-sm text-muted">{subtitle}</p>
            </div>

            {children}
          </section>
        </main>
      </div>
    </div>
  );
}
