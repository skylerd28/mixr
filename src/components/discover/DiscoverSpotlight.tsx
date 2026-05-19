import { BadgeCheck, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { cn, widgetHoverMotion } from "@/lib/cn";
import { ReleaseWaveform } from "@/components/profile/ReleaseWaveform";
import { spotlight } from "./discoverDemo";

const cardShell = cn(
  "group flex min-h-[280px] flex-col overflow-hidden rounded-card border border-mixr-border bg-mixr-surface",
  widgetHoverMotion
);

const tagClass =
  "inline-block rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white/90";

const primaryBtn =
  "mt-2 block w-full rounded-lg bg-mixr-accent py-2 text-center text-[12px] font-semibold text-white transition hover:brightness-110";

function VerifiedName({ name, verified }: { name: string; verified?: boolean }) {
  return (
    <div className="flex min-w-0 items-center gap-1">
      <p className="truncate text-[14px] font-semibold text-white">{name}</p>
      {verified ? (
        <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-mixr-accent" aria-label="Verified" />
      ) : null}
    </div>
  );
}

export function DiscoverSpotlight() {
  const { artist, release, opportunity, label } = spotlight;

  return (
    <div className="grid grid-cols-1 gap-3 min-[520px]:grid-cols-2 xl:grid-cols-4">
      <article className={cardShell}>
        <div className="relative min-h-[168px] flex-1 overflow-hidden">
          <img
            src={artist.imageSrc}
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-top transition duration-300 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
        </div>
        <div className="px-3 pb-3 pt-2">
          <VerifiedName name={artist.name} verified={artist.verified} />
          <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-mixr-muted">
            {artist.role}
          </p>
          <p className="mt-0.5 text-[11px] text-neutral-400">{artist.location}</p>
          <Link to={artist.profileHref} className={primaryBtn}>
            Follow
          </Link>
        </div>
      </article>

      <article className={cardShell}>
        <div className="relative min-h-[168px] flex-1 overflow-hidden">
          <img
            src={release.imageSrc}
            alt=""
            className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/20" />
          <span className={cn(tagClass, "absolute left-2.5 top-2.5 bg-mixr-accent/90")}>
            New release
          </span>
        </div>
        <div className="px-3 pb-3 pt-2">
          <p className="text-[14px] font-semibold text-white">{release.title}</p>
          <p className="mt-0.5 text-[11px] text-mixr-muted">{release.artist}</p>
          <div className="mt-2 flex items-center gap-2">
            <button
              type="button"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-mixr-accent bg-mixr-accent/15 text-white transition hover:bg-mixr-accent/25"
              aria-label={`Play ${release.title}`}
            >
              <Play className="h-3.5 w-3.5 translate-x-px fill-white" aria-hidden />
            </button>
            <div className="min-w-0 flex-1">
              <ReleaseWaveform seed={release.seed} />
            </div>
          </div>
          <p className="mt-1 text-[10px] tabular-nums text-mixr-muted">0:00 / {release.duration}</p>
        </div>
      </article>

      <article className={cardShell}>
        <div className="relative min-h-[168px] flex-1 overflow-hidden">
          <img
            src={opportunity.imageSrc}
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-center transition duration-300 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/25" />
          <span className={cn(tagClass, "absolute left-2.5 top-2.5 bg-black/55 ring-1 ring-white/15")}>
            Featured opportunity
          </span>
        </div>
        <div className="px-3 pb-3 pt-2">
          <p className="text-[14px] font-semibold leading-snug text-white">{opportunity.title}</p>
          <p className="mt-0.5 text-[11px] text-mixr-muted">{opportunity.subtitle}</p>
          <p className="mt-1 text-[11px] text-neutral-400">{opportunity.location}</p>
          <p className="text-[10px] text-mixr-accent">{opportunity.deadline}</p>
          <button type="button" className={primaryBtn}>
            View Details
          </button>
        </div>
      </article>

      <article className={cardShell}>
        <div className="relative min-h-[168px] flex-1 overflow-hidden">
          <img
            src={label.imageSrc}
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-center transition duration-300 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
        </div>
        <div className="px-3 pb-3 pt-2">
          <VerifiedName name={label.name} verified={label.verified} />
          <p className="mt-0.5 text-[11px] text-mixr-muted">{label.role}</p>
          <p className="mt-0.5 text-[11px] text-neutral-400">{label.location}</p>
          <button type="button" className={primaryBtn}>
            Follow
          </button>
        </div>
      </article>
    </div>
  );
}
