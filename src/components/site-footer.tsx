import Link from "next/link";

import CurrentYear from "@/components/current-year";

export default function SiteFooter() {
  return (
    <footer className="relative">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[color:var(--accent)] via-white/10 to-transparent" />
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-neutral-400">
          © <CurrentYear /> idiot says. Built with questionable judgment.
        </p>
        <nav className="flex items-center gap-5 text-sm">
          <Link href="/" className="text-neutral-400 transition hover:text-neutral-200">
            Home
          </Link>
          <Link
            href="/#tools"
            className="text-neutral-400 transition hover:text-neutral-200"
          >
            Tools
          </Link>
          <Link href="#top" className="text-neutral-400 transition hover:text-neutral-200">
            ↑ Back to top
          </Link>
        </nav>
      </div>
    </footer>
  );
}
