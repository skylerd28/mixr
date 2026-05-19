import { Link } from "react-router-dom";
import { cn } from "@/lib/cn";

export type NetworkUserCardProps = {
  name: string;
  subtitle?: string;
  /** Shown in accent to the right of the subtitle (e.g. mutual friends). */
  mutualLabel?: string;
  avatarSrc: string;
  /** When omitted, the card is a non-link placeholder (demo profile not wired yet). */
  profileHref?: string;
};

export function NetworkUserCard({
  name,
  subtitle,
  mutualLabel,
  avatarSrc,
  profileHref,
}: NetworkUserCardProps) {
  const className = cn(
    "group flex flex-col overflow-hidden rounded-card border border-mixr-border bg-mixr-surface",
    "shadow-sm shadow-black/20 transition-colors",
    profileHref
      ? "hover:border-white/15 hover:bg-white/[0.03]"
      : "cursor-default"
  );

  const body = (
    <>
      <div className="aspect-[4/3] w-full overflow-hidden bg-black/40">
        <img
          src={avatarSrc}
          alt={name}
          className={cn(
            "h-full w-full object-cover transition-transform duration-300",
            profileHref && "group-hover:scale-[1.03]"
          )}
        />
      </div>
      <div className="flex flex-col gap-0.5 px-3 py-3">
        <p className="truncate text-[15px] font-semibold text-white">{name}</p>
        {subtitle || mutualLabel ? (
          <div className="flex min-w-0 items-baseline justify-between gap-2">
            {subtitle ? (
              <p className="min-w-0 truncate text-[13px] text-mixr-muted">
                {subtitle}
              </p>
            ) : (
              <span className="min-w-0 flex-1" />
            )}
            {mutualLabel ? (
              <p className="shrink-0 text-right text-[11px] font-medium leading-none text-mixr-accent">
                {mutualLabel}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </>
  );

  if (profileHref) {
    return (
      <Link to={profileHref} className={className}>
        {body}
      </Link>
    );
  }

  return (
    <article className={className} aria-label={`${name} (profile coming soon)`}>
      {body}
    </article>
  );
}
