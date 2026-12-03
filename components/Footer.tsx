import { profile } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line px-6 py-6 md:px-14">
      <div className="mx-auto flex max-w-4xl flex-col gap-2 font-mono text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {profile.name}. Built with Next.js &amp; Tailwind CSS.
        </p>
        <p className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />
          status: 200 OK
        </p>
      </div>
    </footer>
  );
}
