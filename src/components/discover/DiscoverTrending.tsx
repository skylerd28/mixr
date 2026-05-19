import { useEffect, useState } from "react";
import { BadgeCheck, Music, Newspaper, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { cn, widgetHoverMotion } from "@/lib/cn";
import { ReleaseWaveform } from "@/components/profile/ReleaseWaveform";
import { trendingAudio, trendingNews, trendingPeople } from "./discoverDemo";

const ROTATE_MS = 9000;

const categories = [
  { id: "audio", label: "Audio", Icon: Music },
  { id: "news", label: "News", Icon: Newspaper },
  { id: "people", label: "People", Icon: Users },
] as const;

const cardClass = cn(
  "flex w-full items-center gap-3 rounded-card border border-mixr-border bg-mixr-surface px-3 py-2.5 text-left transition",
  widgetHoverMotion
);

function TrendingAudioPanel() {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {trendingAudio.map((item) => (
        <li key={item.id} className="min-w-0">
          <button type="button" className={cardClass}>
            <img
              src={item.coverSrc}
              alt=""
              className="h-11 w-11 shrink-0 rounded-md object-cover ring-1 ring-inset ring-white/10"
              width={44}
              height={44}
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-semibold text-white">{item.title}</p>
                  <p className="truncate text-[11px] text-mixr-muted">{item.artist}</p>
                </div>
                <span className="shrink-0 text-[10px] tabular-nums text-mixr-muted">
                  {item.ago}
                </span>
              </div>
              <div className="mt-2 flex items-center gap-2">
                <div className="min-w-0 flex-1">
                  <ReleaseWaveform seed={item.seed} />
                </div>
                <span className="shrink-0 text-[10px] tabular-nums text-mixr-muted">
                  {item.duration}
                </span>
              </div>
            </div>
          </button>
        </li>
      ))}
    </ul>
  );
}

function TrendingNewsPanel() {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:items-stretch">
      {trendingNews.map((item) => (
        <li key={item.id} className="flex min-w-0">
          <a href={item.href} className={cn(cardClass, "h-full min-h-[5.5rem]")}>
            <img
              src={item.iconSrc}
              alt=""
              className="h-11 w-11 shrink-0 rounded-md object-cover ring-1 ring-inset ring-white/10"
              width={44}
              height={44}
            />
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex min-h-[2.75rem] items-start justify-between gap-2">
                <p className="line-clamp-2 flex-1 text-[13px] font-semibold leading-[1.35] text-white">
                  {item.title}
                </p>
                <span className="shrink-0 pt-0.5 text-[10px] tabular-nums text-mixr-muted">
                  {item.ago}
                </span>
              </div>
              <p className="mt-auto pt-1.5 text-[11px] font-semibold text-mixr-accent">
                {item.source}
              </p>
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}

function TrendingPeoplePanel() {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {trendingPeople.map((person) => {
        const inner = (
          <>
            <img
              src={person.avatarSrc}
              alt=""
              className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-white/10"
              width={44}
              height={44}
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex min-w-0 items-center gap-1">
                    <p className="truncate text-[13px] font-semibold text-white">{person.name}</p>
                    <BadgeCheck
                      className="h-3.5 w-3.5 shrink-0 text-mixr-accent"
                      aria-label="Verified"
                    />
                  </div>
                  <p className="truncate text-[11px] text-mixr-muted">{person.role}</p>
                </div>
                <span className="shrink-0 text-[10px] tabular-nums text-mixr-muted">
                  {person.ago}
                </span>
              </div>
              <p className="mt-1.5 text-[11px] font-medium text-mixr-accent">{person.mutual}</p>
            </div>
          </>
        );

        if ("profileHref" in person && person.profileHref) {
          return (
            <li key={person.id} className="min-w-0">
              <Link to={person.profileHref} className={cardClass}>
                {inner}
              </Link>
            </li>
          );
        }

        return (
          <li key={person.id} className="min-w-0">
            <button type="button" className={cardClass}>
              {inner}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

const panels = [TrendingAudioPanel, TrendingNewsPanel, TrendingPeoplePanel];

export function DiscoverTrending() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const active = categories[activeIndex];
  const ActiveIcon = active.Icon;

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((i) => (i + 1) % categories.length);
    }, ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <p
        key={active.id}
        className="mb-3 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-mixr-muted motion-safe:animate-[trending-label-in_0.35s_ease-out]"
        aria-live="polite"
      >
        <ActiveIcon className="h-3 w-3 text-mixr-accent/50" strokeWidth={1.75} aria-hidden />
        {active.label}
      </p>

      <div className="overflow-hidden">
        <div
          className="flex motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {panels.map((Panel, index) => (
            <div
              key={categories[index].id}
              className="w-full shrink-0"
              aria-hidden={activeIndex !== index}
            >
              <Panel />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
