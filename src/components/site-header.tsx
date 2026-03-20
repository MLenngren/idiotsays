import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 bg-black/35 backdrop-blur supports-[backdrop-filter]:bg-black/25 relative after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-gradient-to-r after:from-[color:var(--accent)] after:via-white/10 after:to-transparent">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-3">
        <Link href="/" className="group inline-flex items-baseline gap-2">
          <span className="text-2xl tracking-tight text-[color:var(--text)] [font-family:var(--font-marker)]">
            idiot
          </span>
          <span className="text-2xl italic tracking-tight text-[color:var(--accent)] [font-family:var(--font-instrument-serif)]">
            says
          </span>
        </Link>

        <nav className="flex items-center gap-6 text-base font-medium">
          <Link
            href="/"
            className="relative text-neutral-300 transition after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-neutral-200 after:transition-transform hover:after:scale-x-100"
          >
            Home
          </Link>
          <Link
            href="/#tools"
            className="relative text-neutral-300 transition after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-neutral-200 after:transition-transform hover:after:scale-x-100"
          >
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
