/** Static demo content for Opportunities — replace with API data later. */

import islandImg from "@brand/island.jpg";
import observeImg from "@brand/observe.jpg";
import mixrIcon from "@brand/Mixr Icon White.png";

export const opportunityFilters = [
  { id: "all", label: "All Opportunities" },
  { id: "collabs", label: "Collabs" },
  { id: "gigs", label: "Gigs" },
  { id: "internships", label: "Internships" },
  { id: "mentorship", label: "Mentorship" },
  { id: "grants", label: "Grants" },
  { id: "contests", label: "Contests" },
  { id: "brands", label: "Brands" },
] as const;

export type OpportunityFilterId = (typeof opportunityFilters)[number]["id"];

export type OpportunityTag = {
  label: string;
  tone: "accent" | "success" | "muted";
};

export type Opportunity = {
  id: string;
  title: string;
  company: string;
  companyType: string;
  description: string;
  imageSrc?: string;
  logoInitials: string;
  logoAccent: string;
  tags: OpportunityTag[];
  postedAgo: string;
  closesIn: string;
  actionLabel: "Submit" | "Apply" | "View Details";
  verified?: boolean;
};

export const recommendedOpportunities: Opportunity[] = [
  {
    id: "o1",
    title: "A&R Looking for New Artists",
    company: "Island Records",
    companyType: "Record Label",
    description:
      "Seeking emerging pop and R&B artists for roster consideration. Submit your best 3 tracks and a short bio.",
    imageSrc: islandImg,
    logoInitials: "IR",
    logoAccent: "from-emerald-500 to-teal-700",
    tags: [
      { label: "Global", tone: "accent" },
      { label: "Paid", tone: "accent" },
      { label: "Submissions open", tone: "success" },
    ],
    postedAgo: "2d ago",
    closesIn: "14 days",
    actionLabel: "Submit",
    verified: true,
  },
  {
    id: "o2",
    title: "Live Set at The Observatory",
    company: "The Observatory",
    companyType: "Venue",
    description:
      "Opening slot for an indie rock night in North Park. 25-minute set, backline provided.",
    imageSrc: observeImg,
    logoInitials: "OB",
    logoAccent: "from-orange-500 to-red-600",
    tags: [{ label: "Event", tone: "muted" }],
    postedAgo: "1h ago",
    closesIn: "7 days",
    actionLabel: "Apply",
    verified: true,
  },
  {
    id: "o3",
    title: "1-on-1 Mentorship with A&R Executive",
    company: "Def Jam Recordings",
    companyType: "Record Label",
    description:
      "Monthly mentorship sessions for artists building their first release cycle. Limited spots.",
    logoInitials: "DJ",
    logoAccent: "from-red-500 to-rose-700",
    tags: [{ label: "Mentorship", tone: "muted" }],
    postedAgo: "3d ago",
    closesIn: "21 days",
    actionLabel: "View Details",
    verified: true,
  },
  {
    id: "o4",
    title: "Brand Partnership with MIXR",
    company: "MIXR",
    companyType: "Platform",
    description:
      "Creator partnership for artists with 10K+ followers. Feature your music in MIXR campaigns.",
    imageSrc: mixrIcon,
    logoInitials: "M",
    logoAccent: "from-violet-500 to-purple-700",
    tags: [
      { label: "Paid", tone: "accent" },
      { label: "Submissions open", tone: "success" },
    ],
    postedAgo: "5d ago",
    closesIn: "10 days",
    actionLabel: "Submit",
    verified: true,
  },
];

export const savedOpportunities = [
  {
    id: "s1",
    title: "Brand Partnership with MIXR",
    company: "MIXR",
    logoInitials: "M",
    logoAccent: "from-violet-500 to-purple-700",
    imageSrc: mixrIcon,
  },
  {
    id: "s2",
    title: "A&R Looking for New Artists",
    company: "Island Records",
    logoInitials: "IR",
    logoAccent: "from-emerald-500 to-teal-700",
    imageSrc: islandImg,
  },
  {
    id: "s3",
    title: "Live Set at The Observatory",
    company: "The Observatory",
    logoInitials: "OB",
    logoAccent: "from-orange-500 to-red-600",
    imageSrc: observeImg,
  },
];

export const opportunityScore = {
  value: 78,
  label: "Great",
  summary: "You're ranking high for 78% of opportunities.",
  checklist: [
    "Profile nearly complete",
    "Active in the community",
    "Engaging with opportunities",
  ],
};

export const standOutTips = [
  {
    id: "tip1",
    title: "Complete your profile",
    description: "Add your best tracks, bio, and what you're open to.",
  },
  {
    id: "tip2",
    title: "Show your work",
    description: "Post releases, gigs, and sync wins so bookers see momentum.",
  },
  {
    id: "tip3",
    title: "Engage consistently",
    description: "Comment, connect, and follow up on opportunities you save.",
  },
];
