import { PenLine, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useApp } from "../../context/AppContext";
import type { PostTag } from "../../types";
import { Avatar } from "../shared/Avatar";

const TAG_OPTIONS: PostTag[] = [
  "Engineering",
  "Design",
  "Product",
  "Career",
  "Research",
  "Leadership",
];

const MAX_LENGTH = 1000;

export function PostComposer() {
  const { currentUser, createPost } = useApp();
  const [expanded, setExpanded] = useState(false);
  const [content, setContent] = useState("");
  const [tag, setTag] = useState<PostTag>("Engineering");
  const [error, setError] = useState<string | null>(null);

  const remaining = MAX_LENGTH - content.length;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = content.trim();
    if (trimmed.length < 8) {
      setError("Write at least 8 characters before publishing.");
      return;
    }
    createPost(trimmed, tag);
    setContent("");
    setError(null);
    setExpanded(false);
  };

  return (
    <section className="card p-4">
      <div className="flex items-start gap-3">
        <Avatar
          name={currentUser.name}
          tone={currentUser.avatarTone}
          size="md"
        />

        {!expanded ? (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="flex h-11 flex-1 items-center gap-2 rounded-md border border-line bg-surface-muted px-3.5 text-left text-[13.5px] text-ink-secondary transition hover:border-line-strong hover:bg-surface-hover hover:text-ink"
          >
            <PenLine className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
            <span>Share an update, lesson, or project note...</span>
          </button>
        ) : (
          <form onSubmit={handleSubmit} className="min-w-0 flex-1 space-y-3">
            <div>
              <label htmlFor="post-composer-input" className="sr-only">
                Write your post
              </label>
              <textarea
                id="post-composer-input"
                autoFocus
                rows={4}
                maxLength={MAX_LENGTH}
                value={content}
                onChange={(event) => {
                  setContent(event.target.value);
                  if (error) setError(null);
                }}
                placeholder="What are you building, learning, or thinking through this week?"
                className="w-full resize-y rounded-md border border-line-strong bg-surface px-3.5 py-2.5 text-[14px] leading-relaxed text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
              />
              {error && (
                <p role="alert" className="mt-1.5 text-[12.5px] font-medium text-danger">
                  {error}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-2">
                <label
                  htmlFor="post-tag-select"
                  className="text-[12px] font-medium text-ink-secondary"
                >
                  Topic
                </label>
                <select
                  id="post-tag-select"
                  value={tag}
                  onChange={(event) => setTag(event.target.value as PostTag)}
                  className="rounded-md border border-line bg-surface-muted px-2.5 py-1.5 text-[12.5px] font-medium text-ink focus:border-accent focus:bg-surface focus:outline-none"
                >
                  {TAG_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <span
                  className={`text-[12px] tabular-nums ${
                    remaining < 80 ? "text-amber-ink" : "text-ink-muted"
                  }`}
                >
                  {remaining} left
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setExpanded(false);
                    setError(null);
                  }}
                  className="rounded-md px-3 py-1.5 text-[13px] font-medium text-ink-secondary transition hover:bg-surface-hover hover:text-ink"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-md bg-accent px-3.5 py-1.5 text-[13px] font-medium text-white transition hover:bg-accent-hover"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  Post
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
