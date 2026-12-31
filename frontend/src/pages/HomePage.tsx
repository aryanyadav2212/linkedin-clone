import { Bookmark, FileText } from "lucide-react";
import { useMemo, useState } from "react";
import { LeftSidebarCard } from "../components/feed/LeftSidebarCard";
import { PostCard } from "../components/feed/PostCard";
import { PostComposer } from "../components/feed/PostComposer";
import { RightSidebarPanel } from "../components/feed/RightSidebarPanel";
import { EmptyState } from "../components/shared/EmptyState";
import { useApp } from "../context/AppContext";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import type { PostTag } from "../types";

type FeedFilter = "all" | "network" | "saved" | PostTag;

const FILTER_OPTIONS: { id: FeedFilter; label: string }[] = [
  { id: "all", label: "All posts" },
  { id: "network", label: "My network" },
  { id: "saved", label: "Saved" },
  { id: "Engineering", label: "Engineering" },
  { id: "Design", label: "Design" },
  { id: "Career", label: "Career" },
];

export function HomePage() {
  useDocumentTitle("Feed");
  const { posts, currentUser, connections } = useApp();
  const [filter, setFilter] = useState<FeedFilter>("all");

  const savedCount = useMemo(
    () => posts.filter((post) => post.bookmarkedByMe).length,
    [posts],
  );

  const visiblePosts = useMemo(() => {
    const sorted = [...posts].sort(
      (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
    );
    if (filter === "all") return sorted;
    if (filter === "saved") return sorted.filter((p) => p.bookmarkedByMe);
    if (filter === "network") {
      return sorted.filter(
        (p) =>
          p.authorId === currentUser.id ||
          connections[p.authorId] === "connected",
      );
    }
    return sorted.filter((p) => p.tag === filter);
  }, [posts, filter, currentUser.id, connections]);

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[248px_minmax(0,1fr)_280px]">
      <div className="hidden lg:block">
        <div className="sticky top-[76px]">
          <LeftSidebarCard
            savedCount={savedCount}
            onSelectSaved={() => setFilter("saved")}
          />
        </div>
      </div>

      <section aria-label="Home feed" className="min-w-0 space-y-4">
        <PostComposer />

        {/* Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter feed"
          className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
        >
          {FILTER_OPTIONS.map((option) => {
            const active = filter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(option.id)}
                className={[
                  "shrink-0 rounded-md border px-3 py-1.5 text-[12.5px] font-medium transition",
                  active
                    ? "border-accent bg-accent text-white"
                    : "border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink",
                ].join(" ")}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {/* Feed Stream */}
        {visiblePosts.length === 0 ? (
          <EmptyState
            icon={filter === "saved" ? Bookmark : FileText}
            title={
              filter === "saved"
                ? "No saved posts yet"
                : "No posts match this view"
            }
            description={
              filter === "saved"
                ? "Bookmark any post in your feed to keep it handy for later reference."
                : "Try switching back to All posts or publish something new to kick off the conversation."
            }
            action={
              <button
                type="button"
                onClick={() => setFilter("all")}
                className="rounded-md bg-accent px-4 py-2 text-[13px] font-medium text-white transition hover:bg-accent-hover"
              >
                Show all posts
              </button>
            }
          />
        ) : (
          <div className="space-y-4">
            {visiblePosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>

      <div className="hidden lg:block">
        <div className="sticky top-[76px]">
          <RightSidebarPanel />
        </div>
      </div>
    </div>
  );
}
