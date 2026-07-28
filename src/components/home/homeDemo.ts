/** Static demo content for the Home feed — replace with API data later. */

import harleyAvatar from "@brand/Harley Voss - Image 1.png";
import brayAvatar from "@brand/bray2.jpg";
import billboardIcon from "@brand/billboard_hot100-e1470311291662-2.png";
import forbesIcon from "@brand/31jrwui2AFL.jpg";
import mbwIcon from "@brand/ab6765630000ba8a5fa97e8c97c4cff81a70aaab.jpeg";

export const peopleYouMayKnow = [
  {
    id: "harley-voss",
    name: "Harley Voss",
    role: "Artist & producer",
    mutual: "2 Mutual Mixers",
    avatarSrc: harleyAvatar,
  },
  {
    id: "bray-knapp",
    name: "Bray Knapp",
    role: "Singer · producer · engineer",
    mutual: "1 Mutual Gig",
    avatarSrc: brayAvatar,
  },
] as const;

export const industryHighlights = [
  {
    title: "The Business of Music Publishing",
    source: "Billboard",
    href: "#",
    iconSrc: billboardIcon,
  },
  {
    title: "How Artists Are Building Sustainable Careers in 2024",
    source: "Forbes",
    href: "#",
    iconSrc: forbesIcon,
  },
  {
    title: "TikTok & The Next Wave of Music Discovery",
    source: "Music Business Worldwide",
    href: "#",
    iconSrc: mbwIcon,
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
  {
    id: "e3",
    month: "JUN",
    day: "07",
    title: "Independent Artist Summit",
    location: "New York, NY",
  },
] as const;

export const suggestedForYou = [
  { id: "s1", name: "Amaarae", tag: "Alt-R&B", initials: "A", accent: "from-pink-500 to-rose-600" },
  { id: "s2", name: "Oliver Tree", tag: "Alt-pop", initials: "OT", accent: "from-lime-400 to-emerald-600" },
  { id: "s3", name: "PinkPantheress", tag: "UK garage", initials: "PP", accent: "from-violet-500 to-purple-700" },
  { id: "s4", name: "Kaytranada", tag: "Producer/DJ", initials: "K", accent: "from-cyan-400 to-blue-600" },
  { id: "s5", name: "Rina Sawayama", tag: "Pop", initials: "RS", accent: "from-red-400 to-red-700" },
] as const;
