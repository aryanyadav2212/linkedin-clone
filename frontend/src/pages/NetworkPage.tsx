import { Clock, MapPin, UserMinus, UserPlus, Users } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Avatar } from "../components/shared/Avatar";
import { CoverBanner } from "../components/shared/CoverBanner";
import { EmptyState } from "../components/shared/EmptyState";
import { useApp } from "../context/AppContext";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import type { ConnectionStatus } from "../types";

type NetworkTab = "all" | "connected" | "pending" | "suggestions";

export function NetworkPage() {
  useDocumentTitle("My Network");
  const { members, currentUser, connections, toggleConnection } = useApp();
  const [tab, setTab] = useState<NetworkTab>("all");

  const directory = useMemo(
    () => members.filter((m) => m.id !== currentUser.id),
    [members, currentUser.id],
  );

  const counts = useMemo(() => {
    let connected = 0;
    let pending = 0;
    let suggestions = 0;
    for (const member of directory) {
      const status: ConnectionStatus = connections[member.id] ?? "none";
      if (status === "connected") connected += 1;
      else if (status === "pending") pending += 1;
      else suggestions += 1;
    }
    return { all: directory.length, connected, pending, suggestions };
  }, [directory, connections]);

  const visibleMembers = useMemo(() => {
    if (tab === "all") return directory;
    return directory.filter((member) => {
      const status = connections[member.id] ?? "none";
      if (tab === "connected") return status === "connected";
      if (tab === "pending") return status === "pending";
      return status === "none";
    });
  }, [directory, connections, tab]);

  const tabs: { id: NetworkTab; label: string; count: number }[] = [
    { id: "all", label: "Everyone", count: counts.all },
    { id: "connected", label: "Connected", count: counts.connected },
    { id: "pending", label: "Pending", count: counts.pending },
    { id: "suggestions", label: "Suggestions", count: counts.suggestions },
  ];

  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight text-ink">
            My Network
          </h1>
          <p className="mt-1 text-[13.5px] text-ink-secondary">
            Manage connections and discover peers across engineering, design,
            and product.
          </p>
        </div>

        <div className="flex items-center gap-3 text-[13px]">
          <span className="rounded-md border border-line bg-surface px-3 py-1.5 font-medium text-ink tabular-nums">
            {counts.connected} connected
          </span>
          {counts.pending > 0 && (
            <span className="rounded-md border border-accent-line bg-accent-soft px-3 py-1.5 font-medium text-accent tabular-nums">
              {counts.pending} pending
            </span>
          )}
        </div>
      </header>

      <div
        role="tablist"
        aria-label="Filter network"
        className="flex flex-wrap items-center gap-1.5 border-b border-line pb-3"
      >
        {tabs.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={[
                "inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-[13px] font-medium transition",
                active
                  ? "border-accent bg-accent text-white"
                  : "border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink",
              ].join(" ")}
            >
              <span>{item.label}</span>
              <span
                className={`text-[11.5px] tabular-nums ${
                  active ? "text-white/80" : "text-ink-muted"
                }`}
              >
                {item.count}
              </span>
            </button>
          );
        })}
      </div>

      {visibleMembers.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No members in this group"
          description="Try switching tabs to connect with more people from the directory."
          action={
            <button
              type="button"
              onClick={() => setTab("all")}
              className="rounded-md bg-accent px-4 py-2 text-[13px] font-medium text-white transition hover:bg-accent-hover"
            >
              View all people
            </button>
          }
        />
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleMembers.map((person) => {
            const status = connections[person.id] ?? "none";

            return (
              <li
                key={person.id}
                className="card flex flex-col overflow-hidden"
              >
                <CoverBanner pattern={person.coverPattern} className="h-16" />
                <div className="flex flex-1 flex-col px-4 pb-4">
                  <div className="-mt-8 mb-3 flex items-end justify-between">
                    <Link
                      to={`/profile/${person.id}`}
                      className="rounded-full"
                    >
                      <Avatar
                        name={person.name}
                        tone={person.avatarTone}
                        size="lg"
                        ring
                      />
                    </Link>
                    <span className="rounded-md bg-surface-muted px-2 py-0.5 text-[11px] font-medium text-ink-secondary">
                      {person.mutualConnections} mutual
                    </span>
                  </div>

                  <Link
                    to={`/profile/${person.id}`}
                    className="text-[15px] font-semibold text-ink hover:text-accent hover:underline"
                  >
                    {person.name}
                  </Link>
                  <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-ink-secondary">
                    {person.headline}
                  </p>
                  <p className="mt-2 flex items-center gap-1.5 text-[12px] text-ink-muted">
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{person.location}</span>
                  </p>

                  <div className="mt-auto flex items-center gap-2 pt-4">
                    <button
                      type="button"
                      onClick={() => toggleConnection(person.id)}
                      className={[
                        "inline-flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-2 text-[12.5px] font-medium transition",
                        status === "connected"
                          ? "border border-line-strong bg-surface text-ink hover:border-danger/40 hover:bg-danger-soft hover:text-danger"
                          : status === "pending"
                            ? "border border-accent-line bg-accent-soft text-accent hover:bg-accent hover:text-white"
                            : "bg-accent text-white hover:bg-accent-hover",
                      ].join(" ")}
                    >
                      {status === "connected" ? (
                        <>
                          <UserMinus className="h-3.5 w-3.5" aria-hidden="true" />
                          Disconnect
                        </>
                      ) : status === "pending" ? (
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
                    <Link
                      to={`/profile/${person.id}`}
                      className="rounded-md border border-line px-3 py-2 text-[12.5px] font-medium text-ink-secondary transition hover:border-line-strong hover:text-ink"
                    >
                      Profile
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
