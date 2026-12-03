"use client";

import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, Menu, X } from "lucide-react";
import { profile } from "@/lib/data";
import { MethodBadge } from "./Badges";

const NAV_ITEMS = [
  { id: "about", label: "About", path: "/about", method: "GET" as const },
  { id: "skills", label: "Skills", path: "/skills", method: "GET" as const },
  {
    id: "experience",
    label: "Experience",
    path: "/experience",
    method: "GET" as const,
  },
  {
    id: "projects",
    label: "Projects",
    path: "/projects",
    method: "GET" as const,
  },
  {
    id: "education",
    label: "Education",
    path: "/education",
    method: "GET" as const,
  },
  {
    id: "achievements",
    label: "Achievements",
    path: "/achievements",
    method: "GET" as const,
  },
  {
    id: "coding",
    label: "Coding Profile",
    path: "/coding",
    method: "GET" as const,
  },
  {
    id: "contact",
    label: "Contact",
    path: "/contact",
    method: "POST" as const,
  },
];

export default function Sidebar() {
  const [activeId, setActiveId] = useState<string>("about");
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const NavList = ({ onNavigate }: { onNavigate?: () => void }) => (
    <ul className="space-y-0.5">
      {NAV_ITEMS.map((item) => {
        const isActive = activeId === item.id;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={onNavigate}
              aria-current={isActive ? "true" : undefined}
              className={`group flex items-center gap-2.5 rounded-md px-3 py-2 font-mono text-[13px] transition-colors ${
                isActive
                  ? "bg-panel2 text-text"
                  : "text-muted hover:bg-panel2/60 hover:text-text"
              }`}
            >
              <MethodBadge method={item.method} />
              <span className="truncate">{item.path}</span>
              {isActive && (
                <span
                  className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-teal"
                  aria-hidden="true"
                />
              )}
            </a>
          </li>
        );
      })}
    </ul>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-line bg-ink/95 px-5 py-4 backdrop-blur md:hidden">
        <a href="#top" className="font-display text-lg font-semibold text-text">
          aditya<span className="text-teal">.</span>dev
        </a>
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open navigation menu"
          className="rounded-md border border-line p-2 text-text hover:border-teal/40 hover:text-teal"
        >
          <Menu size={18} />
        </button>
      </div>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            aria-label="Close navigation menu"
            className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 flex w-[82%] max-w-xs flex-col border-r border-line bg-panel px-5 py-5">
            <div className="mb-6 flex items-center justify-between">
              <span className="font-display text-lg font-semibold text-text">
                aditya<span className="text-teal">.</span>dev
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="rounded-md border border-line p-2 text-text hover:border-teal/40 hover:text-teal"
              >
                <X size={18} />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto">
              <NavList onNavigate={() => setDrawerOpen(false)} />
            </nav>
            <SidebarFooter />
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 flex-col border-r border-line bg-panel/60 px-5 py-7 md:flex">
        <a href="#top" className="mb-1 font-display text-xl font-semibold text-text">
          aditya<span className="text-teal">.</span>dev
        </a>
        <p className="mb-7 font-mono text-[11px] text-muted">
          v1.0.0 · full-stack &amp; AI
        </p>
        <nav className="flex-1 overflow-y-auto pr-1">
          <p className="mb-2 px-3 font-mono text-[11px] uppercase tracking-wider text-muted">
            Endpoints
          </p>
          <NavList />
        </nav>
        <SidebarFooter />
      </aside>
    </>
  );
}

function SidebarFooter() {
  return (
    <div className="mt-6 space-y-4 border-t border-line pt-5">
      <div className="flex items-center gap-2 font-mono text-[11px] text-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-teal animate-blink" aria-hidden="true" />
        {profile.availability}
      </div>
      <div className="flex items-center gap-3">
        <a
          href={profile.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          className="rounded-md border border-line p-2 text-muted transition-colors hover:border-teal/40 hover:text-teal"
        >
          <Github size={16} />
        </a>
        <a
          href={profile.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          className="rounded-md border border-line p-2 text-muted transition-colors hover:border-teal/40 hover:text-teal"
        >
          <Linkedin size={16} />
        </a>
        <a
          href={`mailto:${profile.email}`}
          aria-label="Send email"
          className="rounded-md border border-line p-2 text-muted transition-colors hover:border-teal/40 hover:text-teal"
        >
          <Mail size={16} />
        </a>
      </div>
    </div>
  );
}
