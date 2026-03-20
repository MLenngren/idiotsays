import Link from "next/link";

import type { ReactNode } from "react";

type ToolCard = {
  title: string;
  description: string;
  href?: string;
  comingSoon?: boolean;
  icon: ReactNode;
};

export default function Home() {
  const tools: ToolCard[] = [
    {
      title: "LinkedIn Experience Creator",
      description:
        "Turn your worst moments into LinkedIn gold. Because every setback is just a pivot waiting to happen.",
      href: "/tools/linkedin-experience-creator",
      icon: (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="h-5 w-5"
          fill="none"
        >
          <path
            d="M12 2l1.1 3.4c.2.6.7 1.1 1.3 1.3L18 8l-3.6 1.3c-.6.2-1.1.7-1.3 1.3L12 14l-1.1-3.4c-.2-.6-.7-1.1-1.3-1.3L6 8l3.6-1.3c.6-.2 1.1-.7 1.3-1.3L12 2z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M5 14l.6 1.9c.1.4.4.7.8.8L8 17l-1.6.3c-.4.1-.7.4-.8.8L5 20l-.6-1.9c-.1-.4-.4-.7-.8-.8L2 17l1.6-.3c.4-.1.7-.4.8-.8L5 14z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      ),
    },
    {
      title: "Corporate Excuse Generator",
      description:
        "Generate professional explanations for unprofessional outcomes. Stakeholder-friendly, soul-hostile.",
      comingSoon: true,
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none">
          <path
            d="M9 7V6a3 3 0 013-3 3 3 0 013 3v1"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M6.5 8.5h11A2.5 2.5 0 0120 11v8A2.5 2.5 0 0117.5 21h-11A2.5 2.5 0 014 19v-8a2.5 2.5 0 012.5-2.5z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M9 14h6"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      title: "Meeting Bingo",
      description:
        "Printable dopamine for your next calendar hostage situation. Bring a pen. Lose hope.",
      comingSoon: true,
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none">
          <path
            d="M7 3v3M17 3v3"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M5 7.5h14A2.5 2.5 0 0121.5 10v9A2.5 2.5 0 0119 21.5H5A2.5 2.5 0 012.5 19v-9A2.5 2.5 0 015 7.5z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M7.5 12h3v3h-3v-3zm6 0h3v3h-3v-3z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      ),
    },
  ];

  return (
    <main className="flex-1">
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(1200px_600px_at_20%_10%,rgba(249,115,22,0.22),transparent_60%),radial-gradient(900px_450px_at_85%_30%,rgba(168,85,247,0.20),transparent_55%)]"
        />
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-14 sm:pb-20 sm:pt-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-300">
            <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--accent)]" />
            Dark humor. Clean interface.
          </div>

          <h1 className="mt-7 text-balance font-[var(--font-space-grotesk)] text-4xl font-bold tracking-tight text-[color:var(--text)] sm:text-5xl">
            Where bad decisions become great content.
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-lg leading-8 text-neutral-300">
            idiot says is a charming, slightly irreverent comedy platform built for people
            who cope by writing jokes. Tools, submissions, and satirical takes without the
            corporate optimism.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/tools/linkedin-experience-creator"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-[color:var(--accent)] px-5 text-sm font-semibold text-black shadow-[0_8px_30px_rgba(249,115,22,0.25)] transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]/40"
            >
              Try the LinkedIn Experience Creator
            </Link>
            <Link
              href="/#tools"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 px-5 text-sm font-semibold text-[color:var(--text)] transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/20"
            >
              Browse tools
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-[color:var(--bg-card)] p-5">
              <p className="text-sm font-semibold text-neutral-200">Polished, not polite</p>
              <p className="mt-1 text-sm leading-6 text-neutral-400">
                Clever humor with a dinner-party filter.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[color:var(--bg-card)] p-5">
              <p className="text-sm font-semibold text-neutral-200">Tiny tools</p>
              <p className="mt-1 text-sm leading-6 text-neutral-400">
                For resumes, meetings, and coping mechanisms.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[color:var(--bg-card)] p-5">
              <p className="text-sm font-semibold text-neutral-200">Community submissions</p>
              <p className="mt-1 text-sm leading-6 text-neutral-400">
                Coming soon. Prepare your best worst story.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="tools" className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-[var(--font-space-grotesk)] text-2xl font-bold tracking-tight text-[color:var(--text)]">
              Tools
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-400">
              A growing collection of small utilities for big feelings.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => {
            const content = (
              <>
                <div className="flex items-start justify-between gap-4">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[color:var(--text)]">
                    {tool.icon}
                  </div>
                  {tool.comingSoon ? (
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-neutral-300">
                      Coming soon
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-4 text-base font-semibold text-[color:var(--text)]">
                  {tool.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-neutral-400">
                  {tool.description}
                </p>
                <div className="mt-5 flex items-center justify-between text-sm">
                  <span className="font-semibold text-[color:var(--accent)]">
                    {tool.comingSoon ? "Read more" : "Open tool"}
                  </span>
                  <span aria-hidden="true" className="text-neutral-500">
                    →
                  </span>
                </div>
              </>
            );

            const className =
              "group relative rounded-2xl border border-white/10 bg-[color:var(--bg-card)] p-6 transition hover:border-white/15 hover:bg-white/[0.06] focus-within:ring-2 focus-within:ring-[color:var(--accent)]/30";

            if (tool.comingSoon || !tool.href) {
              return (
                <div key={tool.title} className={className} title="Coming soon">
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition" />
                  {content}
                </div>
              );
            }

            return (
              <Link
                key={tool.title}
                href={tool.href}
                className={className}
                aria-label={`Open ${tool.title}`}
              >
                {content}
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="rounded-2xl border border-white/10 bg-[color:var(--bg-card)] p-7 sm:p-10">
          <h2 className="font-[var(--font-space-grotesk)] text-2xl font-bold tracking-tight text-[color:var(--text)]">
            Got something funny? Share it with us.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-neutral-400">
            Soon you’ll be able to submit funny stories, images, and links. For now, enjoy
            the tools and practice writing your apology to the internet.
          </p>
          <button
            type="button"
            disabled
            title="Coming soon"
            className="mt-7 inline-flex h-11 cursor-not-allowed items-center justify-center rounded-xl border border-white/10 bg-white/5 px-5 text-sm font-semibold text-neutral-500"
          >
            Sign in to submit
          </button>
        </div>
      </section>
    </main>
  );
}
