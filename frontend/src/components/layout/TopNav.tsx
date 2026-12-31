import {
  Bell,
  Briefcase,
  ChevronDown,
  Home,
  LogIn,
  LogOut,
  RotateCcw,
  Search,
  User,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, NavLink, useNavigate, useSearchParams } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import { Avatar } from "../shared/Avatar";
import { Logo } from "../shared/Logo";

const NAV_ITEMS = [
  { to: "/", label: "Home", icon: Home, end: true },
  { to: "/network", label: "Network", icon: Users, end: false },
  { to: "/jobs", label: "Jobs", icon: Briefcase, end: false },
  { to: "/notifications", label: "Notifications", icon: Bell, end: false },
];

export function TopNav() {
  const { currentUser, unreadCount, session, resetDemoData, signOutDemo } =
    useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [draftQuery, setDraftQuery] = useState<string | null>(null);
  const query = draftQuery ?? searchParams.get("q") ?? "";
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  const handleSearchSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = query.trim();
    setDraftQuery(null);
    if (!trimmed) {
      navigate("/search");
    } else {
      navigate(`/search?q=${encodeURIComponent(trimmed)}`);
    }
    setMobileSearchOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-[1220px] items-center justify-between gap-3 px-4 sm:px-6">
        {/* Left: Brand + desktop search */}
        <div className="flex min-w-0 flex-1 items-center gap-4">
          <Link
            to="/"
            aria-label="Meridian home"
            className="shrink-0 rounded-md focus-visible:outline-offset-4"
          >
            <Logo size="sm" />
          </Link>

          <form
            onSubmit={handleSearchSubmit}
            role="search"
            className="relative hidden w-full max-w-[300px] sm:block"
          >
            <label htmlFor="desktop-search" className="sr-only">
              Search people and posts
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              id="desktop-search"
              type="search"
              value={query}
              onChange={(event) => setDraftQuery(event.target.value)}
              placeholder="Search people or posts"
              className="h-9 w-full rounded-md border border-line bg-surface-muted pr-3 pl-9 text-[13.5px] text-ink placeholder:text-ink-muted transition focus:border-accent focus:bg-surface focus:outline-none"
            />
          </form>
        </div>

        {/* Center/Right: Desktop nav links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const showBadge = item.to === "/notifications" && unreadCount > 0;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  [
                    "relative flex h-14 items-center gap-1.5 border-b-2 px-3 text-[13.5px] font-medium transition",
                    isActive
                      ? "border-accent text-accent"
                      : "border-transparent text-ink-secondary hover:text-ink",
                  ].join(" ")
                }
              >
                <span className="relative inline-flex">
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  {showBadge && (
                    <span
                      aria-label={`${unreadCount} unread notifications`}
                      className="absolute -top-1.5 -right-2 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold text-white tabular-nums"
                    >
                      {unreadCount > 9 ? "9+" : unreadCount}
                    </span>
                  )}
                </span>
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Right: Mobile search toggle + Profile menu */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMobileSearchOpen((open) => !open)}
            aria-label="Toggle search"
            aria-expanded={mobileSearchOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-ink-secondary transition hover:bg-surface-hover hover:text-ink sm:hidden"
          >
            {mobileSearchOpen ? (
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            ) : (
              <Search className="h-4.5 w-4.5" aria-hidden="true" />
            )}
          </button>

          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              className="flex items-center gap-2 rounded-md border border-transparent px-1.5 py-1 transition hover:border-line hover:bg-surface-muted"
            >
              <Avatar
                name={currentUser.name}
                tone={currentUser.avatarTone}
                size="xs"
              />
              <span className="hidden text-[13px] font-medium text-ink lg:inline">
                {currentUser.name.split(" ")[0]}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-ink-muted transition ${
                  menuOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {menuOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-64 rounded-xl border border-line bg-surface p-1.5 shadow-[var(--shadow-popover)]"
              >
                <div className="border-b border-line px-3 py-2.5">
                  <div className="flex items-center gap-2.5">
                    <Avatar
                      name={currentUser.name}
                      tone={currentUser.avatarTone}
                      size="sm"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-[13.5px] font-semibold text-ink">
                        {currentUser.name}
                      </p>
                      <p className="truncate text-[12px] text-ink-secondary">
                        {session?.signedIn
                          ? session.email
                          : "Demo mode (signed out)"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="py-1">
                  <Link
                    role="menuitem"
                    to={`/profile/${currentUser.id}`}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2.5 rounded-md px-3 py-2 text-[13px] font-medium text-ink transition hover:bg-surface-hover"
                  >
                    <User className="h-4 w-4 text-ink-secondary" aria-hidden="true" />
                    View profile
                  </Link>
                  <Link
                    role="menuitem"
                    to="/signin"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2.5 rounded-md px-3 py-2 text-[13px] font-medium text-ink transition hover:bg-surface-hover"
                  >
                    <LogIn className="h-4 w-4 text-ink-secondary" aria-hidden="true" />
                    Sign in UI (demo)
                  </Link>
                  <Link
                    role="menuitem"
                    to="/signup"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2.5 rounded-md px-3 py-2 text-[13px] font-medium text-ink transition hover:bg-surface-hover"
                  >
                    <UserPlus className="h-4 w-4 text-ink-secondary" aria-hidden="true" />
                    Create account UI (demo)
                  </Link>
                </div>

                <div className="border-t border-line pt-1">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      resetDemoData();
                      setMenuOpen(false);
                    }}
                    className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-left text-[13px] font-medium text-ink-secondary transition hover:bg-surface-hover hover:text-ink"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Reset demo data
                  </button>
                  {session?.signedIn && (
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        signOutDemo();
                        setMenuOpen(false);
                      }}
                      className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-left text-[13px] font-medium text-danger transition hover:bg-danger-soft"
                    >
                      <LogOut className="h-4 w-4" aria-hidden="true" />
                      Sign out of demo
                    </button>
                  )}
                </div>

                <p className="mt-1 rounded-md bg-surface-muted px-3 py-2 text-[11px] leading-snug text-ink-muted">
                  Frontend-only demo. Changes persist in your browser via
                  localStorage.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Expandable mobile search row */}
      {mobileSearchOpen && (
        <div className="border-t border-line bg-surface px-4 py-2.5 sm:hidden">
          <form onSubmit={handleSearchSubmit} role="search" className="relative">
            <label htmlFor="mobile-search" className="sr-only">
              Search people and posts
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              id="mobile-search"
              type="search"
              autoFocus
              value={query}
              onChange={(event) => setDraftQuery(event.target.value)}
              placeholder="Search people or posts"
              className="h-9 w-full rounded-md border border-line bg-surface-muted pr-3 pl-9 text-[13.5px] text-ink placeholder:text-ink-muted focus:border-accent focus:bg-surface focus:outline-none"
            />
          </form>
        </div>
      )}
    </header>
  );
}
