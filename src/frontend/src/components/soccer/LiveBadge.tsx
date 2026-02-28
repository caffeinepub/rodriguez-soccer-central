interface LiveBadgeProps {
  minute?: bigint | null;
  size?: "sm" | "md";
}

export function LiveBadge({ minute, size = "md" }: LiveBadgeProps) {
  const textSize = size === "sm" ? "text-[10px]" : "text-xs";
  const padding = size === "sm" ? "px-1.5 py-0.5" : "px-2 py-1";

  return (
    <span
      className={`inline-flex items-center gap-1 ${padding} ${textSize} font-display font-black uppercase tracking-wider rounded bg-live-red/20 text-accent-foreground border border-live-red/40`}
      aria-label="Live match"
    >
      <span
        className="w-1.5 h-1.5 rounded-full bg-live-red animate-live shrink-0"
        aria-hidden="true"
      />
      {minute !== undefined && minute !== null ? `${Number(minute)}'` : "LIVE"}
    </span>
  );
}
