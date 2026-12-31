import {
  Bookmark,
  Briefcase,
  CheckCircle2,
  Clock,
  MapPin,
} from "lucide-react";
import { useMemo, useState } from "react";
import { EmptyState } from "../components/shared/EmptyState";
import { Avatar } from "../components/shared/Avatar";
import { useApp } from "../context/AppContext";
import { INITIAL_JOBS } from "../data/mockData";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { formatRelativeTime } from "../utils/format";

type JobFilter = "all" | "Remote" | "Internship" | "saved";

export function JobsPage() {
  useDocumentTitle("Jobs");
  const { savedJobIds, appliedJobIds, toggleSaveJob, applyToJob } = useApp();
  const [filter, setFilter] = useState<JobFilter>("all");
  const [selectedJobId, setSelectedJobId] = useState<string>(INITIAL_JOBS[0].id);

  const visibleJobs = useMemo(() => {
    if (filter === "all") return INITIAL_JOBS;
    if (filter === "saved") {
      return INITIAL_JOBS.filter((job) => savedJobIds.includes(job.id));
    }
    if (filter === "Remote") {
      return INITIAL_JOBS.filter((job) => job.workMode === "Remote");
    }
    return INITIAL_JOBS.filter((job) => job.type === "Internship");
  }, [filter, savedJobIds]);

  const activeJob =
    visibleJobs.find((job) => job.id === selectedJobId) ?? visibleJobs[0] ?? null;

  const isSaved = activeJob ? savedJobIds.includes(activeJob.id) : false;
  const isApplied = activeJob ? appliedJobIds.includes(activeJob.id) : false;

  const filters: { id: JobFilter; label: string }[] = [
    { id: "all", label: "All roles" },
    { id: "Remote", label: "Remote" },
    { id: "Internship", label: "Internships" },
    { id: "saved", label: `Saved (${savedJobIds.length})` },
  ];

  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight text-ink">
            Jobs
          </h1>
          <p className="mt-1 text-[13.5px] text-ink-secondary">
            Sample frontend and design engineering roles for demo exploration.
          </p>
        </div>
        <span className="text-[12.5px] text-ink-muted tabular-nums">
          {appliedJobIds.length} demo{" "}
          {appliedJobIds.length === 1 ? "application" : "applications"} recorded
        </span>
      </header>

      <div
        role="tablist"
        aria-label="Filter jobs"
        className="flex flex-wrap items-center gap-1.5"
      >
        {filters.map((item) => {
          const active = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(item.id)}
              className={[
                "rounded-md border px-3 py-1.5 text-[13px] font-medium transition",
                active
                  ? "border-accent bg-accent text-white"
                  : "border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink",
              ].join(" ")}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {visibleJobs.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          title="No roles match this filter"
          description="Save a role from the list or switch back to All roles to explore open sample listings."
          action={
            <button
              type="button"
              onClick={() => setFilter("all")}
              className="rounded-md bg-accent px-4 py-2 text-[13px] font-medium text-white transition hover:bg-accent-hover"
            >
              Show all roles
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[360px_minmax(0,1fr)]">
          {/* Job List */}
          <ul className="space-y-2.5">
            {visibleJobs.map((job) => {
              const selected = activeJob?.id === job.id;
              const jobSaved = savedJobIds.includes(job.id);
              const jobApplied = appliedJobIds.includes(job.id);

              return (
                <li key={job.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedJobId(job.id)}
                    className={[
                      "card w-full p-4 text-left transition",
                      selected
                        ? "border-accent ring-1 ring-accent"
                        : "hover:border-line-strong",
                    ].join(" ")}
                  >
                    <div className="flex items-start gap-3">
                      <Avatar name={job.company} tone={job.avatarTone} size="sm" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h2 className="text-[14px] font-semibold text-ink leading-snug">
                            {job.title}
                          </h2>
                          {jobSaved && (
                            <Bookmark
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 fill-amber-ink/20 text-amber-ink"
                              aria-label="Saved"
                            />
                          )}
                        </div>
                        <p className="mt-0.5 text-[13px] font-medium text-ink-secondary">
                          {job.company}
                        </p>
                        <p className="mt-1.5 text-[12px] text-ink-muted">
                          {job.location} · {job.workMode}
                        </p>
                        <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11.5px]">
                          <span className="rounded bg-surface-muted px-2 py-0.5 font-medium text-ink-secondary">
                            {job.type}
                          </span>
                          <span className="text-ink-muted">
                            {formatRelativeTime(job.postedAt)} ago
                          </span>
                          {jobApplied && (
                            <span className="font-medium text-success">
                              · Applied (demo)
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Job Detail */}
          {activeJob && (
            <article className="card h-fit p-5 sm:p-6 lg:sticky lg:top-[76px]">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
                <div className="flex items-start gap-3.5">
                  <Avatar
                    name={activeJob.company}
                    tone={activeJob.avatarTone}
                    size="md"
                  />
                  <div>
                    <h2 className="text-[19px] font-semibold tracking-tight text-ink">
                      {activeJob.title}
                    </h2>
                    <p className="mt-0.5 text-[14px] font-medium text-ink-secondary">
                      {activeJob.company} · {activeJob.team}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] text-ink-muted">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {activeJob.location} ({activeJob.workMode})
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        Posted {formatRelativeTime(activeJob.postedAt)} ago
                      </span>
                    </div>
                  </div>
                </div>

                <span className="rounded-md bg-surface-muted px-3 py-1.5 text-[13px] font-semibold text-ink tabular-nums">
                  {activeJob.compensation}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                {isApplied ? (
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-success/25 bg-success-soft px-4 py-2 text-[13px] font-medium text-success">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Demo application saved
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      applyToJob(
                        activeJob.id,
                        activeJob.title,
                        activeJob.company,
                      )
                    }
                    className="rounded-md bg-accent px-4 py-2 text-[13px] font-medium text-white transition hover:bg-accent-hover"
                  >
                    Record demo application
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => toggleSaveJob(activeJob.id)}
                  aria-pressed={isSaved}
                  className={[
                    "inline-flex items-center gap-1.5 rounded-md border px-3.5 py-2 text-[13px] font-medium transition",
                    isSaved
                      ? "border-amber-ink/30 bg-amber-soft text-amber-ink"
                      : "border-line-strong bg-surface text-ink hover:bg-surface-hover",
                  ].join(" ")}
                >
                  <Bookmark
                    className={`h-4 w-4 ${isSaved ? "fill-amber-ink/20" : ""}`}
                    aria-hidden="true"
                  />
                  {isSaved ? "Saved" : "Save role"}
                </button>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <h3 className="text-[14px] font-semibold text-ink">
                    About the role
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.65] text-ink-secondary">
                    {activeJob.summary}
                  </p>
                </div>

                <div>
                  <h3 className="text-[14px] font-semibold text-ink">
                    What they look for
                  </h3>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[13.5px] leading-relaxed text-ink-secondary">
                    {activeJob.requirements.map((req) => (
                      <li key={req}>{req}</li>
                    ))}
                  </ul>
                </div>

                <p className="rounded-md bg-surface-muted px-3.5 py-2.5 text-[12px] text-ink-muted">
                  These listings are local mock data for demonstration. Applying
                  only records the status in your browser&apos;s localStorage.
                </p>
              </div>
            </article>
          )}
        </div>
      )}
    </div>
  );
}
