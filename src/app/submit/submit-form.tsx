"use client";

import { useRouter } from "next/navigation";
import { useCallback, useMemo, useState } from "react";

import { createClient } from "@/lib/supabase/client";
import type { SubmissionType } from "@/lib/types";

const TITLE_MAX = 100;
const CONTENT_MAX = 2000;

function isValidHttpUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export default function SubmitForm() {
  const router = useRouter();

  const [type, setType] = useState<SubmissionType>("story");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [url, setUrl] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const showContent = type === "story" || type === "tool_idea";
  const showUrl = type === "image" || type === "link";

  const trimmedTitle = title.trim();
  const trimmedContent = content.trim();
  const trimmedUrl = url.trim();

  const urlLabel = useMemo(() => {
    if (type === "image") return "Image URL";
    if (type === "link") return "Link URL";
    return "URL";
  }, [type]);

  const canSubmit = useMemo(() => {
    if (isLoading) return false;
    if (!trimmedTitle || trimmedTitle.length > TITLE_MAX) return false;
    if (type === "story" && (!trimmedContent || trimmedContent.length > CONTENT_MAX)) return false;
    if (type === "tool_idea" && trimmedContent.length > CONTENT_MAX) return false;
    if (showUrl && (!trimmedUrl || !isValidHttpUrl(trimmedUrl))) return false;
    return true;
  }, [isLoading, showUrl, trimmedContent, trimmedTitle, trimmedUrl, type]);

  const submit = useCallback(async () => {
    if (!canSubmit) return;
    setIsLoading(true);
    setError(null);

    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/auth/sign-in");
        return;
      }

      const payload = {
        user_id: user.id,
        type,
        title: trimmedTitle,
        content: showContent ? (trimmedContent ? trimmedContent : null) : null,
        url: type === "link" ? trimmedUrl : null,
        image_url: type === "image" ? trimmedUrl : null,
      };

      const { error: insertError } = await supabase.from("submissions").insert(payload);
      if (insertError) throw new Error(insertError.message);

      setSuccess(true);
      setTitle("");
      setContent("");
      setUrl("");
      router.refresh();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, [canSubmit, router, showContent, trimmedContent, trimmedTitle, trimmedUrl, type]);

  if (success) {
    return (
      <div className="rounded-xl border border-white/10 bg-white/5 p-5 text-sm text-neutral-200">
        <p className="font-semibold">Thanks! Your submission is pending review.</p>
        <button
          type="button"
          onClick={() => {
            setSuccess(false);
            setError(null);
          }}
          className="mt-4 inline-flex h-11 items-center justify-center rounded-xl border border-[color:var(--border)] bg-transparent px-5 text-sm font-semibold text-neutral-200 transition hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-white/20"
        >
          Submit another
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        void submit();
      }}
      className="space-y-5"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-neutral-200">
          Type
          <select
            value={type}
            onChange={(event) => setType(event.target.value as SubmissionType)}
            className="mt-2 block w-full rounded-xl border border-white/10 bg-[#1a1a1a] px-4 py-3 text-sm text-[color:var(--text)] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]/40"
          >
            <option value="story">Story</option>
            <option value="image">Image / Link — Image</option>
            <option value="link">Image / Link — Link</option>
            <option value="tool_idea">Tool idea</option>
          </select>
        </label>

        <label className="block text-sm font-semibold text-neutral-200">
          Title
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength={TITLE_MAX}
            required
            placeholder="Give it a headline (required)"
            className="mt-2 block w-full rounded-xl border border-white/10 bg-[#1a1a1a] px-4 py-3 text-sm text-[color:var(--text)] placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]/40"
          />
          <span className="mt-1 block text-xs text-neutral-500">{trimmedTitle.length}/{TITLE_MAX}</span>
        </label>
      </div>

      {showContent ? (
        <label className="block text-sm font-semibold text-neutral-200">
          Content
          <textarea
            value={content}
            onChange={(event) => setContent(event.target.value)}
            maxLength={CONTENT_MAX}
            required={type === "story"}
            placeholder={type === "story" ? "Tell the story (required)" : "Describe the idea (optional)"}
            rows={6}
            className="mt-2 block w-full resize-none rounded-xl border border-white/10 bg-[#1a1a1a] px-4 py-3 text-sm text-[color:var(--text)] placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]/40"
          />
          <span className="mt-1 block text-xs text-neutral-500">{trimmedContent.length}/{CONTENT_MAX}</span>
        </label>
      ) : null}

      {showUrl ? (
        <label className="block text-sm font-semibold text-neutral-200">
          {urlLabel}
          <input
            type="url"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            required
            placeholder="https://"
            className="mt-2 block w-full rounded-xl border border-white/10 bg-[#1a1a1a] px-4 py-3 text-sm text-[color:var(--text)] placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]/40"
          />
          <span className="mt-1 block text-xs text-neutral-500">Must be a valid http(s) URL.</span>
        </label>
      ) : null}

      <button
        type="submit"
        disabled={!canSubmit}
        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[color:var(--accent)] px-5 text-sm font-semibold text-black shadow-[0_10px_36px_rgba(255,92,0,0.22)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]/40"
      >
        {isLoading ? (
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black"
            />
            Submitting…
          </span>
        ) : (
          "Submit"
        )}
      </button>

      {error ? (
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-200">
          {error}
        </div>
      ) : null}
    </form>
  );
}
