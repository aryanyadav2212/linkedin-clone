import type { AvatarTone } from "../../types";
import { getInitials } from "../../utils/format";

const TONE_CLASSES: Record<AvatarTone, string> = {
  spruce: "bg-[#0f5c57] text-[#f3f9f8]",
  slate: "bg-[#3f4b56] text-[#f4f6f8]",
  terracotta: "bg-[#9a4a31] text-[#fdf4f1]",
  plum: "bg-[#5a3e5e] text-[#f8f3f9]",
  ochre: "bg-[#8a6116] text-[#fcf7ec]",
  cobalt: "bg-[#294c7a] text-[#f1f5fb]",
  moss: "bg-[#3c5a40] text-[#f2f7f3]",
  charcoal: "bg-[#2c2a27] text-[#f4f2ee]",
};

const SIZE_CLASSES = {
  xs: "h-7 w-7 text-[11px]",
  sm: "h-9 w-9 text-xs",
  md: "h-11 w-11 text-sm",
  lg: "h-16 w-16 text-lg",
  xl: "h-24 w-24 text-2xl",
};

interface AvatarProps {
  name: string;
  tone: AvatarTone;
  size?: keyof typeof SIZE_CLASSES;
  ring?: boolean;
  className?: string;
}

export function Avatar({
  name,
  tone,
  size = "md",
  ring = false,
  className = "",
}: AvatarProps) {
  return (
    <div
      role="img"
      aria-label={name}
      className={[
        "inline-flex shrink-0 select-none items-center justify-center rounded-full font-semibold tracking-tight",
        TONE_CLASSES[tone],
        SIZE_CLASSES[size],
        ring ? "ring-4 ring-surface" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {getInitials(name)}
    </div>
  );
}
