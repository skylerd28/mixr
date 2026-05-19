import { Zap } from "lucide-react";
import { cn, widgetHoverMotion } from "@/lib/cn";
import { industryEvents, industryWatchlist, pulseBrief } from "./pulseDemo";

export function PulseRightRail() {
  return (
    <div className="flex w-full flex-col gap-4 lg:max-w-[320px]">
      <section
        className={cn(
          "rounded-card border border-mixr-accent/25 bg-mixr-accent/[0.08] p-4",
          widgetHoverMotion
        )}
        aria-labelledby="pulse-brief-heading"
      >
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-mixr-accent/20 text-mixr-accent">
            <Zap className="h-4 w-4" strokeWidth={1.75} aria-hidden />
          </span>
          <div>
            <h2
              id="pulse-brief-heading"
              className="text-[15px] font-semibold tracking-tight text-white"
            >
              The Pulse brief
            </h2>
            <p className="text-[11px] text-mixr-muted">Your daily snapshot of what matters.</p>
          </div>
        </div>
        <ul className="mt-4 flex flex-col gap-2">
          {pulseBrief.stats.map((stat) => (
            <li key={stat} className="text-[12px] leading-snug text-neutral-300">
              {stat}
            </li>
          ))}
        </ul>
        <a
          href="#"
          className="mt-3 inline-block text-[12px] font-semibold text-mixr-accent transition hover:brightness-110"
        >
          Read full brief →
        </a>
      </section>

      <section
        className={cn(
          "rounded-card border border-mixr-border bg-mixr-surface p-4",
          widgetHoverMotion
        )}
        aria-labelledby="pulse-watchlist-heading"
      >
        <div className="flex items-center justify-between gap-2">
          <h2
            id="pulse-watchlist-heading"
            className="text-[15px] font-semibold tracking-tight text-white"
          >
            Industry watchlist
          </h2>
          <a
            href="#"
            className="text-[12px] font-semibold text-mixr-accent transition hover:brightness-110"
          >
            Manage
          </a>
        </div>
        <ul className="mt-4 flex flex-col gap-3">
          {industryWatchlist.map((item) => (
            <li key={item.id} className="flex items-center gap-3">
              <span
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-[10px] font-bold text-white",
                  item.accent
                )}
                aria-hidden
              >
                {item.initials}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-medium text-white">{item.name}</p>
                <p className="text-[11px] text-mixr-muted">{item.ticker}</p>
              </div>
              <span
                className={cn(
                  "shrink-0 text-[12px] font-semibold tabular-nums",
                  item.up ? "text-emerald-400" : "text-red-400"
                )}
              >
                {item.change}
              </span>
            </li>
          ))}
        </ul>
        <a
          href="#"
          className="mt-3 inline-block text-[12px] font-semibold text-mixr-accent transition hover:brightness-110"
        >
          View full watchlist →
        </a>
      </section>

      <section
        className={cn(
          "rounded-card border border-mixr-border bg-mixr-surface p-4",
          widgetHoverMotion
        )}
        aria-labelledby="pulse-events-heading"
      >
        <div className="flex items-center justify-between gap-2">
          <h2
            id="pulse-events-heading"
            className="text-[15px] font-semibold tracking-tight text-white"
          >
            Upcoming industry events
          </h2>
          <a
            href="#"
            className="text-[12px] font-semibold text-mixr-accent transition hover:brightness-110"
          >
            See all
          </a>
        </div>
        <ul className="mt-4 flex flex-col gap-3">
          {industryEvents.map((e) => (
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
        <a
          href="#"
          className="mt-3 inline-block text-[12px] font-semibold text-mixr-accent transition hover:brightness-110"
        >
          View all events →
        </a>
      </section>
    </div>
  );
}
