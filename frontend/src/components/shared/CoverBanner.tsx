import type { CoverPattern } from "../../types";

const PATTERN_STYLES: Record<
  CoverPattern,
  { backgroundColor: string; backgroundImage: string; backgroundSize: string }
> = {
  strata: {
    backgroundColor: "#183936",
    backgroundImage:
      "repeating-linear-gradient(-18deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 18px)",
    backgroundSize: "auto",
  },
  grid: {
    backgroundColor: "#2e2b27",
    backgroundImage:
      "linear-gradient(to right, rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.07) 1px, transparent 1px)",
    backgroundSize: "24px 24px",
  },
  lines: {
    backgroundColor: "#20364b",
    backgroundImage:
      "repeating-linear-gradient(90deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 22px)",
    backgroundSize: "auto",
  },
  dots: {
    backgroundColor: "#3e2f42",
    backgroundImage:
      "radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1px)",
    backgroundSize: "16px 16px",
  },
  horizon: {
    backgroundColor: "#2a4132",
    backgroundImage:
      "repeating-linear-gradient(0deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 14px)",
    backgroundSize: "auto",
  },
};

interface CoverBannerProps {
  pattern: CoverPattern;
  className?: string;
}

export function CoverBanner({ pattern, className = "h-24" }: CoverBannerProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden ${className}`}
      style={PATTERN_STYLES[pattern]}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(0,0,0,0.18) 100%)",
        }}
      />
    </div>
  );
}
