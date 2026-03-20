import Link from "next/link";

import { createClient } from "@/lib/supabase/server";

function truncateEmail(email: string) {
  const [local, domain] = email.split("@");
  if (!domain) return email;
  const safeLocal = local ?? "";
  if (safeLocal.length <= 10) return email;
  return `${safeLocal.slice(0, 7)}…@${domain}`;
}

export default async function SiteHeader() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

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

          {user ? (
            <Link
              href="/submit"
              className="relative text-neutral-300 transition after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-neutral-200 after:transition-transform hover:after:scale-x-100"
            >
              Submit
            </Link>
          ) : (
            <span className="relative">
              <span
                aria-disabled="true"
                title="Sign in to submit"
                className="cursor-not-allowed text-neutral-500"
              >
                Submit
              </span>
            </span>
          )}

          {user ? (
            <div className="flex items-center gap-3">
              <span
                className="hidden text-sm text-neutral-400 sm:inline"
                title={user.email ?? undefined}
              >
                {user.email ? truncateEmail(user.email) : "Signed in"}
              </span>
              <form action="/auth/sign-out" method="post">
                <button
                  type="submit"
                  className="inline-flex h-9 items-center justify-center rounded-xl border border-[color:var(--border)] bg-white/5 px-3 text-sm font-semibold text-neutral-200 transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/20"
                >
                  Sign out
                </button>
              </form>
            </div>
          ) : (
            <Link
              href="/auth/sign-in"
              className="inline-flex h-9 items-center justify-center rounded-xl bg-[color:var(--accent)] px-3 text-sm font-semibold text-black shadow-[0_10px_36px_rgba(255,92,0,0.18)] transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]/40"
            >
              Sign in
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
