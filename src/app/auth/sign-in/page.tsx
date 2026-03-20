"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useState } from "react";

import { createClient } from "@/lib/supabase/client";

function SignInPageInner() {
  const searchParams = useSearchParams();
  const initialError = searchParams.get("error");

  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(initialError);

  const trimmed = email.trim();
  const canSubmit = trimmed.length > 3 && trimmed.includes("@") && !isLoading;

  const handleSubmit = useCallback(async () => {
    if (!canSubmit) return;
    setIsLoading(true);
    setError(null);

    try {
      const redirectTo = `${window.location.origin}/auth/callback`;
      const supabase = createClient();
      const { error: signInError } = await supabase.auth.signInWithOtp({
        email: trimmed,
        options: {
          emailRedirectTo: redirectTo,
        },
      });

      if (signInError) throw new Error(signInError.message);
      setSent(true);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, [canSubmit, trimmed]);

  return (
    <main className="flex-1">
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="mx-auto max-w-xl">
          <div className="stagger-fade">
            <h1 className="text-balance [font-family:var(--font-instrument-serif)] italic text-4xl tracking-tight text-[color:var(--text)] sm:text-5xl">
              Sign in
            </h1>
            <p className="mt-4 text-sm leading-6 text-[color:var(--text-secondary)]">
              We’ll email you a magic link. No passwords. No dignity.
            </p>

            <div className="mt-8 rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-card)] p-6 sm:p-8">
              {sent ? (
                <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-neutral-200">
                  Check your email! We sent you a magic link.
                </div>
              ) : (
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    void handleSubmit();
                  }}
                >
                  <label className="block text-sm font-semibold text-neutral-200">
                    Email
                    <input
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="you@domain.com"
                      className="mt-2 block w-full rounded-xl border border-white/10 bg-[#1a1a1a] px-4 py-3 text-sm text-[color:var(--text)] placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]/40"
                    />
                  </label>

                  <button
                    type="submit"
                    disabled={!canSubmit}
                    className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-xl bg-[color:var(--accent)] px-5 text-sm font-semibold text-black shadow-[0_10px_36px_rgba(255,92,0,0.22)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]/40"
                  >
                    {isLoading ? "Sending…" : "Send magic link"}
                  </button>
                </form>
              )}

              {error ? (
                <div className="mt-4 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-200">
                  {error}
                </div>
              ) : null}

              <div className="mt-6 flex items-center justify-between text-sm">
                <Link href="/" className="text-neutral-400 transition hover:text-neutral-200">
                  ← Back to home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function SignInPage() {
  return (
    <Suspense
      fallback={
        <main className="flex-1">
          <section className="mx-auto max-w-6xl px-4 py-14">
            <div className="mx-auto max-w-xl">
              <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-card)] p-6 text-sm text-neutral-300">
                Loading...
              </div>
            </div>
          </section>
        </main>
      }
    >
      <SignInPageInner />
    </Suspense>
  );
}
