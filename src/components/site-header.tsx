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

        <a
          className="inline-flex h-9 items-center justify-center rounded-xl border border-[color:var(--border)] bg-white/5 px-3 text-sm font-semibold text-neutral-200 transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/20"
          href="mailto:marcus@lenngren.com"
        >
          Get in touch
        </a>
      </div>
    </header>
  );
}
