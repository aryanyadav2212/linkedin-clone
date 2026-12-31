interface LogoProps {
  showText?: boolean;
  size?: "sm" | "md";
}

export function Logo({ showText = true, size = "md" }: LogoProps) {
  const iconClass = size === "sm" ? "h-7 w-7" : "h-8 w-8";
  const textClass = size === "sm" ? "text-[16px]" : "text-[17px]";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 32 32"
        className={`${iconClass} shrink-0`}
        aria-hidden="true"
      >
        <rect width="32" height="32" rx="7" fill="#0f5c57" />
        <path
          d="M8 22V10h2.6l5.4 7.4L21.4 10H24v12h-2.6v-7.5L16 21.8l-5.4-7.3V22H8Z"
          fill="#f4f3ef"
        />
        <circle cx="16" cy="7.2" r="1.5" fill="#9fd1cc" />
      </svg>
      {showText && (
        <span className={`font-semibold tracking-tight text-ink ${textClass}`}>
          Meridian
        </span>
      )}
    </span>
  );
}
