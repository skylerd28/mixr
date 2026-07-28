import { BadgeCheck } from "lucide-react";
import { cn } from "@/lib/cn";
import { popularLabels, upcomingEvents } from "./discoverDemo";
import { DiscoverHorizontalRow } from "./DiscoverHorizontalRow";
import { DiscoverSectionHeader } from "./DiscoverSectionHeader";

/** Mobile-only compact rows for sidebar content — horizontal carousels, not stacked cards. */
export function DiscoverMobileHighlights() {
  return (
    <div className="flex flex-col gap-6 lg:hidden">
      <section aria-labelledby="discover-mobile-events-heading">
        <DiscoverSectionHeader title="Upcoming events" className="mb-3" />
        <DiscoverHorizontalRow>
          <ul className="flex gap-2.5">
            {upcomingEvents.map((e) => (
              <li key={e.id} className="w-[10.5rem] shrink-0">
                <div className="rounded-xl border border-mixr-border bg-mixr-surface p-3">
                  <span className="inline-flex flex-col rounded-md bg-black/35 px-2 py-1 text-center text-[10px] font-bold uppercase leading-tight text-mixr-accent">
                    <span>{e.month}</span>
                    <span className="text-sm text-white">{e.day}</span>
                  </span>
                  <p className="mt-2 line-clamp-2 text-[13px] font-semibold leading-snug text-white">
                    {e.title}
                  </p>
                  <p className="mt-1 truncate text-[11px] text-mixr-muted">{e.location}</p>
                </div>
              </li>
            ))}
          </ul>
        </DiscoverHorizontalRow>
      </section>

      <section aria-labelledby="discover-mobile-labels-heading">
        <DiscoverSectionHeader title="Popular labels" className="mb-3" />
        <DiscoverHorizontalRow>
          <ul className="flex gap-2.5">
            {popularLabels.map((label) => (
              <li key={label.id} className="w-[7.5rem] shrink-0">
                <button
                  type="button"
                  className="flex w-full flex-col items-center rounded-xl border border-mixr-border bg-mixr-surface px-2 py-3 text-center"
                >
                  <div
                    className={cn(
                      "flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br text-xs font-bold text-white",
                      label.accent
                    )}
                    aria-hidden
                  >
                    {label.initials}
                  </div>
                  <div className="mt-2 flex min-w-0 items-center gap-0.5">
                    <p className="truncate text-[12px] font-semibold text-white">{label.name}</p>
                    {label.verified ? (
                      <BadgeCheck className="h-3 w-3 shrink-0 text-mixr-accent" aria-hidden />
                    ) : null}
                  </div>
                  <p className="mt-0.5 truncate text-[10px] text-mixr-muted">{label.location}</p>
                </button>
              </li>
            ))}
          </ul>
        </DiscoverHorizontalRow>
      </section>
    </div>
  );
}
