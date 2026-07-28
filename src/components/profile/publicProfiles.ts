import type { AccentSelection } from "./profileAccents";
import type { LucideIcon } from "lucide-react";
import { Headphones, Mic2, Radio, Tv, Users } from "lucide-react";
import brayHero from "@brand/bray1.jpg";
import brayAvatar from "@brand/bray2.jpg";
import brayLegacy from "@brand/bray.jpeg";
import hateMeAlbumArt from "@brand/Hate Me Album Art.png";
import resetCoverArt from "@brand/bray2.jpg";
import netflixLogo from "@brand/brands/netflix.svg";
import maxLogo from "@brand/brands/max.svg";
import primeVideoLogo from "@brand/brands/primevideo.svg";
import { streamableTracks } from "@/data/streamableTracks";
import harleyHero from "@brand/Harley Voss - Image 2.png";
import harleyAvatar from "@brand/Harley Voss - Image 1.png";
import harleyMediaA from "@brand/Harley Voss (Image 3).png";
import harleyMediaB from "@brand/Harley Voss - Image 4.png";
import harleyMediaC from "@brand/Harley Voss - Image 5.png";

export type PublicProfileShow = {
  month: string;
  day: string;
  venue: string;
  city: string;
  thumb?: string;
};

export type PublicProfilePressQuote = {
  quote: string;
  source: string;
};

export type PublicProfilePressLink = {
  title: string;
  outlet: string;
  href: string;
};

export type PublicProfileSyncRow = {
  title: string;
  network: string;
  detail?: string;
  accentTitle?: boolean;
  /** Network / outlet mark for sync rows (SVG/PNG URL). */
  logoSrc?: string;
};

export type PublicProfileHighlight = {
  label: string;
  sub: string;
  Icon: LucideIcon;
};

export type PublicProfileTrack = {
  title: string;
  duration: string;
  cover: string;
  /** When set, Mixr play buttons stream via Spotify Embed. */
  spotifyUri?: string;
};

export type PublicProfileData = {
  slug: string;
  displayName: string;
  handle: string;
  tagline: string;
  /** Short line under the header (desktop) and for quick scans */
  headerBio: string;
  websiteHref: string;
  websiteLabel: string;
  cityLabel: string;
  heroImg: string;
  avatarImg: string;
  accent: AccentSelection;
  linksHref?: string;
  tracks: readonly PublicProfileTrack[];
  media: readonly string[];
  highlights: PublicProfileHighlight[];
  aboutParagraphs: readonly string[];
  industryCredits: string;
  syncRows: readonly PublicProfileSyncRow[];
  pressLinks: readonly PublicProfilePressLink[];
  /** Legacy quote-style press (Harley demo) */
  pressQuotes?: readonly PublicProfilePressQuote[];
  shows: PublicProfileShow[];
};

export const publicProfiles: Record<string, PublicProfileData> = {
  "harley-voss": {
    slug: "harley-voss",
    displayName: "Harley Voss",
    handle: "@harleyvoss",
    tagline: "Singer · Songwriter · Performer",
    headerBio:
      "Raw voice. Real stories. Alternative-pop with a pulse. Blending grunge grit with cinematic melodies.",
    websiteHref: "https://harleyvoss.com",
    websiteLabel: "harleyvoss.com",
    cityLabel: "Los Angeles, CA",
    heroImg: harleyHero,
    avatarImg: harleyAvatar,
    accent: { kind: "preset", id: "orange" },
    /** Demo artist — no verified Spotify URIs yet; releases stay visual-only. */
    tracks: [],
    media: [harleyMediaA, harleyMediaB, harleyMediaC],
    highlights: [
      { label: "2.4M Streams", sub: "Across platforms", Icon: Radio },
      { label: "120K+ Monthly listeners", sub: "Spotify", Icon: Headphones },
      { label: "50K Followers", sub: "Across socials", Icon: Users },
      { label: "25+ Live shows", sub: "This year", Icon: Mic2 },
      { label: "10+ Sync placements", sub: "Film & TV", Icon: Tv },
    ],
    aboutParagraphs: [
      "Los Angeles–based alternative-pop with grunge roots and sync-ready ambition. Session-honed, stage-tested, and building the next chapter in headline rooms up and down the West Coast.",
    ],
    industryCredits: "",
    syncRows: [],
    pressLinks: [],
    pressQuotes: [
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
    ],
    shows: [
      { month: "JUN", day: "14", venue: "The Echo", city: "Los Angeles, CA" },
      { month: "JUN", day: "28", venue: "Baby's All Right", city: "Brooklyn, NY" },
      { month: "JUL", day: "12", venue: "The Basement East", city: "Nashville, TN" },
    ],
  },
  "bray-knapp": {
    slug: "bray-knapp",
    displayName: "Bray Knapp",
    handle: "@brayofficial",
    tagline: "Singer · Producer · Engineer",
    headerBio:
      "Singer-songwriter and powerhouse performer known for national TV appearances, blending raw emotion with bold pop-rock energy.",
    websiteHref: "https://www.brayofficial.com",
    websiteLabel: "www.brayofficial.com",
    cityLabel: "Salt Lake City, Utah",
    heroImg: brayHero,
    avatarImg: brayAvatar,
    accent: { kind: "preset", id: "blue" },
    linksHref: "https://links.brayofficial.com",
    tracks: [
      {
        title: streamableTracks.hateMe.title,
        duration: streamableTracks.hateMe.duration,
        cover: hateMeAlbumArt,
        spotifyUri: streamableTracks.hateMe.spotifyUri,
      },
      {
        title: streamableTracks.reset.title,
        duration: streamableTracks.reset.duration,
        cover: resetCoverArt,
        spotifyUri: streamableTracks.reset.spotifyUri,
      },
    ],
    media: [brayHero, brayAvatar, hateMeAlbumArt, brayLegacy],
    highlights: [
      { label: "2M streams", sub: "Across streaming platforms", Icon: Radio },
      { label: "1.3K listeners", sub: "Monthly", Icon: Headphones },
      { label: "Followers", sub: "Across platforms", Icon: Users },
      { label: "3 Sync placements", sub: "Film & TV", Icon: Tv },
      { label: "Live sets", sub: "West Coast & beyond", Icon: Mic2 },
    ],
    aboutParagraphs: [
      "Bray Knapp, better known as BRAY, is a genre-blurring artist whose unique blend of pop, hyperpop and R&B has earned him millions of streams and a loyal fanbase worldwide. Hailing from the outskirts of Salt Lake City, Utah, BRAY’s rise to prominence is a testament to his undeniable talent and relentless work ethic.",
      "BRAY exploded onto the music scene with his breakout singles “REDRUM” and “Falling For You”, which amassed over a million streams within months of their release. His ability to craft emotionally charged lyrics, paired with infectious melodies, quickly set him apart as a force to be reckoned with.",
      "A self-made artist in every sense, BRAY produces, writes, and records all his music independently, weaving his personal experiences into tracks that resonate deeply with listeners. His growing discography—including hits like “Butterfly Wings”, “paradise”, and “reset”—showcases a sonic versatility and a knack for storytelling that has cemented his place in the industry.",
      "With new music on the horizon, BRAY’s evolution as an artist promises to push boundaries and redefine expectations. His unrelenting passion for his craft and connection to his audience make him a standout voice in the ever-changing landscape of modern music.",
    ],
    industryCredits:
      "Worked with Preston Harward, Talon Cardon, Kendra Checketts, Part Time, Dean Weaver, Landon Boyce (Building the Band, Netflix), .irg, Cynosure, Alec Benjamin, Christian French, Souly Had, Marc E. Bassy, GOLDN, Miicah, ayokay, Forget Brennan, and more.",
    syncRows: [
      {
        title: "Building the Band",
        network: "Netflix",
        detail: "Featured placement · docu-series",
        accentTitle: true,
        logoSrc: netflixLogo,
      },
      {
        title: "Euphoria",
        network: "Max",
        detail: "Season soundtrack · trailer cut",
        accentTitle: false,
        logoSrc: maxLogo,
      },
      {
        title: "The Summer I Turned Pretty",
        network: "Prime Video",
        detail: "Season montage placement",
        accentTitle: false,
        logoSrc: primeVideoLogo,
      },
    ],
    pressLinks: [
      {
        title: "New Music Summer 2020: Meet 20-year-old producer singer-songwriter Bray",
        outlet: "Danielle Keaton",
        href: "https://daniellekeaton.com/new-music-summer-2020-meet-20-year-old-producer-singer-songwriter-bray/",
      },
      {
        title: "Paradise — BRAY Review",
        outlet: "Unheard Gems",
        href: "https://www.unheardgems.com/post/paradise-bray-review",
      },
    ],
    shows: [
      { month: "AUG", day: "16", venue: "Kilby Court", city: "Salt Lake City, UT" },
      { month: "SEP", day: "06", venue: "Urban Lounge", city: "Salt Lake City, UT" },
      { month: "OCT", day: "18", venue: "The Depot", city: "Salt Lake City, UT" },
    ],
  },
};

export function getPublicProfile(slug: string): PublicProfileData | undefined {
  return publicProfiles[slug];
}

export const PUBLIC_PROFILE_SLUGS = Object.keys(publicProfiles) as (keyof typeof publicProfiles)[];

export function isPublicProfileSlug(
  slug: string | undefined
): slug is keyof typeof publicProfiles {
  return slug !== undefined && slug in publicProfiles;
}
