import {
  Bookmark,
  MessageSquare,
  Send,
  ThumbsUp,
  Trash2,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import type { AvatarTone, Post } from "../../types";
import { formatRelativeTime } from "../../utils/format";
import { Avatar } from "../shared/Avatar";

const ATTACHMENT_ACCENT: Record<AvatarTone, string> = {
  spruce: "border-l-[#0f5c57]",
  slate: "border-l-[#3f4b56]",
  terracotta: "border-l-[#9a4a31]",
  plum: "border-l-[#5a3e5e]",
  ochre: "border-l-[#8a6116]",
  cobalt: "border-l-[#294c7a]",
  moss: "border-l-[#3c5a40]",
  charcoal: "border-l-[#2c2a27]",
};

interface PostCardProps {
  post: Post;
  defaultShowComments?: boolean;
}

export function PostCard({
  post,
  defaultShowComments = false,
}: PostCardProps) {
  const {
    currentUser,
    getMemberById,
    connections,
    toggleLike,
    toggleBookmark,
    addComment,
    deletePost,
    toggleConnection,
  } = useApp();

  const [showComments, setShowComments] = useState(defaultShowComments);
  const [commentText, setCommentText] = useState("");
  const [commentError, setCommentError] = useState<string | null>(null);

  const author = getMemberById(post.authorId);
  if (!author) return null;

  const isMine = author.id === currentUser.id;
  const isLiked = post.likedByIds.includes(currentUser.id);
  const connectionStatus = connections[author.id] ?? "none";

  const handleCommentSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = commentText.trim();
    if (!trimmed) {
      setCommentError("Enter a comment before posting.");
      return;
    }
    addComment(post.id, trimmed);
    setCommentText("");
    setCommentError(null);
    setShowComments(true);
  };

  return (
    <article className="card overflow-hidden">
      <div className="p-4 sm:p-5">
        {/* Author Header */}
        <header className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <Link
              to={`/profile/${author.id}`}
              className="shrink-0 rounded-full"
            >
              <Avatar name={author.name} tone={author.avatarTone} size="md" />
            </Link>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <Link
                  to={`/profile/${author.id}`}
                  className="truncate text-[14px] font-semibold text-ink hover:text-accent hover:underline"
                >
                  {author.name}
                </Link>
                {!isMine && connectionStatus === "connected" && (
                  <span className="text-[11.5px] font-medium text-ink-muted">
                    · Connected
                  </span>
                )}
              </div>
              <p className="line-clamp-1 text-[12.5px] text-ink-secondary">
                {author.headline}
              </p>
              <p className="mt-0.5 flex items-center gap-2 text-[11.5px] text-ink-muted">
                <time dateTime={post.createdAt}>
                  {formatRelativeTime(post.createdAt)}
                </time>
                <span aria-hidden="true">·</span>
                <span className="rounded bg-surface-muted px-1.5 py-0.5 text-[11px] font-medium text-ink-secondary">
                  {post.tag}
                </span>
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            {!isMine && connectionStatus === "none" && (
              <button
                type="button"
                onClick={() => toggleConnection(author.id)}
                className="rounded-md px-2.5 py-1 text-[12.5px] font-semibold text-accent transition hover:bg-accent-soft"
              >
                + Connect
              </button>
            )}
            {isMine && (
              <button
                type="button"
                onClick={() => deletePost(post.id)}
                aria-label="Delete post"
                title="Delete post"
                className="rounded-md p-1.5 text-ink-muted transition hover:bg-danger-soft hover:text-danger"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </header>

        {/* Body */}
        <div className="mt-3.5 space-y-2.5 text-[14.25px] leading-[1.6] text-ink whitespace-pre-line">
          {post.content}
        </div>

        {/* Optional Editorial Attachment */}
        {post.attachment && (
          <div
            className={`mt-4 rounded-lg border border-line border-l-[3px] bg-surface-muted p-4 ${
              ATTACHMENT_ACCENT[post.attachment.accent ?? "spruce"]
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                  {post.attachment.label}
                </p>
                <h3 className="mt-1 text-[14.5px] font-semibold leading-snug text-ink">
                  {post.attachment.title}
                </h3>
                <p className="mt-1 text-[12.5px] text-ink-secondary">
                  {post.attachment.subtitle}
                </p>
              </div>
              {post.attachment.metricValue && (
                <div className="shrink-0 rounded-md border border-line bg-surface px-3 py-2 text-right">
                  <span className="block text-[16px] font-semibold tracking-tight text-ink tabular-nums">
                    {post.attachment.metricValue}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Metrics Row */}
        <div className="mt-4 flex items-center justify-between border-b border-line pb-2.5 text-[12px] text-ink-muted tabular-nums">
          <span>
            {post.likedByIds.length}{" "}
            {post.likedByIds.length === 1 ? "like" : "likes"}
          </span>
          <button
            type="button"
            onClick={() => setShowComments((open) => !open)}
            className="hover:text-ink hover:underline"
          >
            {post.comments.length}{" "}
            {post.comments.length === 1 ? "comment" : "comments"}
          </button>
        </div>

        {/* Actions Row */}
        <div className="mt-1.5 flex items-center justify-between gap-1">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => toggleLike(post.id)}
              aria-pressed={isLiked}
              className={[
                "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[13px] font-medium transition",
                isLiked
                  ? "bg-accent-soft text-accent"
                  : "text-ink-secondary hover:bg-surface-hover hover:text-ink",
              ].join(" ")}
            >
              <ThumbsUp
                className={`h-4 w-4 ${isLiked ? "fill-accent/20" : ""}`}
                aria-hidden="true"
              />
              <span>{isLiked ? "Liked" : "Like"}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowComments((open) => !open)}
              aria-expanded={showComments}
              className={[
                "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[13px] font-medium transition",
                showComments
                  ? "bg-surface-hover text-ink"
                  : "text-ink-secondary hover:bg-surface-hover hover:text-ink",
              ].join(" ")}
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>Comment</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => toggleBookmark(post.id)}
            aria-pressed={post.bookmarkedByMe}
            aria-label={post.bookmarkedByMe ? "Remove bookmark" : "Save post"}
            className={[
              "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[13px] font-medium transition",
              post.bookmarkedByMe
                ? "bg-amber-soft text-amber-ink"
                : "text-ink-secondary hover:bg-surface-hover hover:text-ink",
            ].join(" ")}
          >
            <Bookmark
              className={`h-4 w-4 ${post.bookmarkedByMe ? "fill-amber-ink/20" : ""}`}
              aria-hidden="true"
            />
            <span className="hidden sm:inline">
              {post.bookmarkedByMe ? "Saved" : "Save"}
            </span>
          </button>
        </div>
      </div>

      {/* Expandable Comments Section */}
      {showComments && (
        <div className="border-t border-line bg-surface-muted/70 px-4 py-3.5 sm:px-5">
          <form onSubmit={handleCommentSubmit} className="flex items-start gap-2.5">
            <Avatar
              name={currentUser.name}
              tone={currentUser.avatarTone}
              size="sm"
            />
            <div className="min-w-0 flex-1">
              <div className="flex gap-2">
                <label htmlFor={`comment-${post.id}`} className="sr-only">
                  Add a comment
                </label>
                <input
                  id={`comment-${post.id}`}
                  type="text"
                  value={commentText}
                  onChange={(event) => {
                    setCommentText(event.target.value);
                    if (commentError) setCommentError(null);
                  }}
                  placeholder="Add a thoughtful comment..."
                  className="h-9 min-w-0 flex-1 rounded-md border border-line bg-surface px-3 text-[13px] text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Submit comment"
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-md bg-accent px-3 text-[12.5px] font-medium text-white transition hover:bg-accent-hover"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Reply</span>
                </button>
              </div>
              {commentError && (
                <p role="alert" className="mt-1 text-[12px] font-medium text-danger">
                  {commentError}
                </p>
              )}
            </div>
          </form>

          {post.comments.length === 0 ? (
            <p className="mt-3 text-[12.5px] text-ink-muted">
              No comments yet. Start the conversation above.
            </p>
          ) : (
            <ul className="mt-3.5 space-y-3">
              {post.comments.map((comment) => {
                const commentAuthor = getMemberById(comment.authorId);
                if (!commentAuthor) return null;
                return (
                  <li key={comment.id} className="flex items-start gap-2.5">
                    <Link
                      to={`/profile/${commentAuthor.id}`}
                      className="shrink-0 rounded-full"
                    >
                      <Avatar
                        name={commentAuthor.name}
                        tone={commentAuthor.avatarTone}
                        size="xs"
                      />
                    </Link>
                    <div className="min-w-0 flex-1 rounded-lg border border-line bg-surface px-3 py-2">
                      <div className="flex items-baseline justify-between gap-2">
                        <Link
                          to={`/profile/${commentAuthor.id}`}
                          className="truncate text-[12.5px] font-semibold text-ink hover:text-accent hover:underline"
                        >
                          {commentAuthor.name}
                        </Link>
                        <time
                          dateTime={comment.createdAt}
                          className="shrink-0 text-[11px] text-ink-muted"
                        >
                          {formatRelativeTime(comment.createdAt)}
                        </time>
                      </div>
                      <p className="mt-0.5 text-[13px] leading-relaxed text-ink">
                        {comment.content}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </article>
  );
}
