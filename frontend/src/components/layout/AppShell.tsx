import { Outlet } from "react-router-dom";
import { ToastRegion } from "../shared/ToastRegion";
import { MobileBottomNav } from "./MobileBottomNav";
import { TopNav } from "./TopNav";

export function AppShell() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      <TopNav />

      <main
        id="main-content"
        className="mx-auto w-full max-w-[1220px] px-4 pt-5 pb-24 sm:px-6 md:pb-12"
      >
        <Outlet />
      </main>

      <MobileBottomNav />
      <ToastRegion />
    </div>
  );
}
