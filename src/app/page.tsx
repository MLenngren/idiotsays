export default function Home() {
  return (
    <main className="flex-1">
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
		      className="pointer-events-none absolute inset-0 bg-[radial-gradient(1200px_600px_at_20%_10%,rgba(255,92,0,0.20),transparent_60%),radial-gradient(900px_450px_at_85%_30%,rgba(192,132,252,0.16),transparent_55%),radial-gradient(800px_420px_at_70%_90%,rgba(34,211,238,0.10),transparent_60%)]"
        />
		    <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-16 sm:pb-24 sm:pt-24">
		      <div
		        aria-hidden="true"
		        className="pointer-events-none absolute -left-8 top-2 select-none text-[11rem] leading-none text-white/[0.04] [font-family:var(--font-instrument-serif)] italic sm:text-[14rem]"
		      >
		        »
		      </div>

		      <div className="stagger-fade relative">
		        <div className="inline-flex items-center gap-2 rounded-full border border-[color:var(--border)] bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-neutral-300">
		          <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--accent)]" />
		          Coming soon
		        </div>

		        <h1 className="mt-8 text-balance text-5xl tracking-tight text-[color:var(--text)] sm:text-6xl lg:text-7xl">
		          <span className="[font-family:var(--font-marker)]">idiot</span>{" "}
		          <span className="italic [font-family:var(--font-instrument-serif)] text-[color:var(--accent)]">
		            says
		          </span>
		        </h1>

		        <p className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-[color:var(--text-secondary)]">
		          Currently between bad decisions. Something funny is on the way.
		        </p>

		        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
		          <a
		            href="mailto:marcus@lenngren.com"
		            className="inline-flex h-11 items-center justify-center rounded-xl bg-[color:var(--accent)] px-5 text-sm font-semibold text-black shadow-[0_10px_36px_rgba(255,92,0,0.28)] transition-transform duration-200 ease-out hover:brightness-110 hover:-translate-y-0.5 hover:-rotate-1 hover:skew-x-[-2deg] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]/40 motion-reduce:transform-none motion-reduce:transition-none"
		          >
		            Get in touch
		          </a>
		          <div className="text-sm text-neutral-400">
		            Or email{" "}
		            <a
		              className="font-semibold text-neutral-200 underline underline-offset-4 decoration-white/20 hover:decoration-white/50"
		              href="mailto:marcus@lenngren.com"
		            >
		              marcus@lenngren.com
		            </a>
		          </div>
		        </div>
		      </div>
		    </div>
      </section>
    </main>
  );
}
