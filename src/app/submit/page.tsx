import Link from "next/link";
import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import type { Submission, SubmissionStatus, SubmissionType } from "@/lib/types";

import SubmitForm from "./submit-form";

const TYPE_LABEL: Record<SubmissionType, string> = {
  story: "Story",
  image: "Image",
  link: "Link",
  tool_idea: "Tool idea",
};

const STATUS_STYLES: Record<SubmissionStatus, string> = {
  pending: "bg-[color:var(--accent)] text-black",
  approved: "bg-emerald-400 text-black",
  rejected: "bg-red-500 text-white",
};

function formatDate(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
}

export default async function SubmitPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/auth/sign-in");

  const { data, error } = await supabase
    .from("submissions")
    .select("id,user_id,type,title,content,url,image_url,status,created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const submissions = (data ?? []) as Submission[];

  return (
    <main className="flex-1">
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="mx-auto max-w-3xl">
          <div className="stagger-fade">
            <h1 className="text-balance [font-family:var(--font-instrument-serif)] italic text-4xl tracking-tight text-[color:var(--text)] sm:text-5xl">
              Submit
            </h1>
            <p className="mt-4 text-sm leading-6 text-[color:var(--text-secondary)]">
              Send a story, an image, a link, or a tool idea. We’ll review it and publish the
              good ones. (The bad ones too, probably. It’s on-brand.)
            </p>

            <div className="mt-8 rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-card)] p-6 sm:p-8">
              <SubmitForm />
            </div>

            <div className="mt-10">
              <div className="flex items-end justify-between gap-4">
                <h2 className="text-xl tracking-tight text-[color:var(--text)] [font-family:var(--font-marker)]">
                  My submissions
                </h2>
                <Link href="/" className="text-sm text-neutral-400 transition hover:text-neutral-200">
                  ← Back to home
                </Link>
              </div>

              {error ? (
                <div className="mt-4 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-200">
                  Couldn’t load your submissions. {error.message}
                </div>
              ) : null}

              {submissions.length === 0 ? (
                <p className="mt-4 text-sm text-[color:var(--text-secondary)]">
                  You haven’t submitted anything yet.
                </p>
              ) : (
                <ul className="mt-4 divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-black/20">
                  {submissions.map((submission) => (
                    <li key={submission.id} className="p-4 sm:p-5">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="text-sm font-semibold text-[color:var(--text)]">
                            {submission.title}
                          </p>
                          <p className="mt-1 text-xs text-neutral-400">
                            {formatDate(submission.created_at)}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-neutral-200">
                            {TYPE_LABEL[submission.type]}
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${STATUS_STYLES[submission.status]}`}
                          >
                            {submission.status}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
