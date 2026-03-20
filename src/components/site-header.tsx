import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/35 backdrop-blur supports-[backdrop-filter]:bg-black/25">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-3">
        <Link href="/" className="group inline-flex items-baseline gap-2">
          <span className="text-2xl tracking-tight text-[color:var(--text)] [font-family:var(--font-marker)]">
            idiot
          </span>
          <span className="text-2xl font-bold tracking-tight text-[color:var(--accent)] [font-family:var(--font-space-grotesk)]">
            says
          </span>
        </Link>

        <nav className="flex items-center gap-5 text-sm font-medium">
          <Link href="/" className="text-neutral-300 transition hover:text-white">
            Home
          </Link>
          <Link href="/#tools" className="text-neutral-300 transition hover:text-white">
            Tools
          </Link>

          <span className="relative">
            <span
              aria-disabled="true"
              title="Coming soon"
              className="cursor-not-allowed text-neutral-500"
            >
              Submit
            </span>
          </span>
        </nav>
      </div>
    </header>
  );
}
