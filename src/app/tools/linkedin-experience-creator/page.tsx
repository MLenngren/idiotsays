"use client";

import Link from "next/link";
import { useCallback, useMemo, useRef, useState } from "react";

const MAX_CHARS = 500;

const EXAMPLES = [
  "I got arrested for fraud",
  "I was fired on my first day",
  "I crashed the production database",
  "My startup ran out of money",
  "I got caught sleeping in a meeting",
];

type ApiSuccess = { post: string };
type ApiError = { error: string };

export default function LinkedInExperienceCreatorPage() {
  const [input, setInput] = useState("");
  const [post, setPost] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const copiedTimeoutRef = useRef<number | null>(null);

  const remaining = MAX_CHARS - input.length;
  const canGenerate = input.trim().length > 0 && !isLoading;

  const truncatedForX = useMemo(() => {
    if (!post) return "";
    const suffix = "\n\nGenerated with idiotsays.com";
    const max = 250;
    const base = post.replace(/\s+/g, " ").trim();
    if (base.length + suffix.length <= max) return base + suffix;
    return base.slice(0, Math.max(0, max - suffix.length - 1)).trimEnd() + "…" + suffix;
  }, [post]);

  const handleCopy = useCallback(async () => {
    if (!post) return;
    try {
      await navigator.clipboard.writeText(post);
      setCopied(true);
      if (copiedTimeoutRef.current) window.clearTimeout(copiedTimeoutRef.current);
      copiedTimeoutRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setError("Could not copy to clipboard. Your browser may be blocking it.");
    }
  }, [post]);

  const handleShareOnX = useCallback(() => {
    if (!post) return;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(truncatedForX)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }, [post, truncatedForX]);

  const generate = useCallback(async () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    setIsLoading(true);
    setError(null);
    setCopied(false);
    setPost(null);

    try {
      const res = await fetch("/api/generate-linkedin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input: trimmed }),
      });

      const data = (await res.json().catch(() => null)) as ApiSuccess | ApiError | null;

      if (!res.ok) {
        const message = data && "error" in data ? data.error : "Something went wrong.";
        throw new Error(message);
      }

      if (!data || !("post" in data) || typeof data.post !== "string") {
        throw new Error("Unexpected response from server.");
      }

      setPost(data.post);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, [input, isLoading]);

  const reset = useCallback(() => {
    setInput("");
    setPost(null);
    setError(null);
    setIsLoading(false);
    setCopied(false);
  }, []);

  return (
    <main className="flex-1">
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(1200px_600px_at_20%_10%,rgba(255,92,0,0.16),transparent_60%),radial-gradient(900px_450px_at_85%_30%,rgba(192,132,252,0.12),transparent_55%),radial-gradient(800px_420px_at_70%_90%,rgba(34,211,238,0.08),transparent_60%)]"
        />

        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:py-20">
          <div className="relative overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-card)] p-7 sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-6 -top-10 select-none text-[10rem] leading-none text-white/[0.035] [font-family:var(--font-instrument-serif)] italic"
            >
              “
            </div>

            <div className="stagger-fade">
              <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
                Tool
              </p>
              <h1 className="mt-3 text-balance [font-family:var(--font-instrument-serif)] italic text-4xl tracking-tight text-[color:var(--text)]">
                LinkedIn Experience Creator
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-[color:var(--text-secondary)]">
                Turn your worst moments into LinkedIn gold. Because every setback is just a pivot
                waiting to happen.
              </p>

              <div className="mt-8 grid gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-[color:var(--border)] bg-black/25 p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-sm font-semibold text-[color:var(--text)]">
                        What happened to you?
                      </h2>
                      <p className="mt-1 text-xs leading-5 text-[color:var(--text-secondary)]">
                        Keep it short. The more catastrophic, the more inspiring the pivot narrative.
                      </p>
                    </div>
                    <div className="text-xs tabular-nums text-neutral-400">
                      {input.length}/{MAX_CHARS}
                    </div>
                  </div>

                  <div className="mt-4">
                    <textarea
                      value={input}
                      onChange={(event) => setInput(event.target.value.slice(0, MAX_CHARS))}
                      maxLength={MAX_CHARS}
                      placeholder="I got fired for replying-all with a meme"
                      className="min-h-[150px] w-full resize-none rounded-xl border border-[color:var(--border)] bg-[color:var(--bg)]/60 px-4 py-3 text-sm leading-6 text-[color:var(--text)] shadow-inner outline-none transition focus:border-[color:var(--border-hover)] focus:ring-2 focus:ring-[color:var(--accent)]/20"
                    />
                    <div className="mt-2 flex items-center justify-between gap-3 text-xs text-neutral-500">
                      <span>{remaining < 0 ? "Too long" : `${remaining} characters left`}</span>
                      {error ? (
                        <span className="text-red-400">{error}</span>
                      ) : (
                        <span className="text-neutral-500">Public tool • No login</span>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <button
                      type="button"
                      disabled={!canGenerate}
                      onClick={generate}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[color:var(--accent)] px-5 text-sm font-semibold text-black shadow-[0_10px_36px_rgba(255,92,0,0.22)] transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transform-none"
                    >
                      {isLoading ? (
                        <span className="inline-flex items-center gap-2">
                          <span
                            aria-hidden="true"
                            className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black"
                          />
                          Crafting your pivot narrative...
                        </span>
                      ) : (
                        "Generate"
                      )}
                    </button>

                    <Link
                      href="/"
                      className="inline-flex h-11 items-center justify-center rounded-xl border border-[color:var(--border)] bg-white/5 px-5 text-sm font-semibold text-[color:var(--text)] transition hover:bg-white/10"
                    >
                      Back to home
                    </Link>
                  </div>

                  <div className="mt-5">
                    <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
                      Examples
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {EXAMPLES.map((example) => (
                        <button
                          key={example}
                          type="button"
                          onClick={() => setInput(example)}
                          disabled={isLoading}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-neutral-200 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {example}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-[color:var(--border)] bg-black/25 p-5 sm:p-6">
                  <h2 className="text-sm font-semibold text-[color:var(--text)]">Your masterpiece</h2>
                  <p className="mt-1 text-xs leading-5 text-[color:var(--text-secondary)]">
                    Styled like LinkedIn, powered by delusion.
                  </p>

                  <div className="mt-4">
                    {isLoading ? (
                      <div className="animate-pulse rounded-2xl bg-[#f3f2ef] p-5 shadow-[0_18px_50px_rgba(0,0,0,0.25)]">
                        <div className="flex items-start gap-3">
                          <div className="h-10 w-10 rounded-full bg-neutral-300" />
                          <div className="flex-1 space-y-2">
                            <div className="h-3 w-32 rounded bg-neutral-300" />
                            <div className="h-2.5 w-44 rounded bg-neutral-300/90" />
                          </div>
                        </div>
                        <div className="mt-4 space-y-3">
                          <div className="h-3 w-full rounded bg-neutral-300/90" />
                          <div className="h-3 w-11/12 rounded bg-neutral-300/90" />
                          <div className="h-3 w-10/12 rounded bg-neutral-300/90" />
                          <div className="h-3 w-9/12 rounded bg-neutral-300/90" />
                        </div>
                        <div className="mt-5 h-px w-full bg-neutral-300/60" />
                        <div className="mt-3 h-3 w-40 rounded bg-neutral-300/80" />
                      </div>
                    ) : post ? (
                      <div className="motion-safe:animate-[fade-up_700ms_cubic-bezier(0.2,0.8,0.2,1)_both] rounded-2xl bg-[#f3f2ef] p-5 text-[#1f1f1f] shadow-[0_18px_50px_rgba(0,0,0,0.25)]">
                        <div className="flex items-start gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-300">
                            <svg
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                              className="h-5 w-5 text-neutral-600"
                              fill="currentColor"
                            >
                              <path d="M12 12a4.2 4.2 0 1 0-4.2-4.2A4.2 4.2 0 0 0 12 12zm0 2c-4.3 0-7.8 2.3-7.8 5.1 0 .5.4.9.9.9h13.8c.5 0 .9-.4.9-.9 0-2.8-3.5-5.1-7.8-5.1z" />
                            </svg>
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                              <p className="text-sm font-semibold">You</p>
                              <span className="text-xs text-neutral-600">•</span>
                              <p className="text-xs text-neutral-600">Professional Pivoter · 1st</p>
                            </div>
                            <p className="mt-0.5 text-xs text-neutral-600">
                              Growth Enthusiast • Open to “new chapters”
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 whitespace-pre-wrap text-sm leading-6 text-[#1f1f1f]">
                          {post}
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-black/10 pt-3 text-xs text-neutral-700">
                          <span>👍 47 &nbsp; 💡 12 &nbsp; ❤️ 8</span>
                          <span>2 comments • 1 repost</span>
                        </div>
                      </div>
                    ) : (
                      <div className="rounded-2xl border border-dashed border-white/10 bg-white/5 p-6 text-sm text-neutral-400">
                        Your LinkedIn masterpiece will appear here.
                      </div>
                    )}
                  </div>

                  <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <button
                      type="button"
                      onClick={handleCopy}
                      disabled={!post || isLoading}
                      className="inline-flex h-11 items-center justify-center rounded-xl border border-[color:var(--border)] bg-white/5 px-5 text-sm font-semibold text-[color:var(--text)] transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {copied ? "Copied!" : "Copy to clipboard"}
                    </button>
                    <button
                      type="button"
                      onClick={handleShareOnX}
                      disabled={!post || isLoading}
                      className="inline-flex h-11 items-center justify-center rounded-xl border border-[color:var(--border)] bg-transparent px-5 text-sm font-semibold text-neutral-300 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Share on X
                    </button>
                    <button
                      type="button"
                      onClick={reset}
                      disabled={isLoading}
                      className="inline-flex h-11 items-center justify-center rounded-xl bg-white/10 px-5 text-sm font-semibold text-[color:var(--text)] transition hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Generate another
                    </button>
                  </div>

                  {error ? (
                    <div className="mt-4 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-200">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <p>{error}</p>
                        <button
                          type="button"
                          onClick={generate}
                          disabled={isLoading || input.trim().length === 0}
                          className="inline-flex h-10 items-center justify-center rounded-xl bg-red-500/20 px-4 text-sm font-semibold text-red-50 transition hover:bg-red-500/30 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          Retry
                        </button>
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/#tools"
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-white/15 bg-transparent px-5 text-sm font-semibold text-neutral-300 transition hover:bg-white/5"
                >
                  Browse tools
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
