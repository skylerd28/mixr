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
  Play,
  Repeat2,
  SlidersHorizontal,
  Briefcase,
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn, widgetHoverMotion } from "@/lib/cn";
import { ReleaseWaveform } from "@/components/profile/ReleaseWaveform";
import kendraProfilePic from "@brand/Kendra Profile Pic.JPG";
import brayImg from "@brand/bray.jpeg";
import hateMeAlbumArt from "@brand/Hate Me Album Art.png";
import harleyMediaA from "@brand/Harley Voss (Image 3).png";
import { suggestedForYou } from "./homeDemo";

const composerBtn =
  "group flex min-h-[3.25rem] w-full flex-col items-center justify-center gap-1 rounded-lg px-2 py-2 text-center text-[11px] font-medium leading-tight text-mixr-muted transition hover:bg-white/[0.04] hover:text-neutral-200 sm:min-h-10 sm:flex-row sm:justify-center sm:gap-2 sm:text-[12px]";

const composerIconWrap =
  "flex h-5 w-5 shrink-0 items-center justify-center text-mixr-accent/75 transition-colors group-hover:text-mixr-accent";

function PostActions() {
  return (
    <div className="mt-3 flex flex-wrap items-center gap-1 border-t border-white/[0.06] pt-3">
      {[
        { Icon: Heart, label: "Like" },
        { Icon: MessageCircle, label: "Comment" },
        { Icon: Repeat2, label: "Repost" },
        { Icon: Bookmark, label: "Save" },
      ].map(({ Icon, label }) => (
        <button
          key={label}
          type="button"
          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-[12px] font-medium text-mixr-muted transition hover:bg-white/[0.04] hover:text-white sm:min-w-[4.5rem] sm:flex-none"
        >
          <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden />
          <span className="hidden sm:inline">{label}</span>
        </button>
      ))}
    </div>
  );
}

export function HomeFeedColumn() {
  return (
    <div className="min-w-0 flex-1">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">Home</h1>
          <p className="mt-1 max-w-xl text-[14px] leading-relaxed text-mixr-muted">
            Your feed from the people, brands, and companies you follow.
          </p>
        </div>
        <button
          type="button"
          className="rounded-lg border border-mixr-border bg-mixr-surface p-2 text-mixr-muted transition hover:border-white/15 hover:text-white"
          aria-label="Feed preferences"
        >
          <SlidersHorizontal className="h-5 w-5" strokeWidth={1.75} aria-hidden />
        </button>
      </div>

      <section
        className={cn(
          "mb-5 rounded-card border border-mixr-border bg-mixr-surface p-4",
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

      <div className="flex flex-col gap-4">
        <article
          className={cn(
            "rounded-card border border-mixr-border bg-mixr-surface p-4 sm:p-5",
            widgetHoverMotion
          )}
          aria-labelledby="post-bray-heading"
        >
          <header className="flex gap-3">
            <img
              src={brayImg}
              alt=""
              className="h-11 w-11 shrink-0 rounded-full object-cover"
              width={44}
              height={44}
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1">
                <h2
                  id="post-bray-heading"
                  className="text-[15px] font-semibold text-white"
                >
                  Bray Knapp
                </h2>
                <BadgeCheck
                  className="h-4 w-4 shrink-0 text-mixr-accent"
                  aria-label="Verified"
                />
              </div>
              <p className="text-[12px] text-mixr-muted">DJ & producer · 2h</p>
            </div>
            <button
              type="button"
              className="shrink-0 rounded-lg p-1.5 text-mixr-muted hover:bg-white/[0.06] hover:text-white"
              aria-label="Post options"
            >
              <MoreHorizontal className="h-5 w-5" aria-hidden />
            </button>
          </header>
          <p className="mt-3 text-[13px] leading-relaxed text-neutral-200">
            Late night in ATL — pulled up a loop that felt like smoke and streetlights. Who wants
            first listen?
          </p>
          <div className="mt-4 overflow-hidden rounded-lg border border-mixr-border bg-black/30 p-3">
            <div className="flex gap-3">
              <img
                src={hateMeAlbumArt}
                alt="Hate Me release artwork"
                className="h-[4.5rem] w-[4.5rem] shrink-0 rounded-lg object-cover shadow-md shadow-black/50 sm:h-[5rem] sm:w-[5rem]"
                width={80}
                height={80}
                loading="lazy"
                decoding="async"
              />
              <div className="flex min-w-0 flex-1 flex-col justify-center gap-2">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-mixr-accent bg-mixr-accent/15 text-white transition hover:bg-mixr-accent/25"
                    aria-label="Play Hate Me"
                  >
                    <Play className="h-4 w-4 translate-x-px fill-white" aria-hidden />
                  </button>
                  <p className="min-w-0 truncate text-[13px] font-semibold text-white">Hate Me</p>
                </div>
                <div className="w-full min-w-0">
                  <ReleaseWaveform seed="Hate Me" />
                </div>
                <p className="text-[11px] tabular-nums text-mixr-muted">0:00 / 1:30</p>
              </div>
            </div>
          </div>
          <PostActions />
        </article>

        <article
          className={cn(
            "rounded-card border border-mixr-border bg-mixr-surface p-4 sm:p-5",
            widgetHoverMotion
          )}
          aria-labelledby="post-island-heading"
        >
          <header className="flex gap-3">
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-700 text-xs font-bold text-white"
              aria-hidden
            >
              IR
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1">
                <h2 id="post-island-heading" className="text-[15px] font-semibold text-white">
                  Island Records
                </h2>
                <BadgeCheck
                  className="h-4 w-4 shrink-0 text-mixr-accent"
                  aria-label="Verified"
                />
              </div>
              <p className="text-[12px] text-mixr-muted">Record label · 5h</p>
            </div>
            <button
              type="button"
              className="shrink-0 rounded-lg p-1.5 text-mixr-muted hover:bg-white/[0.06] hover:text-white"
              aria-label="Post options"
            >
              <MoreHorizontal className="h-5 w-5" aria-hidden />
            </button>
          </header>
          <p className="mt-3 text-[13px] leading-relaxed text-neutral-200">
            New energy on the roster — meet{" "}
            <Link
              to="/u/harley-voss"
              className="font-semibold text-mixr-accent underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mixr-accent focus-visible:ring-offset-2 focus-visible:ring-offset-mixr-surface"
            >
              @harleyvoss
            </Link>
            . Press play on the next chapter.
          </p>
          <div className="mt-4 overflow-hidden rounded-lg border border-mixr-border">
            <img
              src={harleyMediaA}
              alt=""
              className="aspect-[16/10] w-full object-cover object-center"
              loading="lazy"
              decoding="async"
            />
          </div>
          <PostActions />
        </article>

        <article
          className={cn(
            "rounded-card border border-mixr-border bg-mixr-surface p-4 sm:p-5",
            widgetHoverMotion
          )}
          aria-labelledby="post-event-heading"
        >
          <header className="flex gap-3">
            <img
              src={kendraProfilePic}
              alt=""
              className="h-11 w-11 shrink-0 rounded-full object-cover"
              width={44}
              height={44}
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1">
                <h2 id="post-event-heading" className="text-[15px] font-semibold text-white">
                  Kendra Checketts
                </h2>
                <BadgeCheck className="h-4 w-4 shrink-0 text-mixr-accent" aria-label="Verified" />
              </div>
              <p className="text-[12px] text-mixr-muted">Event post · 4h</p>
            </div>
            <button
              type="button"
              className="shrink-0 rounded-lg p-1.5 text-mixr-muted hover:bg-white/[0.06] hover:text-white"
              aria-label="Post options"
            >
              <MoreHorizontal className="h-5 w-5" aria-hidden />
            </button>
          </header>
          <p className="mt-3 text-[13px] leading-relaxed text-neutral-200">
            Booking alert: intimate rooftop set in San Diego this Friday. Looking for one acoustic
            opener.
          </p>
          <div className="mt-4 rounded-lg border border-mixr-border bg-black/20 p-3">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-mixr-accent/15 text-mixr-accent">
                <Calendar className="h-4 w-4" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold text-white">Sunset Sessions · Rooftop Edition</p>
                <p className="mt-0.5 text-[11px] text-mixr-muted">Fri, Jun 21 · San Diego, CA</p>
              </div>
            </div>
          </div>
          <PostActions />
        </article>

        <article
          className={cn(
            "rounded-card border border-mixr-border bg-mixr-surface p-4 sm:p-5",
            widgetHoverMotion
          )}
          aria-labelledby="post-article-heading"
        >
          <header className="flex gap-3">
            <img
              src={harleyMediaA}
              alt=""
              className="h-11 w-11 shrink-0 rounded-full object-cover"
              width={44}
              height={44}
            />
            <div className="min-w-0 flex-1">
              <h2 id="post-article-heading" className="text-[15px] font-semibold text-white">
                Harley Voss
              </h2>
              <p className="text-[12px] text-mixr-muted">Article · 6h</p>
            </div>
            <button
              type="button"
              className="shrink-0 rounded-lg p-1.5 text-mixr-muted hover:bg-white/[0.06] hover:text-white"
              aria-label="Post options"
            >
              <MoreHorizontal className="h-5 w-5" aria-hidden />
            </button>
          </header>
          <div className="mt-4 rounded-lg border border-mixr-border bg-black/20 p-3">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-mixr-accent/15 text-mixr-accent">
                <FileText className="h-4 w-4" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold text-white">
                  Article: Building a live set that lands sync opportunities
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-mixr-muted">
                  Notes from recent sessions on arrangement, transitions, and tightening your
                  three-song opener.
                </p>
              </div>
            </div>
          </div>
          <PostActions />
        </article>

        <article
          className={cn(
            "rounded-card border border-mixr-border bg-mixr-surface p-4 sm:p-5",
            widgetHoverMotion
          )}
          aria-labelledby="post-opportunity-heading"
        >
          <header className="flex gap-3">
            <img
              src={brayImg}
              alt=""
              className="h-11 w-11 shrink-0 rounded-full object-cover"
              width={44}
              height={44}
            />
            <div className="min-w-0 flex-1">
              <h2 id="post-opportunity-heading" className="text-[15px] font-semibold text-white">
                Bray Knapp
              </h2>
              <p className="text-[12px] text-mixr-muted">Opportunity · 9h</p>
            </div>
            <button
              type="button"
              className="shrink-0 rounded-lg p-1.5 text-mixr-muted hover:bg-white/[0.06] hover:text-white"
              aria-label="Post options"
            >
              <MoreHorizontal className="h-5 w-5" aria-hidden />
            </button>
          </header>
          <div className="mt-4 rounded-lg border border-mixr-border bg-black/20 p-3">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-mixr-accent/15 text-mixr-accent">
                <Briefcase className="h-4 w-4" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold text-white">
                  Looking for: female topliner + guitarist
                </p>
                <p className="mt-0.5 text-[11px] text-mixr-muted">
                  Paid session · alt-pop project · remote friendly
                </p>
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
        </article>
      </div>

      <section className="mt-8" aria-labelledby="home-suggested-heading">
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
