import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BadgeCheck,
  Bookmark,
  Briefcase,
  Globe,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  MoreHorizontal,
  Music,
  Pencil,
  Tag,
  Youtube,
} from "lucide-react";
import { cn, widgetHoverMotion } from "@/lib/cn";
import harleyHero from "@brand/Harley Voss - Image 2.png";
import harleyAvatar from "@brand/Harley Voss - Image 1.png";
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
        </div>
      ) : null}
    </div>
  );
}

const visitorActionBtn =
  "rounded-lg border border-white/15 bg-black/35 p-2.5 text-neutral-200 backdrop-blur-sm transition hover:border-white/25 hover:bg-black/45 hover:text-white";

export function ProfileHeader({
  isEditView,
  viewer = "owner",
}: {
  isEditView?: boolean;
  /** `visitor` = viewing someone else’s profile (no edit; Message / Bookmark). */
  viewer?: "owner" | "visitor";
}) {
  const edit = Boolean(isEditView);
  const isVisitor = viewer === "visitor";
  const heroImg = isVisitor ? harleyHero : kendraHero;
  const avatarImg = isVisitor ? harleyAvatar : kendraAvatar;
  const displayName = isVisitor ? "Harley Voss" : "Kendra Checketts";
  const handle = isVisitor ? "@harleyvoss" : "@kendrachecketts";
  const tagline = isVisitor
    ? "Singer · Songwriter · Performer"
    : "Singer · Songwriter · Performer";
  const bio = isVisitor
    ? "Raw voice. Real stories. Alternative-pop with a pulse. Blending grunge grit with cinematic melodies."
    : "Singer-songwriter and powerhouse performer known for national TV appearances, blending raw emotion with bold pop-rock energy.";
  const websiteHref = isVisitor ? "https://harleyvoss.com" : "https://www.kendrachecketts.com";
  const websiteLabel = isVisitor ? "harleyvoss.com" : "www.kendrachecketts.com";
  const cityLabel = isVisitor ? "Los Angeles, CA" : "San Diego, CA";

  return (
    <header className="relative pb-3 sm:pb-4">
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
              <button
                type="button"
                className={visitorActionBtn}
                aria-label="Send message"
              >
                <MessageCircle className="h-5 w-5" strokeWidth={1.75} aria-hidden />
              </button>
              <button
                type="button"
                className={visitorActionBtn}
                aria-label="Bookmark profile"
              >
                <Bookmark className="h-5 w-5" strokeWidth={1.75} aria-hidden />
              </button>
            </>
          ) : (
            <ProfileMoreMenu isEditView={edit} />
          )}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-14 z-[2] px-8 sm:top-[5.5rem]">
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
                {bio}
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
                <a
                  href="#"
                  className="-m-1 inline-flex shrink-0 rounded-lg p-1.5 text-mixr-muted hover:bg-white/5 hover:text-white"
                  aria-label="Instagram"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  className="-m-1 inline-flex shrink-0 rounded-lg p-1.5 text-mixr-muted hover:bg-white/5 hover:text-white"
                  aria-label="TikTok"
                >
                  <TikTokIcon className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  className="-m-1 inline-flex shrink-0 rounded-lg p-1.5 text-mixr-muted hover:bg-white/5 hover:text-white"
                  aria-label="YouTube"
                >
                  <Youtube className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  className="-m-1 inline-flex shrink-0 rounded-lg p-1.5 text-mixr-muted hover:bg-white/5 hover:text-white"
                  aria-label="Spotify"
                >
                  <Music className="h-4 w-4" />
                </a>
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
    </header>
  );
}
