/** Static demo content for Discover — replace with API data later. */

import harleyAvatar from "@brand/Harley Voss - Image 1.png";
import islandImg from "@brand/island.jpg";
import observeImg from "@brand/observe.jpg";
import harleyMediaB from "@brand/Harley Voss - Image 4.png";
import brayImg from "@brand/bray.jpeg";
import hateMeAlbumArt from "@brand/Hate Me Album Art.png";
import mixrIcon from "@brand/Mixr Icon White.png";
import billboardIcon from "@brand/billboard_hot100-e1470311291662-2.png";
import forbesIcon from "@brand/31jrwui2AFL.jpg";
export const discoverFilters = [
  { id: "for-you", label: "For You" },
  { id: "people", label: "People" },
  { id: "labels", label: "Labels" },
  { id: "releases", label: "Releases" },
  { id: "events", label: "Events" },
] as const;

export type DiscoverFilterId = (typeof discoverFilters)[number]["id"];

export const peopleToKnow = [
  {
    id: "harley-voss",
    name: "Harley Voss",
    role: "Artist & Producer",
    mutual: "2 Mutual Mixrs",
    avatarSrc: harleyAvatar,
    profileHref: "/u/harley-voss",
    verified: true,
  },
  {
    id: "bray-knapp",
    name: "Bray Knapp",
    role: "DJ & Producer",
    mutual: "1 Mutual Gig",
    avatarSrc: brayImg,
    verified: true,
  },
  {
    id: "sienna-rae",
    name: "Sienna Rae",
    role: "Songwriter",
    mutual: "3 Mutual Mixrs",
    initials: "SR",
    accent: "from-fuchsia-500 to-purple-700",
    verified: true,
  },
  {
    id: "jalen-moon",
    name: "Jalen Moon",
    role: "Producer",
    mutual: "1 Mutual Mixr",
    initials: "JM",
    accent: "from-cyan-500 to-blue-700",
    verified: false,
  },
] as const;

export const trendingAudio = [
  {
    id: "t1",
    title: "Run In",
    artist: "Harley Voss",
    coverSrc: harleyMediaB,
    duration: "2:58",
    ago: "2h",
    seed: "Run In",
  },
  {
    id: "t2",
    title: "Hate Me",
    artist: "Bray Knapp",
    coverSrc: hateMeAlbumArt,
    duration: "1:30",
    ago: "1d",
    seed: "Hate Me",
  },
] as const;

export const trendingNews = [
  {
    id: "n1",
    title: "The Business of Music Publishing",
    source: "Billboard",
    iconSrc: billboardIcon,
    ago: "3h",
    href: "#",
  },
  {
    id: "n2",
    title: "How Artists Are Building Sustainable Careers in 2024",
    source: "Forbes",
    iconSrc: forbesIcon,
    ago: "6h",
    href: "#",
  },
] as const;

export const trendingPeople = [
  {
    id: "p1",
    name: "Harley Voss",
    role: "Artist & Producer",
    avatarSrc: harleyAvatar,
    mutual: "2 Mutual Mixrs",
    ago: "1h",
    profileHref: "/u/harley-voss",
  },
  {
    id: "p2",
    name: "Bray Knapp",
    role: "DJ & Producer",
    avatarSrc: brayImg,
    mutual: "1 Mutual Gig",
    ago: "4h",
  },
] as const;

export type TrendingCategoryId = "audio" | "news" | "people";

export const recommendedForYou = [
  {
    id: "r1",
    title: "The Business of Music Publishing",
    source: "Billboard",
    tag: "Article",
    iconSrc: billboardIcon,
    href: "#",
  },
  {
    id: "r2",
    title: "How Artists Are Building Sustainable Careers in 2024",
    source: "Forbes",
    tag: "Article",
    iconSrc: forbesIcon,
    href: "#",
  },
  {
    id: "r3",
    title: "MIXR Networking Mixer",
    source: "MIXR",
    tag: "Event",
    iconSrc: mixrIcon,
    href: "#",
  },
] as const;

export const upcomingEvents = [
  {
    id: "e1",
    month: "MAY",
    day: "24",
    title: "MIXR Networking Mixer",
    location: "Los Angeles, CA",
  },
  {
    id: "e2",
    month: "MAY",
    day: "31",
    title: "Sync & Connect: Songwriter Roundtable",
    location: "Nashville, TN",
  },
] as const;

export const popularLabels = [
  {
    id: "island",
    name: "Island Records",
    location: "Los Angeles, CA",
    initials: "IR",
    accent: "from-emerald-500 to-teal-700",
    verified: true,
  },
  {
    id: "atlantic",
    name: "Atlantic Records",
    location: "New York, NY",
    initials: "AR",
    accent: "from-amber-500 to-orange-700",
    verified: true,
  },
  {
    id: "republic",
    name: "Republic Records",
    location: "Los Angeles, CA",
    initials: "RR",
    accent: "from-violet-500 to-indigo-700",
    verified: true,
  },
] as const;

export const spotlight = {
  artist: {
    name: "Harley Voss",
    role: "Artist & Producer",
    location: "Los Angeles, CA",
    imageSrc: harleyAvatar,
    profileHref: "/u/harley-voss",
    verified: true,
  },
  release: {
    title: "Hate Me",
    artist: "Bray Knapp",
    imageSrc: hateMeAlbumArt,
    duration: "1:30",
    seed: "Hate Me spotlight",
  },
  opportunity: {
    title: "The Observatory",
    subtitle: "Live Set Opportunity",
    location: "Los Angeles, CA",
    deadline: "Apply by May 15",
    imageSrc: observeImg,
  },
  label: {
    name: "Island Records",
    role: "Record Label",
    location: "Los Angeles, CA",
    imageSrc: islandImg,
    verified: true,
  },
} as const;
