import {
  Bell,
  Briefcase,
  CheckCheck,
  MessageSquare,
  ThumbsUp,
  UserCheck,
  UserPlus,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Avatar } from "../components/shared/Avatar";
import { EmptyState } from "../components/shared/EmptyState";
import { useApp } from "../context/AppContext";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import type { NotificationType } from "../types";
import { formatRelativeTime } from "../utils/format";

function getNotificationIcon(type: NotificationType) {
  switch (type) {
    case "like":
      return { Icon: ThumbsUp, tone: "bg-accent-soft text-accent" };
    case "comment":
      return { Icon: MessageSquare, tone: "bg-[#e8eff7] text-[#294c7a]" };
    case "connection_request":
      return { Icon: UserPlus, tone: "bg-amber-soft text-amber-ink" };
    case "connection_accepted":
      return { Icon: UserCheck, tone: "bg-success-soft text-success" };
    case "job":
      return { Icon: Briefcase, tone: "bg-[#f1edf4] text-[#5a3e5e]" };
    default:
      return { Icon: Bell, tone: "bg-surface-muted text-ink-secondary" };
  }
}

export function NotificationsPage() {
  useDocumentTitle("Notifications");
  const {
    notifications,
    unreadCount,
    getMemberById,
    markNotificationRead,
    markAllNotificationsRead,
  } = useApp();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const visible = useMemo(() => {
    const sorted = [...notifications].sort(
      (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
    );
    return filter === "unread" ? sorted.filter((n) => !n.read) : sorted;
  }, [notifications, filter]);

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight text-ink">
            Notifications
          </h1>
          <p className="mt-1 text-[13.5px] text-ink-secondary">
            Activity from your local workspace, connections, and saved roles.
          </p>
        </div>

        <button
          type="button"
          onClick={markAllNotificationsRead}
          disabled={unreadCount === 0}
          className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-3 py-1.5 text-[13px] font-medium text-ink transition hover:border-line-strong hover:bg-surface-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          <CheckCheck className="h-4 w-4" aria-hidden="true" />
          Mark all read
        </button>
      </header>

      <div
        role="tablist"
        aria-label="Filter notifications"
        className="flex items-center gap-1.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={filter === "all"}
          onClick={() => setFilter("all")}
          className={[
            "rounded-md border px-3 py-1.5 text-[13px] font-medium transition",
            filter === "all"
              ? "border-accent bg-accent text-white"
              : "border-line bg-surface text-ink-secondary hover:text-ink",
          ].join(" ")}
        >
          All ({notifications.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={filter === "unread"}
          onClick={() => setFilter("unread")}
          className={[
            "rounded-md border px-3 py-1.5 text-[13px] font-medium transition",
            filter === "unread"
              ? "border-accent bg-accent text-white"
              : "border-line bg-surface text-ink-secondary hover:text-ink",
          ].join(" ")}
        >
          Unread ({unreadCount})
        </button>
      </div>

      {visible.length === 0 ? (
        <EmptyState
          icon={Bell}
          title={
            filter === "unread"
              ? "You're all caught up"
              : "No notifications yet"
          }
          description={
            filter === "unread"
              ? "Every notification has been marked as read."
              : "Interact with posts, connections, or jobs to see updates here."
          }
          action={
            filter === "unread" ? (
              <button
                type="button"
                onClick={() => setFilter("all")}
                className="rounded-md bg-accent px-4 py-2 text-[13px] font-medium text-white transition hover:bg-accent-hover"
              >
                Show all notifications
              </button>
            ) : undefined
          }
        />
      ) : (
        <ul className="card divide-y divide-line overflow-hidden">
          {visible.map((notification) => {
            const actor = getMemberById(notification.actorId);
            const { Icon, tone } = getNotificationIcon(notification.type);

            return (
              <li
                key={notification.id}
                className={
                  notification.read ? "bg-surface" : "bg-accent-soft/45"
                }
              >
                <div className="flex items-start gap-3 px-4 py-3.5 sm:px-5">
                  <div className="relative shrink-0">
                    {actor ? (
                      <Avatar
                        name={actor.name}
                        tone={actor.avatarTone}
                        size="md"
                      />
                    ) : (
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-surface-muted text-ink-secondary">
                        <Bell className="h-4.5 w-4.5" aria-hidden="true" />
                      </div>
                    )}
                    <span
                      className={`absolute -right-1 -bottom-1 flex h-5 w-5 items-center justify-center rounded-full ring-2 ring-surface ${tone}`}
                    >
                      <Icon className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      markNotificationRead(notification.id);
                      navigate(notification.targetPath);
                    }}
                    className="min-w-0 flex-1 text-left"
                  >
                    <p className="text-[13.5px] leading-snug text-ink">
                      <span className="font-semibold">
                        {actor?.name ?? "Meridian"}
                      </span>{" "}
                      <span className="text-ink-secondary">
                        {notification.message}
                      </span>
                    </p>
                    <time
                      dateTime={notification.createdAt}
                      className="mt-1 block text-[12px] text-ink-muted"
                    >
                      {formatRelativeTime(notification.createdAt)} ago
                    </time>
                  </button>

                  {!notification.read && (
                    <button
                      type="button"
                      onClick={() => markNotificationRead(notification.id)}
                      aria-label="Mark as read"
                      title="Mark as read"
                      className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-accent transition hover:scale-125"
                    />
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
