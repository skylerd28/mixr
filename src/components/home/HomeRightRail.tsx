import { cn, widgetHoverMotion } from "@/lib/cn";
import {
  industryHighlights,
  peopleYouMayKnow,
  upcomingEvents,
} from "./homeDemo";

export function HomeRightRail() {
  return (
    <div className="flex w-full flex-col gap-4 lg:max-w-[320px]">
      <section
        className={cn(
          "rounded-card border border-mixr-border bg-mixr-surface p-4",
          widgetHoverMotion
        )}
        aria-labelledby="home-pymk-heading"
      >
        <h2
          id="home-pymk-heading"
          className="text-[15px] font-semibold tracking-tight text-white"
        >
          People you may know
        </h2>
        <ul className="mt-4 flex flex-col gap-4">
          {peopleYouMayKnow.map((p) => (
            <li key={p.id} className="flex gap-3">
              <img
                src={p.avatarSrc}
                alt=""
                className="h-11 w-11 shrink-0 rounded-full object-cover"
                width={44}
                height={44}
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-semibold text-white">{p.name}</p>
                <p className="truncate text-[11px] text-mixr-muted">{p.role}</p>
                <p className="mt-0.5 text-[11px] text-mixr-accent">{p.mutual}</p>
              </div>
              <button
                type="button"
                className="shrink-0 self-center rounded-lg border border-mixr-accent/50 px-2.5 py-1.5 text-[11px] font-semibold text-mixr-accent transition hover:bg-mixr-accent/10"
              >
                Connect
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
        aria-labelledby="home-industry-heading"
      >
        <h2
          id="home-industry-heading"
          className="text-[15px] font-semibold tracking-tight text-white"
        >
          Industry highlights
        </h2>
        <ul className="mt-4 flex flex-col gap-3.5">
          {industryHighlights.map((item) => (
            <li key={item.title} className="flex gap-3">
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
                <p className="mt-1 text-[11px] font-semibold text-mixr-accent">{item.source}</p>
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
        aria-labelledby="home-events-heading"
      >
        <h2
          id="home-events-heading"
          className="text-[15px] font-semibold tracking-tight text-white"
        >
          Upcoming events
        </h2>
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
    </div>
  );
}
