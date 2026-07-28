import { useEffect, useState } from "react";
import { BadgeCheck, Music, Newspaper, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { cn, widgetHoverMotion } from "@/lib/cn";
import { TrackPlayButton } from "@/components/profile/TrackPlayback";
import { trendingAudio, trendingNews, trendingPeople } from "./discoverDemo";
import { DiscoverHorizontalRow } from "./DiscoverHorizontalRow";

const ROTATE_MS = 9000;

const categories = [
  { id: "audio", label: "Audio", Icon: Music },
  { id: "news", label: "News", Icon: Newspaper },
  { id: "people", label: "People", Icon: Users },
] as const;

const desktopCard = cn(
  "flex w-full items-center gap-3 rounded-card border border-mixr-border bg-mixr-surface px-3 py-2.5 text-left transition",
  widgetHoverMotion
);

function TrendingAudioPanel({ mobile }: { mobile?: boolean }) {
  if (mobile) {
    return (
      <DiscoverHorizontalRow>
        <ul className="flex gap-2.5">
          {trendingAudio.map((item) => (
            <li key={item.id} className="w-[8.5rem] shrink-0">
              <div className="w-full text-left">
                <div className="relative">
                  <img
                    src={item.coverSrc}
                    alt=""
                    className="aspect-square w-full rounded-xl object-cover ring-1 ring-inset ring-white/10"
                    loading="lazy"
                    decoding="async"
                  />
                  <TrackPlayButton
                    title={item.title}
                    spotifyUri={item.spotifyUri}
                    variant="overlay"
                    className="absolute bottom-2 right-2"
                  />
                </div>
                <p className="mt-1.5 truncate text-[12px] font-semibold text-white">{item.title}</p>
                <p className="truncate text-[10px] text-mixr-muted">{item.artist}</p>
              </div>
            </li>
          ))}
        </ul>
      </DiscoverHorizontalRow>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {trendingAudio.map((item) => (
        <li key={item.id} className="min-w-0">
          <div className={desktopCard}>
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
                <span className="shrink-0 text-[10px] tabular-nums text-mixr-muted">{item.ago}</span>
              </div>
              <div className="mt-2 flex items-center gap-2">
                <TrackPlayButton
                  title={item.title}
                  spotifyUri={item.spotifyUri}
                  variant="outline"
                  className="!h-7 !w-7"
                />
                <span className="text-[11px] tabular-nums text-mixr-muted">{item.duration}</span>
              </div>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

function TrendingNewsPanel({ mobile }: { mobile?: boolean }) {
  if (mobile) {
    return (
      <DiscoverHorizontalRow>
        <ul className="flex gap-2.5">
          {trendingNews.map((item) => (
            <li key={item.id} className="w-[11rem] shrink-0">
              <a
                href={item.href}
                className="flex h-full flex-col rounded-xl border border-mixr-border bg-mixr-surface p-3"
              >
                <img
                  src={item.iconSrc}
                  alt=""
                  className="h-9 w-9 rounded-md object-cover ring-1 ring-inset ring-white/10"
                  loading="lazy"
                  decoding="async"
                />
                <p className="mt-2 line-clamp-3 flex-1 text-[12px] font-semibold leading-snug text-white">
                  {item.title}
                </p>
                <p className="mt-1.5 text-[10px] font-semibold text-mixr-accent">{item.source}</p>
              </a>
            </li>
          ))}
        </ul>
      </DiscoverHorizontalRow>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:items-stretch">
      {trendingNews.map((item) => (
        <li key={item.id} className="flex min-w-0">
          <a href={item.href} className={cn(desktopCard, "h-full min-h-[5.5rem]")}>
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

function TrendingPeoplePanel({ mobile }: { mobile?: boolean }) {
  if (mobile) {
    return (
      <DiscoverHorizontalRow>
        <ul className="flex gap-2.5">
          {trendingPeople.map((person) => {
            const card = (
              <div className="flex w-[7.25rem] shrink-0 flex-col items-center rounded-xl border border-mixr-border bg-mixr-surface px-2 py-3 text-center">
                <img
                  src={person.avatarSrc}
                  alt=""
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-white/10"
                  width={48}
                  height={48}
                />
                <div className="mt-2 flex min-w-0 items-center gap-0.5">
                  <p className="truncate text-[12px] font-semibold text-white">{person.name}</p>
                  <BadgeCheck className="h-3 w-3 shrink-0 text-mixr-accent" aria-hidden />
                </div>
                <p className="mt-0.5 truncate text-[10px] text-mixr-muted">{person.role}</p>
              </div>
            );

            return (
              <li key={person.id}>
                <Link to={person.profileHref}>{card}</Link>
              </li>
            );
          })}
        </ul>
      </DiscoverHorizontalRow>
    );
  }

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

        return (
          <li key={person.id} className="min-w-0">
            <Link to={person.profileHref} className={desktopCard}>
              {inner}
            </Link>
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
  const ActivePanel = panels[activeIndex];

  useEffect(() => {
    if (paused) return;
    const mq = window.matchMedia("(min-width: 1024px)");
    if (!mq.matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((i) => (i + 1) % categories.length);
    }, ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <>
      {/* Mobile: manual category tabs + horizontal rows */}
      <div className="lg:hidden">
        <div
          className="mb-3 flex gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-label="Trending categories"
        >
          {categories.map((cat, index) => {
            const isActive = activeIndex === index;
            const Icon = cat.Icon;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-medium transition",
                  isActive
                    ? "border-mixr-accent/60 bg-mixr-accent/10 text-white"
                    : "border-mixr-border bg-mixr-surface text-mixr-muted"
                )}
              >
                <Icon className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
                {cat.label}
              </button>
            );
          })}
        </div>
        <ActivePanel mobile />
      </div>

      {/* Desktop: auto-rotating carousel */}
      <div
        className="hidden lg:block"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <p
          key={active.id}
          className="mb-3 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-mixr-muted motion-safe:animate-[trending-label-in_0.35s_ease-out]"
          aria-live="polite"
        >
          <active.Icon className="h-3 w-3 text-mixr-accent/50" strokeWidth={1.75} aria-hidden />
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
    </>
  );
}
