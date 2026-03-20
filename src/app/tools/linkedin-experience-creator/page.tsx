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
        <div className="rounded-2xl border border-white/10 bg-[color:var(--bg-card)] p-8 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
            Tool
          </p>
          <h1 className="mt-3 font-[var(--font-space-grotesk)] text-3xl font-bold tracking-tight text-[color:var(--text)]">
            LinkedIn Experience Creator
          </h1>
          <p className="mt-4 text-sm leading-6 text-neutral-400">
            Turn your worst moments into LinkedIn gold. Because every setback is just a pivot
            waiting to happen.
          </p>

          <div className="mt-7 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-neutral-300">
	          Launching soon. Please practice your “gratitude for the journey” in the meantime.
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
