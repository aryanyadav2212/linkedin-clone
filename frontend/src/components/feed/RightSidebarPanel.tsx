import { ArrowUpRight, Check, Clock, UserPlus } from "lucide-react";
import { Link } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import { TRENDING_TOPICS } from "../../data/mockData";
import { Avatar } from "../shared/Avatar";

export function RightSidebarPanel() {
  const { members, currentUser, connections, toggleConnection } = useApp();

  const suggestions = members
    .filter(
      (m) =>
        m.id !== currentUser.id && (connections[m.id] ?? "none") !== "connected",
    )
    .slice(0, 3);

  return (
    <aside className="flex flex-col gap-4">
      <section className="card p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-[13.5px] font-semibold tracking-tight text-ink">
            People to know
          </h2>
          <Link
            to="/network"
            className="text-[12px] font-medium text-accent hover:underline"
          >
            See all
          </Link>
        </div>

        {suggestions.length === 0 ? (
          <p className="text-[12.5px] leading-relaxed text-ink-secondary">
            You&apos;ve connected with everyone in this demo directory. Visit{" "}
            <Link to="/network" className="font-medium text-accent hover:underline">
              My Network
            </Link>{" "}
            to manage connections.
          </p>
        ) : (
          <ul className="space-y-3.5">
            {suggestions.map((person) => {
              const status = connections[person.id] ?? "none";
              const isPending = status === "pending";

              return (
                <li key={person.id} className="flex items-start gap-2.5">
                  <Link
                    to={`/profile/${person.id}`}
                    className="shrink-0 rounded-full"
                  >
                    <Avatar
                      name={person.name}
                      tone={person.avatarTone}
                      size="sm"
                    />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <Link
                      to={`/profile/${person.id}`}
                      className="block truncate text-[13px] font-semibold text-ink hover:text-accent hover:underline"
                    >
                      {person.name}
                    </Link>
                    <p className="line-clamp-2 text-[12px] leading-snug text-ink-secondary">
                      {person.headline}
                    </p>
                    <button
                      type="button"
                      onClick={() => toggleConnection(person.id)}
                      className={[
                        "mt-2 inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[12px] font-medium transition",
                        isPending
                          ? "border-accent-line bg-accent-soft text-accent hover:bg-accent hover:text-white"
                          : "border-line-strong bg-surface text-ink hover:border-accent hover:text-accent",
                      ].join(" ")}
                    >
                      {isPending ? (
                        <>
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          Accept (demo)
                        </>
                      ) : (
                        <>
                          <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                          Connect
                        </>
                      )}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="card p-4">
        <h2 className="mb-3 text-[13.5px] font-semibold tracking-tight text-ink">
          Across the community
        </h2>
        <ul className="space-y-3">
          {TRENDING_TOPICS.map((topic) => (
            <li key={topic.id}>
              <Link
                to={`/search?q=${encodeURIComponent(topic.title.split(" ")[0])}`}
                className="group block rounded-md py-0.5"
              >
                <p className="flex items-start justify-between gap-2 text-[13px] font-medium text-ink transition group-hover:text-accent">
                  <span>{topic.title}</span>
                  <ArrowUpRight
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-muted opacity-0 transition group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </p>
                <p className="mt-0.5 text-[11.5px] text-ink-muted">
                  {topic.meta}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <footer className="px-1 text-[11.5px] leading-relaxed text-ink-muted">
        <p className="flex items-center gap-1.5">
          <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span>Meridian · Local frontend demo</span>
        </p>
        <p className="mt-1">
          Posts, likes, comments, profile edits, and connections are stored only
          in your browser.
        </p>
      </footer>
    </aside>
  );
}
