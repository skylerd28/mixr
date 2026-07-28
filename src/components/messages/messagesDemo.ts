/** Static demo content for Messages — replace with API data later. */

import brayAvatar from "@brand/bray2.jpg";
import brayLegacy from "@brand/bray.jpeg";
import harleyAvatar from "@brand/Harley Voss - Image 1.png";
import kendraMediaPic3 from "@brand/Kendra Media Pic 3.JPG";
import kendraMediaPic5 from "@brand/Kendra Media Pic 5.jpg";
import harleyMediaA from "@brand/Harley Voss (Image 3).png";
import harleyMediaB from "@brand/Harley Voss - Image 4.png";
import harleyMediaC from "@brand/Harley Voss - Image 5.png";
import type { MessageRequest } from "./MessageRequestsModal";

export type Message = {
  id: string;
  from: "them" | "me";
  text: string;
};

export type DirectoryTab = "users" | "labels";

export type Conversation = {
  id: "harley-voss" | "bray-knapp" | "island-records";
  category: DirectoryTab;
  title: string;
  role: string;
  preview: string;
  time: string;
  avatar: string;
  unread: boolean;
  messages: Message[];
  sharedPhotos: readonly string[];
};

export const conversations: readonly Conversation[] = [
  {
    id: "harley-voss",
    category: "users",
    title: "Harley Voss",
    role: "Artist & producer",
    preview: "Want to lock in a studio date this week?",
    time: "45m",
    avatar: harleyAvatar,
    unread: true,
    messages: [
      {
        id: "k1",
        from: "them",
        text: "Hey — are you free Thursday to write and track vocals?",
      },
      {
        id: "k2",
        from: "me",
        text: "Yes, I can do Thursday night. Want to run through both hooks?",
      },
      {
        id: "k3",
        from: "them",
        text: "Perfect. Also thinking we should pitch one track for a summer venue set.",
      },
      {
        id: "k4",
        from: "me",
        text: "Love that. I will send a rough demo and a venue shortlist tonight.",
      },
    ],
    sharedPhotos: [kendraMediaPic3, kendraMediaPic5, harleyMediaA, brayLegacy, harleyMediaB, harleyMediaC],
  },
  {
    id: "bray-knapp",
    category: "users",
    title: "Bray Knapp",
    role: "Singer · producer · engineer",
    preview: "Just dropped a new mix. Send notes?",
    time: "now",
    avatar: brayAvatar,
    unread: true,
    messages: [
      {
        id: "b1",
        from: "them",
        text: "Hey! I am putting together a collab session this week. You down to jump in?",
      },
      {
        id: "b2",
        from: "me",
        text: "Absolutely. I can bring stems from the Hate Me session and we can build from there.",
      },
      {
        id: "b3",
        from: "me",
        text: "Do you want to pitch this for a live set at The Observatory next month?",
      },
      {
        id: "b4",
        from: "them",
        text: "Yes. Let us lock that in — I will reach out to the booker and send stage notes.",
      },
    ],
    sharedPhotos: [brayAvatar, harleyMediaA, harleyMediaB, kendraMediaPic3, kendraMediaPic5, harleyMediaC],
  },
  {
    id: "island-records",
    category: "labels",
    title: "Island Records",
    role: "Record label",
    preview: "A&R sent contract notes",
    time: "1h",
    avatar: harleyMediaA,
    unread: true,
    messages: [
      {
        id: "i1",
        from: "them",
        text: "We loved the last pass. Can you send updated credits and alt mixes this afternoon?",
      },
      {
        id: "i2",
        from: "me",
        text: "Absolutely. I will send stems, alt versions, and final cover selects by 4 PM.",
      },
      {
        id: "i3",
        from: "them",
        text: "Perfect. We also want to line up a short-form rollout once everything is approved.",
      },
      {
        id: "i4",
        from: "me",
        text: "Sounds good. I will package everything into one folder and include caption ideas too.",
      },
    ],
    sharedPhotos: [harleyMediaA, harleyMediaB, harleyMediaC, kendraMediaPic3, kendraMediaPic5, brayLegacy],
  },
] as const;

export const initialMessageRequests: MessageRequest[] = [
  {
    id: "sienna-rae",
    category: "users",
    title: "Sienna Rae",
    preview: "Would love to collab on a songwriter session next week.",
    avatar: kendraMediaPic5,
  },
  {
    id: "jalen-moon",
    category: "users",
    title: "Jalen Moon",
    preview: "Sent you a new message request",
    avatar: harleyMediaB,
  },
  {
    id: "maya-chen",
    category: "users",
    title: "Maya Chen",
    preview: "Interested in syncing a track for an indie film.",
    avatar: kendraMediaPic3,
  },
  {
    id: "atlantic-arr",
    category: "labels",
    title: "Atlantic A&R",
    preview: "Requested your latest press kit and live reel.",
    avatar: harleyMediaB,
  },
  {
    id: "republic-promo",
    category: "labels",
    title: "Republic Records",
    preview: "Looking for artists open to brand partnerships.",
    avatar: harleyMediaA,
  },
  {
    id: "def-jam-sync",
    category: "labels",
    title: "Def Jam Sync",
    preview: "Wants to discuss placement opportunities for Q3.",
    avatar: harleyMediaC,
  },
];
