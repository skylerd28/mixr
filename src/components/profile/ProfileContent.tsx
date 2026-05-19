import { useState, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn, widgetHoverMotion } from "@/lib/cn";
import {
  Headphones,
  Mic2,
  Pencil,
  Play,
  Radio,
  Tv,
  Users,
} from "lucide-react";
import { DetailsModal } from "@/components/ui/DetailsModal";
import { ReleaseWaveform } from "./ReleaseWaveform";
import harleyMediaA from "@brand/Harley Voss (Image 3).png";
import harleyMediaB from "@brand/Harley Voss - Image 4.png";
import harleyMediaC from "@brand/Harley Voss - Image 5.png";
import kendraMediaPic from "@brand/Kendra Media Pic.JPG";
import kendraMediaPic3 from "@brand/Kendra Media Pic 3.JPG";
import kendraMediaPic5 from "@brand/Kendra Media Pic 5.jpg";
import kendraProfilePic from "@brand/Kendra Profile Pic.JPG";
import netflixLogo from "@brand/brands/netflix.svg";
import rollingStoneLogo from "@brand/brands/rolling-stone.svg";

const tracksHarley = [
  { title: "Run In", duration: "2:58", cover: harleyMediaB },
  { title: "Don't Take Me Down", duration: "3:24", cover: harleyMediaC },
];

const tracksOwner = [
  { title: "Enough About Me", duration: "3:22", cover: kendraMediaPic3 },
  { title: "Higher", duration: "3:09", cover: kendraMediaPic5 },
];

const mediaHarley = [harleyMediaA, harleyMediaB, harleyMediaC];
const mediaOwner = [kendraMediaPic, kendraProfilePic, kendraMediaPic3];

const highlightsHarley: {
  label: string;
  sub: string;
  Icon: LucideIcon;
}[] = [
  { label: "2.4M Streams", sub: "Across platforms", Icon: Radio },
  { label: "120K+ Monthly listeners", sub: "Spotify", Icon: Headphones },
  { label: "50K Followers", sub: "Across socials", Icon: Users },
  { label: "25+ Live shows", sub: "This year", Icon: Mic2 },
  { label: "10+ Sync placements", sub: "Film & TV", Icon: Tv },
];

const highlightsOwner: {
  label: string;
  sub: string;
  Icon: LucideIcon;
}[] = [
  { label: "6M streams", sub: "All Platforms", Icon: Radio },
  { label: "2K Listeners", sub: "Monthly", Icon: Headphones },
  { label: "30K followers", sub: "Across platforms", Icon: Users },
  { label: "7 Placements", sub: "Film & TV", Icon: Tv },
  { label: "16 Gigs", sub: "This year", Icon: Mic2 },
];

const pressHarley = [
  {
    quote:
      "A voice that cuts through the noise—Harley Voss is the real deal for late-night drives.",
    source: "Atwood Magazine",
  },
  {
    quote:
      "Grunge heart, pop polish; an artist to watch as festival season heats up.",
    source: "EARMILK",
  },
  {
    quote: "Cinematic melodies with teeth. We will be spinning this all summer.",
    source: "Wonderland",
  },
];

const pressOwnerLinks = [
  {
    title: "Rising Stars: Meet Kendra Checketts of San Diego, CA",
    outlet: "Voyage LA",
    href: "https://voyagela.com/interview/rising-stars-meet-kendra-checketts-of-san-diego-ca/",
  },
  {
    title: "San Diego singer has roller-coaster ride on The Voice",
    outlet: "The San Diego Union-Tribune",
    href: "https://www.sandiegouniontribune.com/2019/04/29/san-diego-singer-has-roller-coaster-ride-on-the-voice-2/",
  },
  {
    title:
      "The Voice: Kendra Checketts, Jacob Maxwell fight tears after reprieves",
    outlet: "Daily Mail",
    href: "https://www.dailymail.com/tvshowbiz/article-6952949/The-Voice-Kendra-Checketts-Jacob-Maxwell-fight-tears-reprieves-24.html",
  },
] as const;

type SyncOwnerRow = {
  title: string;
  network: string;
  /** Short season note — only where it fits the compact widget. */
  detail?: string;
  /** Highlight show title in accent (spotlight syncs). */
  accentTitle?: boolean;
};

const syncOwnerRows: SyncOwnerRow[] = [
  {
    title: "Law & Order",
    network: "NBC",
    detail: "Season 24 · SVU recurring placements",
    accentTitle: true,
  },
  {
    title: "Teen Mom",
    network: "MTV",
    detail: "Season 9 · OG / Family Reunion",
    accentTitle: true,
  },
  {
    title: "The Voice",
    network: "NBC",
    detail: "Season 16 · Blinds through live finales",
    accentTitle: false,
  },
  {
    title: "American Idol",
    network: "ABC",
    detail: "Season 20 · Hollywood Week to finale night",
    accentTitle: false,
  },
  { title: "Station 19", network: "ABC" },
  { title: "Incoming", network: "Netflix" },
  { title: "Love Island", network: "Peacock" },
];

const aboutHarley =
  "Los Angeles–based alternative-pop with grunge roots and sync-ready ambition. Session-honed, stage-tested, and building the next chapter in headline rooms up and down the West Coast.";

const aboutOwnerParagraphs = [
  "Powerhouse vocalist and songwriter blending raw emotion, cinematic storytelling, and bold pop-rock energy. Known for her standout appearances on The Voice and American Idol, she has built a reputation for commanding performances and an unmistakable voice that balances grit, vulnerability, and edge.",
  "Beyond television, Kendra has performed for massive live audiences at venues including Petco Park and Snapdragon Stadium, while also earning multiple sync placements across film and television, with music featured on Netflix, Law & Order, and Station 19. As an artist, Kendra channels heartbreak, rebellion, resilience, and unapologetic confidence into songs that feel both personal and larger than life. With a growing fanbase and millions of streams, she continues carving her own lane as an artist who is equally at home on a festival stage, in a writer’s room, or turning life’s chaos into an anthem.",
];

type ShowRow = {
  month: string;
  day: string;
  venue: string;
  city: string;
  thumb?: string;
};

const showsHarley: ShowRow[] = [
  { month: "JUN", day: "14", venue: "The Echo", city: "Los Angeles, CA" },
  { month: "JUN", day: "28", venue: "Baby's All Right", city: "Brooklyn, NY" },
  { month: "JUL", day: "12", venue: "The Basement East", city: "Nashville, TN" },
];

/** Demo live dates — not TV syncs (those live under Sync placements). */
const showsOwner: ShowRow[] = [
  { month: "JAN", day: "30", venue: "Abbey Road Rooftops", city: "London, England" },
  { month: "JUL", day: "13", venue: "Wembley Stadium", city: "London, England" },
  { month: "SEP", day: "06", venue: "The Rady Shell at Jacobs Park", city: "San Diego, CA" },
];

const showsOwnerModal: ShowRow[] = [
  ...showsOwner,
  { month: "SEP", day: "19", venue: "The Observatory North Park", city: "San Diego, CA" },
  { month: "OCT", day: "03", venue: "The Troubadour", city: "West Hollywood, CA" },
];

function SeeAll({ onClick }: { onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick ?? (() => {})}
      className="text-sm font-semibold text-mixr-accent hover:underline"
    >
      See all &gt;
    </button>
  );
}

function EditWidgetAction({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="rounded-lg p-1.5 text-mixr-accent transition hover:bg-white/[0.06]"
      aria-label={`Edit ${label}`}
    >
      <Pencil className="h-4 w-4" aria-hidden />
    </button>
  );
}

function Card({
  title,
  titleClassName,
  action,
  children,
  compact,
  isEditView,
}: {
  title: string;
  titleClassName?: string;
  action?: ReactNode;
  children: ReactNode;
  /** Tighter padding / type — used on row 1 so cards share a shorter height */
  compact?: boolean;
  isEditView?: boolean;
}) {
  const edit = Boolean(isEditView);
  return (
    <section
      className={cn(
        "flex h-full min-h-0 flex-col rounded-card border border-mixr-border bg-mixr-surface",
        widgetHoverMotion,
        compact ? "p-4" : "p-5"
      )}
    >
      <div
        className={cn(
          "flex shrink-0 items-center justify-between gap-2",
          compact ? "mb-2.5" : "mb-4"
        )}
      >
        <h2
          className={cn(
            "font-semibold text-white",
            compact ? "text-[15px]" : "text-base",
            titleClassName
          )}
        >
          {title}
        </h2>
        {edit && action ? <EditWidgetAction label={title} /> : action}
      </div>
      <div className="min-h-0 flex-1">{children}</div>
    </section>
  );
}

type DetailsModalKey = "sync" | "about" | "press" | "shows";

export function ProfileContent({
  isEditView,
  viewer = "owner",
}: {
  isEditView?: boolean;
  /** `visitor` = another member’s public profile (demo: Harley). */
  viewer?: "owner" | "visitor";
}) {
  const edit = Boolean(isEditView);
  const isVisitor = viewer === "visitor";
  const [modal, setModal] = useState<DetailsModalKey | null>(null);
  const closeModal = () => setModal(null);

  const tracks = isVisitor ? tracksHarley : tracksOwner;
  const mediaStrip = isVisitor ? mediaHarley : mediaOwner;
  const highlights = isVisitor ? highlightsHarley : highlightsOwner;
  const showsCard = isVisitor ? showsHarley : showsOwner;

  const openSeeAll = (key: DetailsModalKey) =>
    isVisitor ? undefined : () => setModal(key);

  return (
    <>
    <div className="px-8 pb-10 pt-0 sm:-mt-2">
      <div className="grid gap-4 lg:grid-cols-12 lg:items-stretch">
        <div className="min-h-0 lg:col-span-4">
          <Card
            title="Latest releases"
            titleClassName="!text-xs !font-bold uppercase tracking-[0.16em] !text-white"
            action={<SeeAll />}
            compact
            isEditView={edit}
          >
            <ul className="divide-y divide-white/[0.07]">
              {tracks.map((t) => (
                <li
                  key={t.title}
                  className="flex items-center gap-4 py-3.5 first:pt-0 last:pb-0"
                >
                  <img
                    src={t.cover}
                    alt=""
                    className="h-11 w-11 shrink-0 rounded-md object-cover"
                  />
                  <button
                    type="button"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-mixr-accent bg-transparent text-white transition hover:bg-mixr-accent/15"
                    aria-label={`Play ${t.title}`}
                  >
                    <Play
                      className="h-3 w-3 translate-x-px fill-white text-white"
                      aria-hidden
                    />
                  </button>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="truncate text-[13px] font-medium text-white">
                        {t.title}
                      </p>
                      <span className="shrink-0 tabular-nums text-[12px] text-neutral-500">
                        {t.duration}
                      </span>
                    </div>
                    <div className="mt-2 w-full min-w-0">
                      <ReleaseWaveform seed={t.title} />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="min-h-0 lg:col-span-4">
        <Card
          title="Sync placements"
          action={<SeeAll onClick={openSeeAll("sync")} />}
          compact
          isEditView={edit}
        >
          {isVisitor ? (
            <div className="flex min-h-0 flex-col gap-3">
              <div className="flex h-14 w-full min-w-0 items-center justify-center rounded-lg border border-mixr-border bg-transparent px-4 py-2">
                <img
                  src={rollingStoneLogo}
                  alt="Rolling Stone"
                  className="max-h-10 w-full max-w-[11rem] object-contain object-center"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="flex h-14 w-full min-w-0 items-center justify-center rounded-lg border border-mixr-border bg-transparent px-4 py-2">
                <img
                  src={netflixLogo}
                  alt="Netflix"
                  className="max-h-9 w-full max-w-[6.5rem] object-contain object-center"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          ) : (
            <div className="flex min-h-0 flex-col gap-3">
              {syncOwnerRows.slice(0, 2).map((row) => (
                <div
                  key={row.title}
                  className="flex h-14 w-full min-w-0 items-center justify-between gap-2"
                >
                  <div className="min-w-0 flex-1">
                    <p
                      className={cn(
                        "truncate text-[13px] font-medium leading-tight",
                        row.accentTitle ? "text-mixr-accent" : "text-white"
                      )}
                    >
                      {row.title}
                    </p>
                    {row.detail ? (
                      <p className="mt-0.5 truncate text-[10px] font-medium leading-tight tracking-wide text-neutral-500">
                        {row.detail}
                      </p>
                    ) : null}
                  </div>
                  <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wide text-neutral-500">
                    {row.network}
                  </span>
                </div>
              ))}
            </div>
          )}
        </Card>
        </div>

        <div className="min-h-0 lg:col-span-4">
        <Card
          title="About"
          action={<SeeAll onClick={openSeeAll("about")} />}
          compact
          isEditView={edit}
        >
          {isVisitor ? (
            <p className="text-[13px] leading-snug text-neutral-400">{aboutHarley}</p>
          ) : (
            <p className="line-clamp-5 text-[13px] leading-snug text-neutral-400">
              {aboutOwnerParagraphs.join(" ")}
            </p>
          )}
        </Card>
        </div>
      </div>

      <section
        className={cn(
          "relative mt-5 rounded-card border border-mixr-border bg-mixr-surface px-5 py-4",
          widgetHoverMotion
        )}
        aria-label="Highlights"
      >
        {edit ? (
          <button
            type="button"
            className="absolute right-3 top-3 rounded-lg p-1.5 text-mixr-accent transition hover:bg-white/[0.06] sm:right-4 sm:top-4"
            aria-label="Edit highlights"
          >
            <Pencil className="h-4 w-4" aria-hidden />
          </button>
        ) : null}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {highlights.map((h) => (
            <div key={h.label} className="flex gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-mixr-accent/15 text-mixr-accent">
                <h.Icon className="h-4 w-4" aria-hidden />
              </span>
              <div>
                <p className="text-[13px] font-semibold text-white">{h.label}</p>
                <p className="text-[11px] text-mixr-muted">{h.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-5 grid gap-4 lg:grid-cols-3 lg:items-stretch">
        <Card title="Media" action={<SeeAll />} isEditView={edit}>
          <div className="grid grid-cols-3 gap-2">
            {mediaStrip.map((src, i) => (
              <img
                key={i}
                src={src}
                alt=""
                className="aspect-[3/4] w-full rounded-lg object-cover"
              />
            ))}
          </div>
        </Card>

        <Card
          title="Press"
          action={<SeeAll onClick={openSeeAll("press")} />}
          isEditView={edit}
        >
          {isVisitor ? (
            <ul className="space-y-3">
              {pressHarley.map((p) => (
                <li
                  key={p.source}
                  className="border-l-2 border-mixr-accent/60 pl-3"
                >
                  <p className="text-[13px] italic leading-snug text-neutral-300">
                    &ldquo;{p.quote}&rdquo;
                  </p>
                  <p className="mt-1.5 text-[11px] font-semibold text-mixr-accent">
                    {p.source}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="max-h-[8.5rem] space-y-2 overflow-hidden">
              {pressOwnerLinks.slice(0, 2).map((p) => (
                <li
                  key={p.href}
                  className="border-l-2 border-mixr-accent/60 pl-3"
                >
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="line-clamp-2 text-[13px] font-medium leading-snug text-white underline-offset-2 hover:text-mixr-accent hover:underline"
                  >
                    {p.title}
                  </a>
                  <p className="mt-1.5 text-[11px] font-semibold text-mixr-accent">
                    {p.outlet}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card
          title="Upcoming shows"
          action={<SeeAll onClick={openSeeAll("shows")} />}
          isEditView={edit}
        >
          <ul className="space-y-2">
            {showsCard.slice(0, 2).map((s) => (
              <li
                key={s.month + s.day + s.venue + (s.thumb ?? "")}
                className="flex items-center gap-3 rounded-lg border border-mixr-border/80 p-2.5"
              >
                {s.thumb ? (
                  <img
                    src={s.thumb}
                    alt=""
                    className="h-14 w-14 shrink-0 rounded-lg object-cover"
                  />
                ) : null}
                <span className="flex w-14 shrink-0 flex-col items-center justify-center text-center text-xs font-bold uppercase leading-tight text-mixr-accent">
                  <span>{s.month}</span>
                  <span className="text-sm">{s.day}</span>
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-white">{s.venue}</p>
                  <p className="text-xs text-mixr-muted">{s.city}</p>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>

    <DetailsModal
      title="Sync placements"
      open={modal === "sync"}
      onClose={closeModal}
    >
      <ul className="flex flex-col gap-4">
        {syncOwnerRows.map((row) => (
          <li
            key={row.title}
            className="flex items-start justify-between gap-3"
          >
            <div className="min-w-0 flex-1">
              <p
                className={cn(
                  "text-[13px] font-medium leading-snug",
                  row.accentTitle ? "text-mixr-accent" : "text-white"
                )}
              >
                {row.title}
              </p>
              {row.detail ? (
                <p className="mt-1 text-[11px] leading-snug text-neutral-500">
                  {row.detail}
                </p>
              ) : null}
            </div>
            <span className="shrink-0 pt-0.5 text-[10px] font-semibold uppercase tracking-wide text-neutral-500">
              {row.network}
            </span>
          </li>
        ))}
      </ul>
    </DetailsModal>

    <DetailsModal title="About" open={modal === "about"} onClose={closeModal}>
      <div className="space-y-3 text-[13px] leading-relaxed text-neutral-300">
        {aboutOwnerParagraphs.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
    </DetailsModal>

    <DetailsModal title="Press" open={modal === "press"} onClose={closeModal}>
      <ul className="space-y-4">
        {pressOwnerLinks.map((p) => (
          <li
            key={p.href}
            className="border-l-2 border-mixr-accent/60 pl-3"
          >
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14px] font-medium leading-snug text-white underline-offset-2 hover:text-mixr-accent hover:underline"
            >
              {p.title}
            </a>
            <p className="mt-1.5 text-[12px] font-semibold text-mixr-accent">
              {p.outlet}
            </p>
          </li>
        ))}
      </ul>
    </DetailsModal>

    <DetailsModal
      title="Upcoming shows"
      open={modal === "shows"}
      onClose={closeModal}
    >
      <ul className="space-y-2">
        {showsOwnerModal.map((s) => (
          <li
            key={s.month + s.day + s.venue}
            className="flex gap-3 rounded-lg border border-mixr-border/80 p-2.5"
          >
            <span className="flex w-14 shrink-0 flex-col items-center justify-center text-center text-xs font-bold uppercase leading-tight text-mixr-accent">
              <span>{s.month}</span>
              <span className="text-sm">{s.day}</span>
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-white">{s.venue}</p>
              <p className="text-xs text-mixr-muted">{s.city}</p>
            </div>
          </li>
        ))}
      </ul>
    </DetailsModal>
    </>
  );
}
