import { BadgeCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { cn, widgetHoverMotion } from "@/lib/cn";
import { TrackPlayButton } from "@/components/profile/TrackPlayback";
import { spotlight } from "./discoverDemo";
import { DiscoverHorizontalRow } from "./DiscoverHorizontalRow";

const cardShell = cn(
  "group flex min-h-[240px] flex-col overflow-hidden rounded-xl border border-mixr-border bg-mixr-surface lg:min-h-[280px] lg:rounded-card",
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
    <DiscoverHorizontalRow>
      <div className="flex gap-3 lg:grid lg:grid-cols-2 lg:gap-3 xl:grid-cols-4">
        <article className={cn(cardShell, "w-[72%] shrink-0 sm:w-[58%] lg:w-auto")}>
          <div className="relative min-h-[140px] flex-1 overflow-hidden lg:min-h-[168px]">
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

        <article className={cn(cardShell, "w-[72%] shrink-0 sm:w-[58%] lg:w-auto")}>
          <div className="relative min-h-[140px] flex-1 overflow-hidden lg:min-h-[168px]">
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
            <div className="mt-2 flex items-center gap-2.5">
              <TrackPlayButton
                title={release.title}
                spotifyUri={release.spotifyUri}
                variant="outline"
                className="!h-8 !w-8"
              />
              <p className="text-[11px] tabular-nums text-mixr-muted">{release.duration}</p>
            </div>
          </div>
        </article>

        <article className={cn(cardShell, "w-[72%] shrink-0 sm:w-[58%] lg:w-auto")}>
          <div className="relative min-h-[140px] flex-1 overflow-hidden lg:min-h-[168px]">
            <img
              src={opportunity.imageSrc}
              alt=""
              className="absolute inset-0 h-full w-full object-cover object-center transition duration-300 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/25" />
            <span
              className={cn(tagClass, "absolute left-2.5 top-2.5 bg-black/55 ring-1 ring-white/15")}
            >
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

        <article className={cn(cardShell, "w-[72%] shrink-0 sm:w-[58%] lg:w-auto")}>
          <div className="relative min-h-[140px] flex-1 overflow-hidden lg:min-h-[168px]">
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
    </DiscoverHorizontalRow>
  );
}
