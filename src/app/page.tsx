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
	          className="pointer-events-none absolute inset-0 bg-[radial-gradient(1200px_600px_at_20%_10%,rgba(255,92,0,0.20),transparent_60%),radial-gradient(900px_450px_at_85%_30%,rgba(192,132,252,0.16),transparent_55%),radial-gradient(800px_420px_at_70%_90%,rgba(34,211,238,0.10),transparent_60%)]"
        />
	        <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-14 sm:pb-20 sm:pt-20">
	          <div
	            aria-hidden="true"
	            className="pointer-events-none absolute -left-8 top-2 select-none text-[11rem] leading-none text-white/[0.04] [font-family:var(--font-instrument-serif)] italic sm:text-[14rem]"
	          >
	            »
	          </div>

	          <div className="stagger-fade">
	            <h1 className="text-balance [font-family:var(--font-instrument-serif)] italic text-5xl tracking-tight text-[color:var(--text)] sm:text-6xl lg:text-7xl">
	              Where <span className="struck">bad decisions</span>{" "}
	              <em className="not-italic [font-family:var(--font-dm-sans)] font-semibold">
	                pivots
	              </em>{" "}
	              become great content.
	            </h1>
	            <p className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-[color:var(--text-secondary)]">
	              idiot says is a charmingly unhinged comedy platform for people who cope by
	              writing jokes. Tools, submissions, and satirical takes — polished enough to
	              share, messy enough to feel true.
	            </p>

	            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
	              <Link
	                href="/tools/linkedin-experience-creator"
	                className="inline-flex h-11 items-center justify-center rounded-xl bg-[color:var(--accent)] px-5 text-sm font-semibold text-black shadow-[0_10px_36px_rgba(255,92,0,0.28)] transition-transform duration-200 ease-out hover:brightness-110 hover:-translate-y-0.5 hover:-rotate-1 hover:skew-x-[-2deg] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]/40 motion-reduce:transform-none motion-reduce:transition-none"
	              >
	                Try the LinkedIn Experience Creator
	              </Link>
	              <Link
	                href="/#tools"
	                className="inline-flex h-11 items-center justify-center rounded-xl border border-[color:var(--border)] bg-white/5 px-5 text-sm font-semibold text-[color:var(--text)] transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/20 motion-reduce:transition-none"
	              >
	                Browse tools
	              </Link>
	            </div>
	          </div>
	        </div>
      </section>

      <section id="tools" className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
	            <h2 className="text-balance [font-family:var(--font-instrument-serif)] italic text-3xl tracking-tight text-[color:var(--text)]">
	              Tools for <span className="struck">coping</span> thriving
	            </h2>
	            <p className="mt-2 max-w-2xl text-sm leading-6 text-[color:var(--text-secondary)]">
	              Small utilities for big feelings. Carefully typeset. Questionably motivated.
	            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
	          {tools.map((tool, index) => {
	            const tiltClasses = [
	              "hover:rotate-[-0.7deg]",
	              "hover:rotate-[0.8deg]",
	              "hover:rotate-[-0.4deg]",
	            ];

	            const isFeatured = tool.href === "/tools/linkedin-experience-creator";

	            const content = (
	              <>
	                <div
	                  aria-hidden="true"
	                  className={`absolute inset-x-0 top-0 h-0.5 rounded-t-2xl ${tool.comingSoon ? "bg-white/10" : "bg-[color:var(--accent)]"}`}
	                />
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
	                <p className="mt-2 text-sm leading-6 text-[color:var(--text-secondary)]">
	                  {tool.description}
	                </p>
	                <div className="mt-5 flex items-center justify-between text-sm">
	                  <span
	                    className={`font-semibold ${tool.comingSoon ? "text-neutral-500" : "text-[color:var(--accent)]"}`}
	                  >
	                    {tool.comingSoon ? "Coming soon" : "Open tool"}
	                  </span>
	                  {!tool.comingSoon ? (
	                    <span aria-hidden="true" className="text-neutral-500">
	                      →
	                    </span>
	                  ) : null}
	                </div>
	              </>
	            );

	            const baseClassName =
	              "group relative rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-card)] p-6 focus-within:ring-2 focus-within:ring-[color:var(--accent)]/30";

	            const interactiveClassName = `transition duration-200 ease-out will-change-transform hover:border-[color:var(--border-hover)] hover:bg-[color:var(--bg-card-hover)] hover:-translate-y-0.5 hover:shadow-[0_18px_55px_rgba(0,0,0,0.55)] ${tiltClasses[index % tiltClasses.length]} motion-reduce:transform-none motion-reduce:transition-none`;

	            const featuredClassName =
	              "lg:col-span-2 overflow-hidden ring-1 ring-[color:var(--accent)]/20 before:absolute before:inset-0 before:pointer-events-none before:bg-[radial-gradient(800px_400px_at_15%_25%,rgba(34,211,238,0.14),transparent_55%),radial-gradient(900px_450px_at_85%_35%,rgba(255,92,0,0.14),transparent_55%)]";

	            if (tool.comingSoon || !tool.href) {
	              return (
	                <div
	                  key={tool.title}
	                  className={`${baseClassName} opacity-55`}
	                  title="Coming soon"
	                >
	                  <div className="relative z-10">{content}</div>
	                </div>
	              );
	            }

	            return (
	              <Link
	                key={tool.title}
	                href={tool.href}
	                className={`${baseClassName} ${interactiveClassName} ${isFeatured ? featuredClassName : ""}`}
	                aria-label={`Open ${tool.title}`}
	              >
	                <div className="relative z-10">{content}</div>
	              </Link>
	            );
	          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
	        <div className="relative overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-card)] p-7 sm:p-10">
	          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-[color:var(--accent-3)]" />
	          <h2 className="text-2xl tracking-tight text-[color:var(--text)] [font-family:var(--font-marker)] sm:text-3xl">
	            Got something funny?{" "}
	            <span className="relative inline-block after:absolute after:left-0 after:-bottom-1 after:h-[3px] after:w-full after:bg-[color:var(--accent)]/25 after:rotate-[-1deg]">
	              Send it.
	            </span>
	          </h2>
	          <p className="mt-4 max-w-2xl text-sm leading-6 text-[color:var(--text-secondary)]">
		            Sign in to submit stories, images, links, or tool ideas. Your submissions will
		            show up here once they’re approved.
	          </p>
		          <Link
		            href="/auth/sign-in"
		            className="mt-7 inline-flex h-11 items-center justify-center rounded-xl bg-[color:var(--accent)] px-5 text-sm font-semibold text-black shadow-[0_10px_36px_rgba(255,92,0,0.22)] transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]/40"
		          >
		            Sign in to submit
		          </Link>
        </div>
      </section>
    </main>
  );
}
