import { Search, UserPlus, Users, FileText, X } from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { PostCard } from "../components/feed/PostCard";
import { Avatar } from "../components/shared/Avatar";
import { EmptyState } from "../components/shared/EmptyState";
import { useApp } from "../context/AppContext";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

type SearchScope = "all" | "people" | "posts";

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [draft, setDraft] = useState<string | null>(null);
  const [scope, setScope] = useState<SearchScope>("all");

  const { members, posts, connections, currentUser, toggleConnection, getMemberById } =
    useApp();

  const activeQuery = (searchParams.get("q") ?? "").trim();
  const inputValue = draft ?? searchParams.get("q") ?? "";
  const normalized = activeQuery.toLowerCase();

  useDocumentTitle(activeQuery ? `Search: ${activeQuery}` : "Search");

  const matchedMembers = useMemo(() => {
    if (!normalized) return members;
    return members.filter((member) => {
      const haystack = [
        member.name,
        member.headline,
        member.company,
        member.location,
        member.skills.join(" "),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [members, normalized]);

  const matchedPosts = useMemo(() => {
    if (!normalized) return posts;
    return posts.filter((post) => {
      const author = getMemberById(post.authorId);
      const haystack = [
        post.content,
        post.tag,
        post.attachment?.title ?? "",
        author?.name ?? "",
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [posts, normalized, getMemberById]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = inputValue.trim();
    setDraft(null);
    if (!trimmed) {
      setSearchParams({});
    } else {
      setSearchParams({ q: trimmed });
    }
  };

  const totalResults = matchedMembers.length + matchedPosts.length;
  const showPeople = scope === "all" || scope === "people";
  const showPosts = scope === "all" || scope === "posts";

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <header>
        <h1 className="text-[22px] font-semibold tracking-tight text-ink">
          Search
        </h1>
        <p className="mt-1 text-[13.5px] text-ink-secondary">
          Search people, skills, topics, and posts across local demo data.
        </p>

        <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
          <div className="relative flex-1">
            <label htmlFor="page-search-input" className="sr-only">
              Search query
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              id="page-search-input"
              type="search"
              value={inputValue}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Try “React”, “Design”, “Berlin”, or a person's name..."
              className="h-10 w-full rounded-md border border-line bg-surface pr-9 pl-9 text-[14px] text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
            />
            {inputValue && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setDraft(null);
                  setSearchParams({});
                }}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-0.5 text-ink-muted hover:bg-surface-hover hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
          <button
            type="submit"
            className="h-10 rounded-md bg-accent px-4 text-[13px] font-medium text-white transition hover:bg-accent-hover"
          >
            Search
          </button>
        </form>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="Search result type" className="flex gap-1.5">
          {(
            [
              { id: "all", label: `All (${totalResults})` },
              { id: "people", label: `People (${matchedMembers.length})` },
              { id: "posts", label: `Posts (${matchedPosts.length})` },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={scope === item.id}
              onClick={() => setScope(item.id)}
              className={[
                "rounded-md border px-3 py-1.5 text-[12.5px] font-medium transition",
                scope === item.id
                  ? "border-accent bg-accent text-white"
                  : "border-line bg-surface text-ink-secondary hover:text-ink",
              ].join(" ")}
            >
              {item.label}
            </button>
          ))}
        </div>

        {activeQuery && (
          <p className="text-[12.5px] text-ink-muted">
            Showing results for{" "}
            <span className="font-semibold text-ink">“{activeQuery}”</span>
          </p>
        )}
      </div>

      {totalResults === 0 ? (
        <EmptyState
          icon={Search}
          title={`No matches for “${activeQuery}”`}
          description="Try a broader keyword such as TypeScript, Design, Engineering, or clear the search to browse everything."
          action={
            <button
              type="button"
              onClick={() => {
                setDraft(null);
                setSearchParams({});
              }}
              className="rounded-md bg-accent px-4 py-2 text-[13px] font-medium text-white transition hover:bg-accent-hover"
            >
              Reset search
            </button>
          }
        />
      ) : (
        <div className="space-y-6">
          {showPeople && matchedMembers.length > 0 && (
            <section className="space-y-3">
              <h2 className="flex items-center gap-2 text-[15px] font-semibold text-ink">
                <Users className="h-4 w-4 text-ink-secondary" aria-hidden="true" />
                People
              </h2>
              <ul className="card divide-y divide-line overflow-hidden">
                {matchedMembers.map((person) => {
                  const isMe = person.id === currentUser.id;
                  const status = connections[person.id] ?? "none";
                  return (
                    <li
                      key={person.id}
                      className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5"
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-3">
                        <Link
                          to={`/profile/${person.id}`}
                          className="shrink-0 rounded-full"
                        >
                          <Avatar
                            name={person.name}
                            tone={person.avatarTone}
                            size="md"
                          />
                        </Link>
                        <div className="min-w-0">
                          <Link
                            to={`/profile/${person.id}`}
                            className="block truncate text-[14px] font-semibold text-ink hover:text-accent hover:underline"
                          >
                            {person.name}
                          </Link>
                          <p className="truncate text-[12.5px] text-ink-secondary">
                            {person.headline}
                          </p>
                          <p className="mt-0.5 text-[11.5px] text-ink-muted">
                            {person.location}
                          </p>
                        </div>
                      </div>
                      {!isMe && (
                        <button
                          type="button"
                          onClick={() => toggleConnection(person.id)}
                          className={[
                            "inline-flex shrink-0 items-center gap-1.5 rounded-md px-3 py-1.5 text-[12.5px] font-medium transition",
                            status === "connected"
                              ? "border border-line-strong bg-surface text-ink hover:bg-surface-hover"
                              : status === "pending"
                                ? "border border-accent-line bg-accent-soft text-accent"
                                : "border border-accent text-accent hover:bg-accent-soft",
                          ].join(" ")}
                        >
                          <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                          {status === "connected"
                            ? "Connected"
                            : status === "pending"
                              ? "Accept"
                              : "Connect"}
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {showPosts && matchedPosts.length > 0 && (
            <section className="space-y-3">
              <h2 className="flex items-center gap-2 text-[15px] font-semibold text-ink">
                <FileText
                  className="h-4 w-4 text-ink-secondary"
                  aria-hidden="true"
                />
                Posts
              </h2>
              <div className="space-y-4">
                {matchedPosts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
