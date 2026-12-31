import { CheckCircle2, Info, RotateCcw, X } from "lucide-react";
import { useApp } from "../../context/AppContext";

export function ToastRegion() {
  const { toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed right-4 bottom-20 z-50 flex flex-col gap-2 md:bottom-5"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.tone === "success"
            ? CheckCircle2
            : toast.tone === "warning"
              ? RotateCcw
              : Info;
        const iconTone =
          toast.tone === "success"
            ? "text-[#86efac]"
            : toast.tone === "warning"
              ? "text-[#fcd34d]"
              : "text-[#9fd1cc]";

        return (
          <div
            key={toast.id}
            className="pointer-events-auto flex min-w-[240px] max-w-sm items-center justify-between gap-3 rounded-lg border border-ink/20 bg-ink px-3.5 py-2.5 text-[13px] font-medium text-white shadow-[var(--shadow-popover)]"
          >
            <span className="flex items-center gap-2">
              <Icon className={`h-4 w-4 shrink-0 ${iconTone}`} aria-hidden="true" />
              <span>{toast.text}</span>
            </span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="rounded p-0.5 text-white/60 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
