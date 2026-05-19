/** Static demo content for The Pulse — replace with API data later. */

import news1 from "@brand/news1.jpg";
import news2 from "@brand/news2.jpg";
import news3 from "@brand/news3.jpg.webp";
import billboardIcon from "@brand/billboard_hot100-e1470311291662-2.png";
import forbesIcon from "@brand/31jrwui2AFL.jpg";
import mbwIcon from "@brand/ab6765630000ba8a5fa97e8c97c4cff81a70aaab.jpeg";
import observeImg from "@brand/observe.jpg";

export const pulseFilters = [
  { id: "all", label: "All News" },
  { id: "industry", label: "Industry Updates" },
  { id: "business", label: "Business" },
  { id: "policy", label: "Policy & Advocacy" },
  { id: "technology", label: "Technology" },
  { id: "touring", label: "Live & Touring" },
  { id: "sync", label: "Sync & Licensing" },
  { id: "more", label: "More" },
] as const;

export type PulseFilterId = (typeof pulseFilters)[number]["id"];

export const topStory = {
  tag: "Top story",
  title: "Live Nation reports record Q1 revenue driven by strong touring demand",
  summary:
    "Despite economic uncertainty, live music continues to surge with venue capacity and ticket sales hitting new highs.",
  source: "Billboard",
  ago: "2h ago",
  imageSrc: observeImg,
  href: "#",
};

export const topHeadlines = [
  {
    id: "h1",
    title: "Universal Music Group expands partnership with TikTok",
    ago: "4h ago",
    iconSrc: mbwIcon,
    href: "#",
  },
  {
    id: "h2",
    title: "U.S. Senate reintroduces the NO FAKES Act in new session",
    ago: "6h ago",
    iconSrc: forbesIcon,
    href: "#",
  },
  {
    id: "h3",
    title: "AI music detection tools face accuracy backlash",
    ago: "8h ago",
    iconSrc: billboardIcon,
    href: "#",
  },
] as const;

export const deepDives = [
  {
    id: "d1",
    category: "Live & Touring",
    title: "Independent venues are on the rise as artists prioritize intimate rooms",
    imageSrc: news1,
    href: "#",
  },
  {
    id: "d2",
    category: "Culture",
    title: "Super Bowl halftime shows are reshaping how labels plan global rollouts",
    imageSrc: news2,
    href: "#",
  },
  {
    id: "d3",
    category: "Industry",
    title: "Women in music are driving the year's biggest chart and festival trends",
    imageSrc: news3,
    href: "#",
  },
] as const;

export const editorsPicks = [
  {
    id: "e1",
    title: "SoundCloud lays off 40% of staff amid restructuring",
    source: "Music Business Worldwide",
    ago: "1d ago",
    iconSrc: mbwIcon,
    href: "#",
  },
  {
    id: "e2",
    title: "BMI and ASCAP announce joint effort on digital licensing standards",
    source: "Billboard",
    ago: "2d ago",
    iconSrc: billboardIcon,
    href: "#",
  },
  {
    id: "e3",
    title: "Publishers call for AI training transparency in new EU proposal",
    source: "Forbes",
    ago: "3d ago",
    iconSrc: forbesIcon,
    href: "#",
  },
] as const;

export const pulseBrief = {
  stats: [
    "18 Major industry updates today",
    "7 New opportunities posted",
    "4 Policy changes to watch",
    "12 Trending topics in your network",
  ],
};

export const industryWatchlist = [
  { id: "w1", name: "Live Nation", ticker: "LYV", change: "+2.4%", up: true, initials: "LN", accent: "from-blue-500 to-indigo-600" },
  { id: "w2", name: "Spotify", ticker: "SPOT", change: "+1.1%", up: true, initials: "S", accent: "from-emerald-500 to-green-600" },
  { id: "w3", name: "Universal Music Group", ticker: "UMG", change: "-0.8%", up: false, initials: "UM", accent: "from-neutral-500 to-neutral-700" },
  { id: "w4", name: "Warner Music Group", ticker: "WMG", change: "+0.5%", up: true, initials: "WM", accent: "from-amber-500 to-orange-600" },
] as const;

export const industryEvents = [
  { id: "ev1", month: "MAY", day: "15", title: "Music Biz 2024", location: "Los Angeles, CA" },
  { id: "ev2", month: "MAY", day: "22", title: "A2IM Indie Week", location: "New York, NY" },
  { id: "ev3", month: "JUN", day: "05", title: "Midem", location: "Cannes, France" },
] as const;
