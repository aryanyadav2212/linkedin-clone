import { useState, type FormEvent } from "react";
import { useApp } from "../../context/AppContext";
import type { AvatarTone, CoverPattern, Member } from "../../types";
import { Avatar } from "../shared/Avatar";
import { CoverBanner } from "../shared/CoverBanner";
import { Modal } from "../shared/Modal";

const TONES: AvatarTone[] = [
  "spruce",
  "cobalt",
  "terracotta",
  "plum",
  "moss",
  "ochre",
  "slate",
  "charcoal",
];

const PATTERNS: { id: CoverPattern; label: string }[] = [
  { id: "strata", label: "Strata" },
  { id: "grid", label: "Grid" },
  { id: "lines", label: "Lines" },
  { id: "dots", label: "Dots" },
  { id: "horizon", label: "Horizon" },
];

interface EditProfileModalProps {
  open: boolean;
  member: Member;
  onClose: () => void;
}

export function EditProfileModal({
  open,
  member,
  onClose,
}: EditProfileModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Edit profile"
      subtitle="Changes are saved locally in your browser."
    >
      {open ? <EditProfileForm member={member} onClose={onClose} /> : null}
    </Modal>
  );
}

function EditProfileForm({
  member,
  onClose,
}: {
  member: Member;
  onClose: () => void;
}) {
  const { updateProfile } = useApp();

  const [name, setName] = useState(member.name);
  const [headline, setHeadline] = useState(member.headline);
  const [location, setLocation] = useState(member.location);
  const [company, setCompany] = useState(member.company);
  const [about, setAbout] = useState(member.about);
  const [skillsInput, setSkillsInput] = useState(member.skills.join(", "));
  const [openTo, setOpenTo] = useState(member.openTo ?? "");
  const [website, setWebsite] = useState(member.website ?? "");
  const [avatarTone, setAvatarTone] = useState<AvatarTone>(member.avatarTone);
  const [coverPattern, setCoverPattern] = useState<CoverPattern>(
    member.coverPattern,
  );
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (name.trim().length < 2) {
      setError("Name must be at least 2 characters.");
      return;
    }
    if (headline.trim().length < 4) {
      setError("Add a short headline describing what you do.");
      return;
    }

    const skills = Array.from(
      new Set(
        skillsInput
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
      ),
    ).slice(0, 14);

    updateProfile({
      name,
      headline,
      location,
      company,
      about,
      skills,
      openTo,
      website,
      avatarTone,
      coverPattern,
    });
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Live preview */}
      <div className="overflow-hidden rounded-lg border border-line bg-surface">
        <CoverBanner pattern={coverPattern} className="h-20" />
        <div className="-mt-7 flex items-end gap-3 px-4 pb-3">
          <Avatar name={name || "User"} tone={avatarTone} size="lg" ring />
          <div className="min-w-0 pb-0.5">
            <p className="truncate text-[14px] font-semibold text-ink">
              {name || "Your name"}
            </p>
            <p className="truncate text-[12px] text-ink-secondary">
              {headline || "Your headline"}
            </p>
          </div>
        </div>
      </div>

      {/* Appearance selectors */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <span className="mb-1.5 block text-[12.5px] font-medium text-ink">
            Avatar tone
          </span>
          <div className="flex flex-wrap gap-2">
            {TONES.map((tone) => (
              <button
                key={tone}
                type="button"
                onClick={() => setAvatarTone(tone)}
                aria-label={`Select ${tone} avatar color`}
                aria-pressed={avatarTone === tone}
                className={`rounded-full p-0.5 transition ${
                  avatarTone === tone
                    ? "ring-2 ring-accent ring-offset-2"
                    : "opacity-80 hover:opacity-100"
                }`}
              >
                <Avatar name={name || "A"} tone={tone} size="xs" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <label
            htmlFor="edit-cover"
            className="mb-1.5 block text-[12.5px] font-medium text-ink"
          >
            Cover pattern
          </label>
          <select
            id="edit-cover"
            value={coverPattern}
            onChange={(event) =>
              setCoverPattern(event.target.value as CoverPattern)
            }
            className="h-9 w-full rounded-md border border-line bg-surface px-3 text-[13.5px] text-ink focus:border-accent focus:outline-none"
          >
            {PATTERNS.map((pattern) => (
              <option key={pattern.id} value={pattern.id}>
                {pattern.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-md border border-danger/20 bg-danger-soft px-3 py-2 text-[12.5px] font-medium text-danger"
        >
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label
            htmlFor="edit-name"
            className="mb-1 block text-[12.5px] font-medium text-ink"
          >
            Full name
          </label>
          <input
            id="edit-name"
            type="text"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="h-9 w-full rounded-md border border-line bg-surface px-3 text-[13.5px] text-ink focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="edit-company"
            className="mb-1 block text-[12.5px] font-medium text-ink"
          >
            Current company
          </label>
          <input
            id="edit-company"
            type="text"
            value={company}
            onChange={(event) => setCompany(event.target.value)}
            className="h-9 w-full rounded-md border border-line bg-surface px-3 text-[13.5px] text-ink focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="edit-headline"
          className="mb-1 block text-[12.5px] font-medium text-ink"
        >
          Headline
        </label>
        <input
          id="edit-headline"
          type="text"
          required
          value={headline}
          onChange={(event) => setHeadline(event.target.value)}
          className="h-9 w-full rounded-md border border-line bg-surface px-3 text-[13.5px] text-ink focus:border-accent focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label
            htmlFor="edit-location"
            className="mb-1 block text-[12.5px] font-medium text-ink"
          >
            Location
          </label>
          <input
            id="edit-location"
            type="text"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            className="h-9 w-full rounded-md border border-line bg-surface px-3 text-[13.5px] text-ink focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="edit-website"
            className="mb-1 block text-[12.5px] font-medium text-ink"
          >
            Website
          </label>
          <input
            id="edit-website"
            type="text"
            placeholder="yourdomain.dev"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
            className="h-9 w-full rounded-md border border-line bg-surface px-3 text-[13.5px] text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="edit-open-to"
          className="mb-1 block text-[12.5px] font-medium text-ink"
        >
          Open to (optional)
        </label>
        <input
          id="edit-open-to"
          type="text"
          placeholder="e.g. Frontend internships & entry-level roles"
          value={openTo}
          onChange={(event) => setOpenTo(event.target.value)}
          className="h-9 w-full rounded-md border border-line bg-surface px-3 text-[13.5px] text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="edit-about"
          className="mb-1 block text-[12.5px] font-medium text-ink"
        >
          About
        </label>
        <textarea
          id="edit-about"
          rows={4}
          value={about}
          onChange={(event) => setAbout(event.target.value)}
          className="w-full resize-y rounded-md border border-line bg-surface px-3 py-2 text-[13.5px] leading-relaxed text-ink focus:border-accent focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="edit-skills"
          className="mb-1 block text-[12.5px] font-medium text-ink"
        >
          Skills (comma-separated)
        </label>
        <input
          id="edit-skills"
          type="text"
          placeholder="React, TypeScript, Tailwind CSS"
          value={skillsInput}
          onChange={(event) => setSkillsInput(event.target.value)}
          className="h-9 w-full rounded-md border border-line bg-surface px-3 text-[13.5px] text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
        />
      </div>

      <div className="flex items-center justify-end gap-2 border-t border-line pt-4">
        <button
          type="button"
          onClick={onClose}
          className="rounded-md px-3.5 py-2 text-[13px] font-medium text-ink-secondary transition hover:bg-surface-hover hover:text-ink"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-md bg-accent px-4 py-2 text-[13px] font-medium text-white transition hover:bg-accent-hover"
        >
          Save changes
        </button>
      </div>
    </form>
  );
}
