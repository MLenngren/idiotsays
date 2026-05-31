import CurrentYear from "@/components/current-year";

export default function SiteFooter() {
  return (
    <footer className="relative">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[color:var(--accent)] via-white/10 to-transparent" />
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-neutral-400">
          © <CurrentYear /> idiot says. Coming soon.
        </p>
        <a
          className="text-sm font-semibold text-neutral-300 underline underline-offset-4 decoration-white/15 hover:decoration-white/40"
          href="mailto:marcus@lenngren.com"
        >
          marcus@lenngren.com
        </a>
      </div>
    </footer>
  );
}
