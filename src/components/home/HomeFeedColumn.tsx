import type { ReactNode } from "react";
import {
  BadgeCheck,
  Bookmark,
  Calendar,
  FileText,
  Heart,
  Image as ImageIcon,
  MessageCircle,
  MoreHorizontal,
  Music,
  Repeat2,
  SlidersHorizontal,
  Briefcase,
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn, widgetHoverMotion } from "@/lib/cn";
import { TrackPlayButton } from "@/components/profile/TrackPlayback";
import { streamableTracks } from "@/data/streamableTracks";
import kendraProfilePic from "@brand/Kendra Profile Pic.JPG";
import brayAvatar from "@brand/bray2.jpg";
import harleyMediaA from "@brand/Harley Voss (Image 3).png";
import { suggestedForYou } from "./homeDemo";

const composerBtn =
  "group flex min-h-[3.25rem] w-full flex-col items-center justify-center gap-1 rounded-lg px-2 py-2 text-center text-[11px] font-medium leading-tight text-mixr-muted transition hover:bg-white/[0.04] hover:text-neutral-200 sm:min-h-10 sm:flex-row sm:justify-center sm:gap-2 sm:text-[12px]";

const composerIconWrap =
  "flex h-5 w-5 shrink-0 items-center justify-center text-mixr-accent/75 transition-colors group-hover:text-mixr-accent";

const postArticle = cn(
  "border-b border-mixr-border py-2.5 last:border-b-0 lg:mb-0 lg:rounded-card lg:border lg:bg-mixr-surface lg:p-5 lg:py-5 lg:last:border-b",
  widgetHoverMotion
);

const postBody =
  "mt-0.5 text-[14px] leading-snug text-neutral-200 lg:mt-3 lg:text-[13px] lg:leading-relaxed";

const mobileBadge = cn(
  "inline-flex max-w-full items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] py-1 pl-1 pr-2.5",
  "text-left transition active:bg-white/[0.08]"
);

function MobileAttachments({ children }: { children: ReactNode }) {
  return <div className="mt-2 flex flex-wrap gap-1.5 lg:hidden">{children}</div>;
}

function PostActions() {
  const mobileActions = [
    { Icon: MessageCircle, label: "Reply" },
    { Icon: Repeat2, label: "Repost" },
    { Icon: Heart, label: "Like" },
  ] as const;

  const desktopActions = [...mobileActions, { Icon: Bookmark, label: "Save" }] as const;

  return (
    <>
      <div className="mt-2 flex max-w-[9.5rem] items-center justify-between text-mixr-muted lg:hidden">
        {mobileActions.map(({ Icon, label }) => (
          <button
            key={label}
            type="button"
            className="-m-1 rounded-full p-1.5 transition hover:bg-white/[0.06] hover:text-mixr-accent"
            aria-label={label}
          >
            <Icon className="h-[17px] w-[17px]" strokeWidth={1.75} aria-hidden />
          </button>
        ))}
      </div>
      <div className="mt-3 hidden items-center gap-1 border-t border-white/[0.06] pt-3 text-mixr-muted lg:flex">
        {desktopActions.map(({ Icon, label }) => (
          <button
            key={label}
            type="button"
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-[12px] font-medium transition hover:bg-white/[0.04] hover:text-white"
            aria-label={label}
          >
            <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden />
            <span className="hidden sm:inline">{label}</span>
          </button>
        ))}
      </div>
    </>
  );
}

function PostAvatar({
  src,
  initials,
  accent,
  alt = "",
}: {
  src?: string;
  initials?: string;
  accent?: string;
  alt?: string;
}) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className="h-9 w-9 shrink-0 rounded-full object-cover lg:h-11 lg:w-11"
        width={36}
        height={36}
      />
    );
  }

  return (
    <div
      className={cn(
        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-[10px] font-bold text-white lg:h-11 lg:w-11 lg:text-xs",
        accent
      )}
      aria-hidden
    >
      {initials}
    </div>
  );
}

function PostMeta({
  id,
  name,
  verified,
  meta,
  time,
}: {
  id: string;
  name: string;
  verified?: boolean;
  meta?: string;
  time: string;
}) {
  return (
    <header className="flex items-start justify-between gap-1.5">
      <div className="min-w-0 flex-1">
        <div className="flex min-w-0 items-center gap-0.5">
          <h2 id={id} className="truncate text-[14px] font-bold leading-tight text-white lg:text-[15px]">
            {name}
          </h2>
          {verified ? (
            <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-mixr-accent lg:h-4 lg:w-4" aria-label="Verified" />
          ) : null}
          <span className="shrink-0 text-[13px] text-mixr-muted lg:text-[15px]">·</span>
          <span className="shrink-0 text-[13px] text-mixr-muted">{time}</span>
        </div>
        {meta ? (
          <p className="mt-0.5 hidden text-[12px] text-mixr-muted lg:block">{meta}</p>
        ) : null}
      </div>
      <button
        type="button"
        className="-mr-0.5 shrink-0 rounded-full p-1 text-mixr-muted/80 transition hover:bg-white/[0.06] hover:text-white"
        aria-label="Post options"
      >
        <MoreHorizontal className="h-4 w-4" aria-hidden />
      </button>
    </header>
  );
}

function MetaBadge({
  icon: Icon,
  label,
}: {
  icon: typeof Calendar;
  label: string;
}) {
  return (
    <span className={cn(mobileBadge, "pr-3")}>
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-mixr-accent/15 text-mixr-accent">
        <Icon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
      </span>
      <span className="truncate text-[12px] font-medium text-white">{label}</span>
    </span>
  );
}

function MusicCard({
  title,
  duration,
  artwork,
  spotifyUri,
}: {
  title: string;
  duration: string;
  artwork: string;
  spotifyUri: string;
}) {
  return (
    <>
      <MobileAttachments>
        <div className={cn(mobileBadge, "max-w-[13rem]")}>
          <img
            src={artwork}
            alt=""
            className="h-7 w-7 shrink-0 rounded-full object-cover"
            loading="lazy"
            decoding="async"
          />
          <span className="min-w-0 flex-1 truncate text-[12px] font-medium text-white">{title}</span>
          <TrackPlayButton
            title={title}
            spotifyUri={spotifyUri}
            variant="overlay"
            className="!relative !bottom-auto !right-auto !h-6 !w-6 !shadow-none"
            iconClassName="!h-2.5 !w-2.5"
          />
        </div>
      </MobileAttachments>
      <div className="mt-3 hidden items-center gap-3 rounded-lg border border-mixr-border bg-black/25 px-2.5 py-2 lg:flex">
        <img
          src={artwork}
          alt=""
          className="h-11 w-11 shrink-0 rounded-md object-cover"
          loading="lazy"
          decoding="async"
        />
        <TrackPlayButton title={title} spotifyUri={spotifyUri} variant="outline" className="!h-8 !w-8" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-semibold text-white">{title}</p>
          <p className="text-[11px] tabular-nums text-mixr-muted">{duration}</p>
        </div>
      </div>
    </>
  );
}

function FeedPost({
  id,
  avatar,
  name,
  verified,
  meta,
  time,
  children,
}: {
  id: string;
  avatar: { src?: string; initials?: string; accent?: string; alt?: string };
  name: string;
  verified?: boolean;
  meta?: string;
  time: string;
  children: ReactNode;
}) {
  return (
    <article className={postArticle} aria-labelledby={id}>
      <div className="flex gap-2 lg:gap-3">
        <PostAvatar {...avatar} alt={name} />
        <div className="min-w-0 flex-1">
          <PostMeta id={id} name={name} verified={verified} meta={meta} time={time} />
          {children}
        </div>
      </div>
    </article>
  );
}

export function HomeFeedColumn() {
  return (
    <div className="min-w-0 flex-1">
      <div className="mb-3 hidden flex-wrap items-start justify-between gap-3 lg:mb-6 lg:flex">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-white lg:text-3xl">Home</h1>
          <p className="mt-1 hidden max-w-xl text-[14px] leading-relaxed text-mixr-muted lg:block">
            Your feed from the people, brands, and companies you follow.
          </p>
        </div>
        <button
          type="button"
          className="hidden rounded-lg border border-mixr-border bg-mixr-surface p-2 text-mixr-muted transition hover:border-white/15 hover:text-white lg:block"
          aria-label="Feed preferences"
        >
          <SlidersHorizontal className="h-5 w-5" strokeWidth={1.75} aria-hidden />
        </button>
      </div>

      <section
        className={cn(
          "mb-5 hidden rounded-card border border-mixr-border bg-mixr-surface p-4 lg:block",
          widgetHoverMotion
        )}
        aria-label="Create a post"
      >
        <div className="flex items-center gap-3">
          <img
            src={kendraProfilePic}
            alt=""
            className="h-10 w-10 shrink-0 rounded-full object-cover"
            width={40}
            height={40}
          />
          <div className="min-w-0 flex-1">
            <label htmlFor="home-composer" className="sr-only">
              What&apos;s on your mind?
            </label>
            <textarea
              id="home-composer"
              rows={2}
              placeholder="What's on your mind?"
              className={cn(
                "min-h-[3rem] w-full resize-none rounded-lg border border-mixr-border bg-black/25 px-3 py-2.5 text-[13px] text-white",
                "placeholder:text-mixr-muted outline-none ring-mixr-accent/30 focus:border-mixr-accent/40 focus:ring-2"
              )}
            />
          </div>
        </div>
        <div className="mt-3 grid w-full min-w-0 grid-cols-2 gap-1 border-t border-white/[0.06] pt-3 sm:grid-cols-5 sm:gap-1">
          <button type="button" className={composerBtn}>
            <span className={composerIconWrap} aria-hidden>
              <ImageIcon className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <span className="max-w-[6.5rem] text-center sm:max-w-none">Media</span>
          </button>
          <button type="button" className={composerBtn}>
            <span className={composerIconWrap} aria-hidden>
              <Music className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <span>Music</span>
          </button>
          <button type="button" className={composerBtn}>
            <span className={composerIconWrap} aria-hidden>
              <Calendar className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <span>Event</span>
          </button>
          <button type="button" className={composerBtn}>
            <span className={composerIconWrap} aria-hidden>
              <FileText className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <span>Article</span>
          </button>
          <button
            type="button"
            className={cn(composerBtn, "max-sm:col-span-2 max-sm:flex-row")}
          >
            <span className={composerIconWrap} aria-hidden>
              <Briefcase className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <span>Opportunity</span>
          </button>
        </div>
      </section>

      <div className="flex flex-col lg:gap-4">
        <FeedPost
          id="post-bray-heading"
          avatar={{ src: brayAvatar }}
          name="Bray Knapp"
          verified
          meta="Singer · producer · engineer"
          time="2h"
        >
          <p className={postBody}>
            New music week — reset is out everywhere. Who wants first listen on the next drop?
          </p>
          <MusicCard
            title={streamableTracks.hateMe.title}
            duration={streamableTracks.hateMe.duration}
            artwork={streamableTracks.hateMe.cover}
            spotifyUri={streamableTracks.hateMe.spotifyUri}
          />
          <PostActions />
        </FeedPost>

        <FeedPost
          id="post-island-heading"
          avatar={{ initials: "IR", accent: "from-emerald-500 to-teal-700" }}
          name="Island Records"
          verified
          meta="Record label"
          time="5h"
        >
          <p className={postBody}>
            New energy on the roster — meet{" "}
            <Link to="/u/harley-voss" className="text-mixr-accent hover:underline">
              @harleyvoss
            </Link>
            .
          </p>
          <div className="mt-2 overflow-hidden rounded-xl lg:mt-4 lg:rounded-lg lg:border lg:border-mixr-border">
            <img
              src={harleyMediaA}
              alt=""
              className="aspect-[16/9] w-full object-cover object-center lg:aspect-[16/10]"
              loading="lazy"
              decoding="async"
            />
          </div>
          <PostActions />
        </FeedPost>

        <FeedPost
          id="post-event-heading"
          avatar={{ src: kendraProfilePic }}
          name="Kendra Checketts"
          verified
          meta="Event post"
          time="4h"
        >
          <p className={postBody}>
            Booking alert: rooftop set in San Diego this Friday — looking for one acoustic opener.
          </p>
          <MobileAttachments>
            <MetaBadge icon={Calendar} label="Sunset Sessions · Jun 21" />
          </MobileAttachments>
          <div className="mt-4 hidden rounded-lg border border-mixr-border bg-black/20 p-3 lg:block">
            <p className="text-[13px] font-semibold text-white">Sunset Sessions · Rooftop Edition</p>
            <p className="mt-0.5 text-[11px] text-mixr-muted">Fri, Jun 21 · San Diego, CA</p>
          </div>
          <PostActions />
        </FeedPost>

        <FeedPost
          id="post-article-heading"
          avatar={{ src: harleyMediaA }}
          name="Harley Voss"
          meta="Article"
          time="6h"
        >
          <p className={postBody}>
            <span className="lg:hidden">New read: </span>
            Building a live set that lands sync opportunities
            <span className="hidden lg:inline"> — notes on arrangement and your three-song opener.</span>
          </p>
          <MobileAttachments>
            <MetaBadge icon={FileText} label="Article" />
          </MobileAttachments>
          <div className="mt-4 hidden rounded-lg border border-mixr-border bg-black/20 p-3 lg:block">
            <p className="text-[13px] font-semibold text-white">
              Building a live set that lands sync opportunities
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-mixr-muted">
              Notes from recent sessions on arrangement, transitions, and tightening your three-song
              opener.
            </p>
          </div>
          <PostActions />
        </FeedPost>

        <FeedPost
          id="post-opportunity-heading"
          avatar={{ src: brayAvatar }}
          name="Bray Knapp"
          meta="Opportunity"
          time="9h"
        >
          <p className={postBody}>
            Looking for a female topliner + guitarist for an alt-pop session.{" "}
            <button type="button" className="font-semibold text-mixr-accent lg:hidden">
              Apply
            </button>
          </p>
          <MobileAttachments>
            <MetaBadge icon={Briefcase} label="Opportunity" />
          </MobileAttachments>
          <div className="mt-4 hidden rounded-lg border border-mixr-border bg-black/20 p-3 lg:block">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold text-white">
                  Looking for: female topliner + guitarist
                </p>
                <p className="mt-0.5 text-[11px] text-mixr-muted">Paid session · alt-pop · remote</p>
              </div>
              <button
                type="button"
                className="shrink-0 rounded-lg border border-mixr-accent/50 px-2.5 py-1.5 text-[11px] font-semibold text-mixr-accent transition hover:bg-mixr-accent/10"
              >
                Apply
              </button>
            </div>
          </div>
          <PostActions />
        </FeedPost>
      </div>

      <section className="mt-6 hidden lg:mt-8 lg:block" aria-labelledby="home-suggested-heading">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 id="home-suggested-heading" className="text-[15px] font-semibold text-white">
            Suggested for you
          </h2>
          <button
            type="button"
            className="text-[13px] font-semibold text-mixr-accent hover:underline"
          >
            See all
          </button>
        </div>
        <div className="-mx-1 flex gap-3 overflow-x-auto pb-2 pt-1 [scrollbar-width:thin]">
          {suggestedForYou.map((c) => (
            <div
              key={c.id}
              className={cn(
                "w-[8.5rem] shrink-0 overflow-hidden rounded-card border border-mixr-border bg-mixr-surface",
                widgetHoverMotion
              )}
            >
              <div
                className={cn(
                  "flex aspect-square items-center justify-center bg-gradient-to-br text-lg font-bold text-white",
                  c.accent
                )}
                aria-hidden
              >
                {c.initials}
              </div>
              <div className="p-2.5">
                <p className="truncate text-[13px] font-semibold text-white">{c.name}</p>
                <p className="truncate text-[11px] text-mixr-muted">{c.tag}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
