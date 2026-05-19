import { BadgeCheck } from "lucide-react";
import { cn, widgetHoverMotion } from "@/lib/cn";
import {
  popularLabels,
  recommendedForYou,
  upcomingEvents,
} from "./discoverDemo";

export function DiscoverRightRail() {
  return (
    <div className="flex w-full flex-col gap-4 lg:max-w-[320px]">
      <section
        className={cn(
          "rounded-card border border-mixr-border bg-mixr-surface p-4",
          widgetHoverMotion
        )}
        aria-labelledby="discover-recommended-heading"
      >
        <h2
          id="discover-recommended-heading"
          className="text-[15px] font-semibold tracking-tight text-white"
        >
          Recommended for you
        </h2>
        <ul className="mt-4 flex flex-col gap-3.5">
          {recommendedForYou.map((item) => (
            <li key={item.id} className="flex gap-3">
              <img
                src={item.iconSrc}
                alt=""
                className="mt-0.5 h-10 w-10 shrink-0 rounded-md object-cover ring-1 ring-inset ring-white/10"
                width={40}
                height={40}
                loading="lazy"
                decoding="async"
              />
              <div className="min-w-0 flex-1">
                <a
                  href={item.href}
                  className="group block text-[13px] font-medium leading-snug text-white underline-offset-2 hover:text-mixr-accent hover:underline"
                >
                  {item.title}
                </a>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <p className="text-[11px] font-semibold text-mixr-accent">{item.source}</p>
                  <span className="rounded border border-white/10 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-mixr-muted">
                    {item.tag}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section
        className={cn(
          "rounded-card border border-mixr-border bg-mixr-surface p-4",
          widgetHoverMotion
        )}
        aria-labelledby="discover-events-heading"
      >
        <div className="flex items-center justify-between gap-2">
          <h2
            id="discover-events-heading"
            className="text-[15px] font-semibold tracking-tight text-white"
          >
            Upcoming events
          </h2>
          <a
            href="#"
            className="text-[12px] font-semibold text-mixr-accent transition hover:brightness-110"
          >
            See all
          </a>
        </div>
        <ul className="mt-4 flex flex-col gap-3">
          {upcomingEvents.map((e) => (
            <li
              key={e.id}
              className="flex gap-3 rounded-lg border border-mixr-border/80 p-2.5"
            >
              <span className="flex w-12 shrink-0 flex-col items-center justify-center rounded-md bg-black/35 py-1.5 text-center text-[10px] font-bold uppercase leading-tight text-mixr-accent">
                <span>{e.month}</span>
                <span className="text-sm text-white">{e.day}</span>
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold leading-snug text-white">{e.title}</p>
                <p className="mt-0.5 text-[11px] text-mixr-muted">{e.location}</p>
              </div>
              <button
                type="button"
                className="shrink-0 self-center rounded-lg border border-white/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-neutral-200 transition hover:border-white/20 hover:bg-white/[0.05]"
              >
                Interested
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section
        className={cn(
          "rounded-card border border-mixr-border bg-mixr-surface p-4",
          widgetHoverMotion
        )}
        aria-labelledby="discover-labels-heading"
      >
        <div className="flex items-center justify-between gap-2">
          <h2
            id="discover-labels-heading"
            className="text-[15px] font-semibold tracking-tight text-white"
          >
            Popular labels
          </h2>
          <a
            href="#"
            className="text-[12px] font-semibold text-mixr-accent transition hover:brightness-110"
          >
            See all
          </a>
        </div>
        <ul className="mt-4 flex flex-col gap-4">
          {popularLabels.map((label) => (
            <li key={label.id} className="flex gap-3">
              <div
                className={cn(
                  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-xs font-bold text-white",
                  label.accent
                )}
                aria-hidden
              >
                {label.initials}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex min-w-0 items-center gap-1">
                  <p className="truncate text-[13px] font-semibold text-white">{label.name}</p>
                  {label.verified ? (
                    <BadgeCheck
                      className="h-3.5 w-3.5 shrink-0 text-mixr-accent"
                      aria-label="Verified"
                    />
                  ) : null}
                </div>
                <p className="truncate text-[11px] text-mixr-muted">{label.location}</p>
              </div>
              <button
                type="button"
                className="shrink-0 self-center rounded-lg border border-white/10 px-2.5 py-1.5 text-[11px] font-semibold text-neutral-200 transition hover:border-white/20 hover:bg-white/[0.05]"
              >
                Follow
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
