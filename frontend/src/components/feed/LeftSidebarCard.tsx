import { Bookmark, Briefcase, MapPin, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import { formatCount } from "../../utils/format";
import { Avatar } from "../shared/Avatar";
import { CoverBanner } from "../shared/CoverBanner";

interface LeftSidebarCardProps {
  onSelectSaved?: () => void;
  savedCount: number;
}

export function LeftSidebarCard({
  onSelectSaved,
  savedCount,
}: LeftSidebarCardProps) {
  const { currentUser, connections, savedJobIds } = useApp();

  const connectedCount = Object.values(connections).filter(
    (status) => status === "connected",
  ).length;

  return (
    <aside className="flex flex-col gap-4">
      <section className="card overflow-hidden">
        <CoverBanner pattern={currentUser.coverPattern} className="h-[68px]" />

        <div className="px-4 pb-4">
          <div className="-mt-8 mb-3 flex items-end justify-between">
            <Link
              to={`/profile/${currentUser.id}`}
              className="rounded-full focus-visible:outline-offset-2"
            >
              <Avatar
                name={currentUser.name}
                tone={currentUser.avatarTone}
                size="lg"
                ring
              />
            </Link>
          </div>

          <Link
            to={`/profile/${currentUser.id}`}
            className="text-[15.5px] font-semibold tracking-tight text-ink hover:text-accent hover:underline"
          >
            {currentUser.name}
          </Link>
          <p className="mt-1 text-[12.5px] leading-snug text-ink-secondary">
            {currentUser.headline}
          </p>
          <p className="mt-2 flex items-center gap-1.5 text-[12px] text-ink-muted">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{currentUser.location}</span>
          </p>

          <dl className="mt-4 space-y-2 border-t border-line pt-3.5 text-[12.5px]">
            <div className="flex items-center justify-between">
              <dt className="text-ink-secondary">Profile views</dt>
              <dd className="font-semibold text-ink tabular-nums">
                {formatCount(currentUser.profileViews)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-ink-secondary">Post impressions</dt>
              <dd className="font-semibold text-ink tabular-nums">
                {formatCount(currentUser.postImpressions)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-ink-secondary">Connections</dt>
              <dd>
                <Link
                  to="/network"
                  className="font-semibold text-accent hover:underline tabular-nums"
                >
                  {connectedCount}
                </Link>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <nav aria-label="Quick links" className="card p-2">
        {onSelectSaved ? (
          <button
            type="button"
            onClick={onSelectSaved}
            className="flex w-full items-center justify-between rounded-md px-3 py-2 text-[13px] font-medium text-ink-secondary transition hover:bg-surface-hover hover:text-ink"
          >
            <span className="flex items-center gap-2.5">
              <Bookmark className="h-4 w-4" aria-hidden="true" />
              Saved posts
            </span>
            <span className="text-[12px] text-ink-muted tabular-nums">
              {savedCount}
            </span>
          </button>
        ) : null}

        <Link
          to="/network"
          className="flex items-center justify-between rounded-md px-3 py-2 text-[13px] font-medium text-ink-secondary transition hover:bg-surface-hover hover:text-ink"
        >
          <span className="flex items-center gap-2.5">
            <Users className="h-4 w-4" aria-hidden="true" />
            My network
          </span>
          <span className="text-[12px] text-ink-muted tabular-nums">
            {connectedCount}
          </span>
        </Link>

        <Link
          to="/jobs"
          className="flex items-center justify-between rounded-md px-3 py-2 text-[13px] font-medium text-ink-secondary transition hover:bg-surface-hover hover:text-ink"
        >
          <span className="flex items-center gap-2.5">
            <Briefcase className="h-4 w-4" aria-hidden="true" />
            Saved roles
          </span>
          <span className="text-[12px] text-ink-muted tabular-nums">
            {savedJobIds.length}
          </span>
        </Link>
      </nav>
    </aside>
  );
}
