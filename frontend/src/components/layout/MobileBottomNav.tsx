import { Bell, Briefcase, Home, Users } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useApp } from "../../context/AppContext";

const MOBILE_ITEMS = [
  { to: "/", label: "Home", icon: Home, end: true },
  { to: "/network", label: "Network", icon: Users, end: false },
  { to: "/jobs", label: "Jobs", icon: Briefcase, end: false },
  { to: "/notifications", label: "Alerts", icon: Bell, end: false },
];

export function MobileBottomNav() {
  const { unreadCount } = useApp();

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed right-0 bottom-0 left-0 z-40 border-t border-line bg-surface/95 backdrop-blur md:hidden"
    >
      <div className="grid grid-cols-4">
        {MOBILE_ITEMS.map((item) => {
          const Icon = item.icon;
          const showBadge = item.to === "/notifications" && unreadCount > 0;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                [
                  "relative flex flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-medium transition",
                  isActive ? "text-accent" : "text-ink-secondary",
                ].join(" ")
              }
            >
              <span className="relative inline-flex">
                <Icon className="h-5 w-5" aria-hidden="true" />
                {showBadge && (
                  <span
                    aria-label={`${unreadCount} unread notifications`}
                    className="absolute -top-1 -right-2 flex h-3.5 min-w-[14px] items-center justify-center rounded-full bg-accent px-1 text-[9px] font-semibold text-white tabular-nums"
                  >
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </span>
                )}
              </span>
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
