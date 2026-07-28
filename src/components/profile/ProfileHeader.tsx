import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  BadgeCheck,
  Bookmark,
  Briefcase,
  ChevronLeft,
  Globe,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  MoreHorizontal,
  Music,
  Pencil,
  Share2,
  Tag,
  Youtube,
} from "lucide-react";
import { cn, widgetHoverMotion } from "@/lib/cn";
import { ProfileHorizontalRow } from "./ProfileHorizontalRow";
import { ProfileSectionHeader } from "./ProfileSectionHeader";
import { TrackPlayButton } from "./TrackPlayback";
import { getPublicProfile } from "./publicProfiles";
import { tracksOwner } from "./profileDemo";
import kendraHero from "@brand/Kendra Profile Pic.JPG";
import kendraAvatar from "@brand/Kendra Media Pic.JPG";

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden
      fill="currentColor"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

function ProfileMoreMenu({ isEditView }: { isEditView: boolean }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointer = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        className="rounded-lg border border-white/15 bg-black/35 p-2.5 text-neutral-200 backdrop-blur-sm transition hover:border-white/25 hover:bg-black/45 hover:text-white"
        aria-label={open ? "Close menu" : "More actions"}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="relative block h-5 w-5">
          <MoreHorizontal
            className={cn(
              "absolute inset-0 h-5 w-5 transition-all duration-200 ease-out",
              open ? "scale-50 rotate-90 opacity-0" : "scale-100 rotate-0 opacity-100"
            )}
            aria-hidden
          />
          <Menu
            className={cn(
              "absolute inset-0 h-5 w-5 transition-all duration-200 ease-out",
              open ? "scale-100 rotate-0 opacity-100" : "scale-50 -rotate-90 opacity-0"
            )}
            aria-hidden
          />
        </span>
      </button>
      {open ? (
        <div
          role="menu"
          className="absolute right-0 top-[calc(100%+0.5rem)] w-44 origin-top-right overflow-hidden rounded-xl border border-white/10 bg-black/80 py-1 shadow-xl shadow-black/50 backdrop-blur-md"
        >
          <button
            type="button"
            role="menuitem"
            className="flex w-full px-3 py-2.5 text-left text-[13px] font-medium text-white transition hover:bg-white/10"
            onClick={() => setOpen(false)}
          >
            Preview
          </button>
          {isEditView ? (
            <button
              type="button"
              role="menuitem"
              className="flex w-full px-3 py-2.5 text-left text-[13px] font-medium text-white transition hover:bg-white/10"
              onClick={() => {
                setOpen(false);
                navigate("/profile");
              }}
            >
              View profile
            </button>
          ) : (
            <button
              type="button"
              role="menuitem"
              className="flex w-full px-3 py-2.5 text-left text-[13px] font-medium text-white transition hover:bg-white/10"
              onClick={() => {
                setOpen(false);
                navigate("/edit");
              }}
            >
              Edit
            </button>
          )}
          <Link
            to="/settings"
            role="menuitem"
            className="flex w-full px-3 py-2.5 text-left text-[13px] font-medium text-white transition hover:bg-white/10"
            onClick={() => setOpen(false)}
          >
            Settings
          </Link>
        </div>
      ) : null}
    </div>
  );
}

const visitorActionBtn =
  "rounded-lg border border-white/15 bg-black/35 p-2.5 text-neutral-200 backdrop-blur-sm transition hover:border-white/25 hover:bg-black/45 hover:text-white";

const mobilePrimaryBtn =
  "flex flex-1 items-center justify-center gap-2 rounded-full bg-mixr-accent py-2.5 text-[13px] font-semibold text-white transition hover:brightness-110 active:scale-[0.98]";

const mobileSecondaryBtn =
  "flex flex-1 items-center justify-center gap-2 rounded-full border border-mixr-border bg-white/[0.04] py-2.5 text-[13px] font-semibold text-white transition hover:bg-white/[0.07] active:scale-[0.98]";

function SocialLinks({ linksHref }: { linksHref?: string }) {
  return (
    <div className="flex items-center justify-center gap-1 lg:justify-start">
      {linksHref ? (
        <a
          href={linksHref}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full p-2 text-mixr-muted transition hover:bg-white/5 hover:text-white"
          aria-label="All links"
        >
          <Globe className="h-4 w-4" />
        </a>
      ) : null}
      <a
        href="#"
        className="rounded-full p-2 text-mixr-muted transition hover:bg-white/5 hover:text-white"
        aria-label="Instagram"
      >
        <Instagram className="h-4 w-4" />
      </a>
      <a
        href="#"
        className="rounded-full p-2 text-mixr-muted transition hover:bg-white/5 hover:text-white"
        aria-label="TikTok"
      >
        <TikTokIcon className="h-4 w-4" />
      </a>
      <a
        href="#"
        className="rounded-full p-2 text-mixr-muted transition hover:bg-white/5 hover:text-white"
        aria-label="YouTube"
      >
        <Youtube className="h-4 w-4" />
      </a>
      <a
        href="#"
        className="rounded-full p-2 text-mixr-muted transition hover:bg-white/5 hover:text-white"
        aria-label="Spotify"
      >
        <Music className="h-4 w-4" />
      </a>
    </div>
  );
}

function VisitorMoreMenu() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointer = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/35 text-neutral-200 backdrop-blur-sm transition hover:border-white/25 hover:bg-black/45 hover:text-white"
        aria-label={open ? "Close menu" : "More actions"}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((v) => !v)}
      >
        <MoreHorizontal className="h-5 w-5" aria-hidden />
      </button>
      {open ? (
        <div
          role="menu"
          className="absolute right-0 top-[calc(100%+0.5rem)] w-40 origin-top-right overflow-hidden rounded-xl border border-white/10 bg-black/80 py-1 shadow-xl shadow-black/50 backdrop-blur-md"
        >
          <button
            type="button"
            role="menuitem"
            className="flex w-full px-3 py-2.5 text-left text-[13px] font-medium text-white transition hover:bg-white/10"
            onClick={() => setOpen(false)}
          >
            Share profile
          </button>
          <button
            type="button"
            role="menuitem"
            className="flex w-full px-3 py-2.5 text-left text-[13px] font-medium text-white transition hover:bg-white/10"
            onClick={() => setOpen(false)}
          >
            Report
          </button>
        </div>
      ) : null}
    </div>
  );
}

function OpenToChips() {
  return (
    <div className="flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-mixr-border bg-mixr-surface px-3 py-1.5 text-[12px] font-medium text-white">
        <Briefcase className="h-3.5 w-3.5 text-mixr-accent" aria-hidden />
        Gig offers
      </span>
      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-mixr-border bg-mixr-surface px-3 py-1.5 text-[12px] font-medium text-white">
        <Tag className="h-3.5 w-3.5 text-mixr-accent" aria-hidden />
        Brand deals
      </span>
    </div>
  );
}

type ProfileHeaderProps = {
  isEditView?: boolean;
  viewer?: "owner" | "visitor";
  profileSlug?: string;
};

export function ProfileHeader({ isEditView, viewer = "owner", profileSlug }: ProfileHeaderProps) {
  const edit = Boolean(isEditView);
  const isVisitor = viewer === "visitor";
  const navigate = useNavigate();
  const publicProfile = isVisitor && profileSlug ? getPublicProfile(profileSlug) : undefined;

  const heroImg = isVisitor ? publicProfile?.heroImg : kendraHero;
  const avatarImg = isVisitor ? publicProfile?.avatarImg : kendraAvatar;
  const displayName = isVisitor ? publicProfile?.displayName ?? "" : "Kendra Checketts";
  const handle = isVisitor ? publicProfile?.handle ?? "" : "@kendrachecketts";
  const tagline = isVisitor ? publicProfile?.tagline ?? "" : "Singer · Songwriter · Performer";
  const headerBio = isVisitor
    ? publicProfile?.headerBio ?? ""
    : "Singer-songwriter and powerhouse performer known for national TV appearances, blending raw emotion with bold pop-rock energy.";
  const websiteHref = isVisitor ? publicProfile?.websiteHref ?? "#" : "https://www.kendrachecketts.com";
  const websiteLabel = isVisitor ? publicProfile?.websiteLabel ?? "" : "www.kendrachecketts.com";
  const cityLabel = isVisitor ? publicProfile?.cityLabel ?? "" : "San Diego, CA";
  const linksHref = isVisitor ? publicProfile?.linksHref : undefined;
  const tracks = isVisitor ? publicProfile?.tracks ?? [] : tracksOwner;

  return (
    <header className="relative">
      {/* Mobile */}
      <div className="lg:hidden">
        <div className="relative h-[9.5rem] overflow-hidden">
          <img
            src={heroImg}
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-center grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-mixr-bg via-mixr-bg/40 to-black/20" />

          <div className="absolute inset-x-0 top-0 flex items-center justify-between px-3 pt-2">
            {isVisitor ? (
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/35 text-neutral-200 backdrop-blur-sm"
                aria-label="Go back"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={2} aria-hidden />
              </button>
            ) : (
              <span className="h-9 w-9" aria-hidden />
            )}
            {isVisitor ? <VisitorMoreMenu /> : <ProfileMoreMenu isEditView={edit} />}
          </div>
        </div>

        <div className="relative px-5 pb-4">
          <div className="-mt-14 flex flex-col items-center text-center">
            <img
              src={avatarImg}
              alt={displayName}
              className="h-[5.5rem] w-[5.5rem] rounded-2xl border-4 border-mixr-bg object-cover shadow-lg"
            />
            <div className="mt-3 flex items-center gap-1.5">
              <h1 className="text-[22px] font-bold leading-none tracking-tight text-white">
                {displayName}
              </h1>
              <BadgeCheck className="h-5 w-5 shrink-0 text-mixr-accent" aria-label="Verified" />
            </div>
            <p className="mt-1 text-[13px] text-mixr-muted">{handle}</p>
            <p className="mt-0.5 text-[13px] font-medium text-mixr-accent">{tagline}</p>
          </div>

          <div className="mt-4 flex gap-2">
            {isVisitor ? (
              <>
                <Link to="/messages" className={mobilePrimaryBtn}>
                  <MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                  Message
                </Link>
                <button type="button" className={mobileSecondaryBtn}>
                  <Bookmark className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                  Save
                </button>
              </>
            ) : edit ? (
              <button
                type="button"
                className={mobilePrimaryBtn}
                onClick={() => navigate("/profile")}
              >
                View profile
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className={mobilePrimaryBtn}
                  onClick={() => navigate("/edit")}
                >
                  <Pencil className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                  Edit profile
                </button>
                <button type="button" className={mobileSecondaryBtn}>
                  <Share2 className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                  Share
                </button>
              </>
            )}
          </div>

          <div className="mt-2">
            <SocialLinks linksHref={linksHref} />
          </div>

          {tracks.length > 0 ? (
            <div className="mt-4">
              <ProfileSectionHeader
                title="Latest releases"
                titleClassName="!text-xs !font-bold uppercase tracking-[0.16em]"
              />
              <ProfileHorizontalRow>
                <ul className="flex gap-3">
                  {tracks.map((t) => (
                    <li key={t.title} className="w-[9.5rem] shrink-0">
                      <div className="relative">
                        <img
                          src={t.cover}
                          alt=""
                          className="aspect-square w-full rounded-xl object-cover ring-1 ring-inset ring-white/10"
                        />
                        {t.spotifyUri ? (
                          <TrackPlayButton
                            title={t.title}
                            spotifyUri={t.spotifyUri}
                            variant="overlay"
                            className="absolute bottom-2 right-2"
                          />
                        ) : null}
                      </div>
                      <p className="mt-2 truncate text-[13px] font-semibold text-white">{t.title}</p>
                      <p className="text-[11px] tabular-nums text-mixr-muted">{t.duration}</p>
                    </li>
                  ))}
                </ul>
              </ProfileHorizontalRow>
            </div>
          ) : null}

          <div className="mt-4">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-mixr-accent">
              Open to
            </p>
            <OpenToChips />
          </div>
        </div>
      </div>

      {/* Desktop */}
      <div className="relative hidden pb-3 sm:pb-4 lg:block">
        {isVisitor ? (
          <Link
            to="/discover"
            className="absolute left-3 top-3 z-30 flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-black/35 text-neutral-200 backdrop-blur-sm transition hover:border-white/25 hover:bg-black/45 hover:text-white lg:hidden"
            aria-label="Back to Discover"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={2} aria-hidden />
          </Link>
        ) : null}
        <div className="relative z-0 h-[min(252px,33vw)] min-h-[192px] overflow-hidden rounded-b-card">
          <img
            src={heroImg}
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-center grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-mixr-bg via-mixr-bg/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-mixr-bg/75 via-transparent to-transparent" />
        </div>

        <div
          className="pointer-events-none absolute right-3 top-3 z-30 sm:right-6 sm:top-4 md:right-8 md:top-5"
          role="toolbar"
          aria-label="Profile actions"
        >
          <div className="pointer-events-auto flex flex-wrap items-center justify-end gap-2">
            {isVisitor ? (
              <>
                <button type="button" className={visitorActionBtn} aria-label="Send message">
                  <MessageCircle className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                </button>
                <button type="button" className={visitorActionBtn} aria-label="Bookmark profile">
                  <Bookmark className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                </button>
              </>
            ) : (
              <ProfileMoreMenu isEditView={edit} />
            )}
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-12 z-[2] px-4 sm:top-[5.5rem] sm:px-8">
          <div className="pointer-events-auto flex flex-col gap-4 sm:grid sm:min-h-0 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-stretch sm:gap-x-5 sm:gap-y-0 lg:gap-x-7">
            <div className="flex min-h-0 min-w-0 flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
              <div className="flex shrink-0 justify-center sm:justify-start">
                <img
                  src={avatarImg}
                  alt={displayName}
                  className="box-border aspect-square h-[8.5rem] w-[8.5rem] rounded-card border-4 border-mixr-bg object-cover shadow-lg sm:h-40 sm:w-40"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <h1 className="text-2xl font-bold leading-none tracking-tight text-white sm:text-3xl">
                    {displayName}
                  </h1>
                  <BadgeCheck
                    className="h-6 w-6 shrink-0 text-mixr-accent sm:h-7 sm:w-7"
                    aria-label="Verified"
                  />
                </div>
                <p className="mt-1 text-sm leading-tight text-mixr-muted">{handle}</p>
                <p className="mt-1 text-sm leading-tight text-mixr-accent">{tagline}</p>
                <p className="mt-1.5 max-w-2xl text-[13px] leading-snug text-neutral-400">
                  {headerBio}
                </p>
                <div className="mt-2 flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2 text-sm text-mixr-muted sm:flex-nowrap sm:gap-x-4">
                  <span className="inline-flex shrink-0 items-center gap-1.5">
                    <MapPin className="h-4 w-4 shrink-0 text-mixr-accent" aria-hidden />
                    {cityLabel}
                  </span>
                  <a
                    href={websiteHref}
                    className="inline-flex shrink-0 items-center gap-1.5 text-mixr-accent hover:underline"
                  >
                    <Globe className="h-4 w-4 shrink-0" aria-hidden />
                    {websiteLabel}
                  </a>
                  <SocialLinks linksHref={linksHref} />
                </div>
              </div>
            </div>

            <aside
              className={cn(
                "relative flex w-full shrink-0 flex-col gap-2 self-end rounded-card border border-mixr-border bg-mixr-surface p-2.5 sm:mt-0 sm:w-[min(100%,220px)] sm:p-3 lg:w-[240px]",
                widgetHoverMotion
              )}
              aria-label="Open to opportunities"
            >
              {edit ? (
                <button
                  type="button"
                  className="absolute right-1.5 top-1.5 rounded-lg p-1.5 text-mixr-accent transition hover:bg-white/[0.06] sm:right-2 sm:top-2"
                  aria-label="Edit Open to"
                >
                  <Pencil className="h-4 w-4" aria-hidden />
                </button>
              ) : null}
              <div className="flex items-center gap-2 pr-7">
                <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.2em] text-mixr-accent">
                  Open to
                </span>
                <span
                  className="h-px min-w-[1.25rem] flex-1 bg-gradient-to-r from-white/15 to-transparent"
                  aria-hidden
                />
              </div>
              <ul className="flex flex-col gap-1.5 text-[13px] font-medium leading-snug text-neutral-100">
                <li className="flex items-center gap-2.5 rounded-md px-1.5 py-1.5 transition hover:bg-white/[0.04]">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-mixr-accent/15 text-mixr-accent">
                    <Briefcase className="h-3.5 w-3.5" aria-hidden />
                  </span>
                  <span className="min-w-0">Gig offers</span>
                </li>
                {isVisitor ? (
                  <li className="flex items-center gap-2.5 rounded-md px-1.5 py-1.5 transition hover:bg-white/[0.04]">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-mixr-accent/15 text-mixr-accent">
                      <Tag className="h-3.5 w-3.5" aria-hidden />
                    </span>
                    <span className="min-w-0">Brand deals</span>
                  </li>
                ) : null}
              </ul>
            </aside>
          </div>
        </div>
      </div>
    </header>
  );
}
