import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "LinkedIn Experience Creator",
  description:
    "Turn your worst moments into LinkedIn gold. Because every setback is just a pivot waiting to happen.",
};

export default function LinkedInExperienceCreatorPage() {
  return (
    <main className="flex-1">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:py-20">
        <div className="relative overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-card)] p-8 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-6 -top-10 select-none text-[10rem] leading-none text-white/[0.035] [font-family:var(--font-instrument-serif)] italic"
          >
            “
          </div>
          <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
            Tool
          </p>
          <h1 className="mt-3 text-balance [font-family:var(--font-instrument-serif)] italic text-4xl tracking-tight text-[color:var(--text)]">
            LinkedIn Experience Creator
          </h1>
          <p className="mt-4 text-sm leading-6 text-[color:var(--text-secondary)]">
            Turn your worst moments into LinkedIn gold. Because every setback is just a pivot
            waiting to happen.
          </p>

          <div className="mt-7 rounded-xl border border-[color:var(--border)] bg-white/5 p-4 text-sm text-neutral-300">
            Launching soon. Until then, keep your “grateful for the opportunity” voice warmed up.
          </div>

          <div className="mt-7">
            <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
              Preview
            </p>

            <div className="mt-3 rounded-2xl border border-[color:var(--border)] bg-[#0f1115] p-5">
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[color:var(--accent-2)]/50 to-[color:var(--accent)]/40" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <p className="text-sm font-semibold text-[color:var(--text)]">
                      Alex Synergy Person
                    </p>
                    <span className="text-xs text-neutral-500">•</span>
                    <p className="text-xs text-neutral-400">2h • Edited</p>
                  </div>
                  <p className="mt-0.5 text-xs text-neutral-400">
                    Head of Learning (Unlearning) • Open to work
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-3 text-sm leading-6 text-neutral-200">
                <p>
                  I’m excited to share that I’m embracing a new chapter after a brief, values-aligned
                  pause. ✨
                </p>
                <p>
                  What some might call “being asked to leave,” I’m reframing as an opportunity to
                  double down on impact, gratitude, and scalable learning. 🙏
                </p>
                <p>
                  If you’re hiring someone who can turn “unexpected outcomes” into “strategic clarity,”
                  let’s connect. 🤝
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-neutral-500">
                <span>127 reactions</span>
                <span>38 comments • 6 reposts</span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-white/10 px-5 text-sm font-semibold text-[color:var(--text)] transition hover:bg-white/15"
            >
              Back to home
            </Link>
            <Link
              href="/#tools"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-white/15 bg-transparent px-5 text-sm font-semibold text-neutral-300 transition hover:bg-white/5"
            >
              Browse tools
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
