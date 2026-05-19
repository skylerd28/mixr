import { cn } from "@/lib/cn";

export function Waveform({
  className,
  compact,
}: {
  className?: string;
  /** Tighter bars for track rows */
  compact?: boolean;
}) {
  const heights = compact
    ? [4, 9, 6, 11, 5, 10, 7, 12, 6, 9, 4, 8, 5, 10]
    : [5, 12, 8, 16, 7, 14, 9, 18, 6, 13, 8, 15, 5, 11];
  return (
    <div
      className={cn(
        "flex items-end gap-px",
        compact ? "h-5" : "h-7",
        className
      )}
      aria-hidden
    >
      {heights.map((h, i) => (
        <span
          key={i}
          className={cn(
            "rounded-full bg-mixr-accent/80",
            compact ? "w-[2px]" : "w-[3px]"
          )}
          style={{ height: `${h}px` }}
        />
      ))}
    </div>
  );
}
