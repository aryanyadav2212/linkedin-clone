import {
  Briefcase,
  Building2,
  Check,
  Clock,
  ExternalLink,
  FileText,
  GraduationCap,
  MapPin,
  Pencil,
  UserMinus,
  UserPlus,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { PostCard } from "../components/feed/PostCard";
import { EditProfileModal } from "../components/profile/EditProfileModal";
import { Avatar } from "../components/shared/Avatar";
import { CoverBanner } from "../components/shared/CoverBanner";
import { EmptyState } from "../components/shared/EmptyState";
import { useApp } from "../context/AppContext";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { formatCount, normalizeUrl } from "../utils/format";

export function ProfilePage() {
  const { memberId } = useParams<{ memberId: string }>();
  const {
    currentUser,
    getMemberById,
    members,
    posts,
    connections,
    toggleConnection,
  } = useApp();

  const [editOpen, setEditOpen] = useState(false);

  const member = memberId ? getMemberById(memberId) : currentUser;
  useDocumentTitle(member ? member.name : "Profile not found");

  const memberPosts = useMemo(() => {
    if (!member) return [];
    return posts
      .filter((post) => post.authorId === member.id)
      .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
  }, [posts, member]);

  if (!member) {
    return (
      <EmptyState
        icon={FileText}
        title="Member profile not found"
        description="This profile doesn't exist in the local demo directory."
        action={
          <Link
            to="/network"
            className="rounded-md bg-accent px-4 py-2 text-[13px] font-medium text-white transition hover:bg-accent-hover"
          >
            Browse network
          </Link>
        }
      />
    );
  }

  const isMe = member.id === currentUser.id;
  const connectionStatus = connections[member.id] ?? "none";
  const myConnectedCount = Object.values(connections).filter(
    (s) => s === "connected",
  ).length;
  const peers = members.filter((m) => m.id !== member.id && m.id !== currentUser.id).slice(0, 4);

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_280px]">
      <div className="min-w-0 space-y-5">
        {/* Hero Card */}
        <section className="card overflow-hidden">
          <CoverBanner pattern={member.coverPattern} className="h-36 sm:h-44" />

          <div className="px-5 pb-6 sm:px-7">
            <div className="-mt-12 mb-4 flex flex-wrap items-end justify-between gap-4">
              <Avatar
                name={member.name}
                tone={member.avatarTone}
                size="xl"
                ring
              />

              <div className="flex flex-wrap items-center gap-2 pt-2">
                {isMe ? (
                  <button
                    type="button"
                    onClick={() => setEditOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium text-ink transition hover:border-accent hover:text-accent"
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    Edit profile
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => toggleConnection(member.id)}
                    className={[
                      "inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-[13px] font-medium transition",
                      connectionStatus === "connected"
                        ? "border border-line-strong bg-surface text-ink hover:border-danger/40 hover:bg-danger-soft hover:text-danger"
                        : connectionStatus === "pending"
                          ? "border border-accent-line bg-accent-soft text-accent hover:bg-accent hover:text-white"
                          : "bg-accent text-white hover:bg-accent-hover",
                    ].join(" ")}
                  >
                    {connectionStatus === "connected" ? (
                      <>
                        <UserMinus className="h-4 w-4" aria-hidden="true" />
                        Connected (remove)
                      </>
                    ) : connectionStatus === "pending" ? (
                      <>
                        <Clock className="h-4 w-4" aria-hidden="true" />
                        Accept request (demo)
                      </>
                    ) : (
                      <>
                        <UserPlus className="h-4 w-4" aria-hidden="true" />
                        Connect
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>

            <div>
              <h1 className="text-[24px] font-semibold tracking-tight text-ink sm:text-[26px]">
                {member.name}
              </h1>
              <p className="mt-1 text-[15px] leading-snug text-ink-secondary">
                {member.headline}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {member.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {member.company}
                </span>
                {member.website && (
                  <a
                    href={normalizeUrl(member.website)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-accent hover:underline"
                  >
                    <span>{member.website}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>

              {member.openTo && (
                <div className="mt-4 inline-flex items-center gap-2 rounded-md border border-accent-line bg-accent-soft px-3 py-1.5 text-[12.5px] font-medium text-accent">
                  <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Open to: {member.openTo}</span>
                </div>
              )}

              <dl className="mt-5 flex flex-wrap gap-6 border-t border-line pt-4 text-[13px]">
                <div>
                  <dt className="text-ink-muted">
                    {isMe ? "Connections" : "Mutual connections"}
                  </dt>
                  <dd className="mt-0.5 text-[15px] font-semibold text-ink tabular-nums">
                    {isMe ? myConnectedCount : member.mutualConnections}
                  </dd>
                </div>
                <div>
                  <dt className="text-ink-muted">Profile views</dt>
                  <dd className="mt-0.5 text-[15px] font-semibold text-ink tabular-nums">
                    {formatCount(member.profileViews)}
                  </dd>
                </div>
                <div>
                  <dt className="text-ink-muted">Post impressions</dt>
                  <dd className="mt-0.5 text-[15px] font-semibold text-ink tabular-nums">
                    {formatCount(member.postImpressions)}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* About */}
        <section className="card p-5 sm:p-6">
          <h2 className="text-[16px] font-semibold tracking-tight text-ink">
            About
          </h2>
          <p className="mt-2.5 text-[14px] leading-[1.65] text-ink-secondary">
            {member.about}
          </p>
        </section>

        {/* Experience */}
        <section className="card p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-[16px] font-semibold tracking-tight text-ink">
            <Briefcase className="h-4.5 w-4.5 text-ink-secondary" aria-hidden="true" />
            Experience
          </h2>
          <ol className="mt-4 divide-y divide-line">
            {member.experience.map((item) => (
              <li key={item.id} className="py-4 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[14.5px] font-semibold text-ink">
                    {item.role}
                  </h3>
                  <span className="text-[12.5px] text-ink-muted">
                    {item.period}
                  </span>
                </div>
                <p className="mt-0.5 text-[13px] font-medium text-ink-secondary">
                  {item.company} · {item.location}
                </p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-ink-secondary">
                  {item.summary}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Education */}
        <section className="card p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-[16px] font-semibold tracking-tight text-ink">
            <GraduationCap
              className="h-4.5 w-4.5 text-ink-secondary"
              aria-hidden="true"
            />
            Education
          </h2>
          <ul className="mt-4 divide-y divide-line">
            {member.education.map((item) => (
              <li key={item.id} className="py-3.5 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[14.5px] font-semibold text-ink">
                    {item.school}
                  </h3>
                  <span className="text-[12.5px] text-ink-muted">
                    {item.period}
                  </span>
                </div>
                <p className="mt-0.5 text-[13.5px] text-ink-secondary">
                  {item.degree}
                </p>
                {item.note && (
                  <p className="mt-1.5 text-[13px] text-ink-muted">{item.note}</p>
                )}
              </li>
            ))}
          </ul>
        </section>

        {/* Skills */}
        <section className="card p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[16px] font-semibold tracking-tight text-ink">
              Skills
            </h2>
            {isMe && (
              <button
                type="button"
                onClick={() => setEditOpen(true)}
                className="text-[12.5px] font-medium text-accent hover:underline"
              >
                Manage
              </button>
            )}
          </div>
          {member.skills.length === 0 ? (
            <p className="mt-2 text-[13px] text-ink-muted">
              No skills added yet.
            </p>
          ) : (
            <ul className="mt-3 flex flex-wrap gap-2">
              {member.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md border border-line bg-surface-muted px-3 py-1.5 text-[12.5px] font-medium text-ink"
                >
                  {skill}
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Posts by member */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[16px] font-semibold tracking-tight text-ink">
              Posts ({memberPosts.length})
            </h2>
            {isMe && (
              <Link
                to="/"
                className="text-[13px] font-medium text-accent hover:underline"
              >
                Write a post
              </Link>
            )}
          </div>
          {memberPosts.length === 0 ? (
            <EmptyState
              icon={FileText}
              title="No posts yet"
              description={
                isMe
                  ? "Posts you publish from the home feed will appear here."
                  : `${member.name.split(" ")[0]} hasn't published any updates yet.`
              }
            />
          ) : (
            memberPosts.map((post) => <PostCard key={post.id} post={post} />)
          )}
        </section>
      </div>

      {/* Right Rail */}
      <aside className="space-y-4">
        <div className="card p-4 lg:sticky lg:top-[76px]">
          <h2 className="mb-3 text-[13.5px] font-semibold tracking-tight text-ink">
            Other profiles
          </h2>
          <ul className="space-y-3">
            {peers.map((peer) => (
              <li key={peer.id}>
                <Link
                  to={`/profile/${peer.id}`}
                  className="group flex items-start gap-2.5 rounded-md p-1 -m-1 transition hover:bg-surface-hover"
                >
                  <Avatar name={peer.name} tone={peer.avatarTone} size="sm" />
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-semibold text-ink group-hover:text-accent">
                      {peer.name}
                    </p>
                    <p className="line-clamp-2 text-[12px] leading-snug text-ink-secondary">
                      {peer.headline}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {isMe && (
        <EditProfileModal
          open={editOpen}
          member={member}
          onClose={() => setEditOpen(false)}
        />
      )}
    </div>
  );
}
