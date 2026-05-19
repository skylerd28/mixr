import { useState } from "react";
import { Plus } from "lucide-react";
import {
  MessageRequestsModal,
  type MessageRequest,
} from "@/components/messages/MessageRequestsModal";
import { cn } from "@/lib/cn";
import brayImg from "@brand/bray.jpeg";
import harleyAvatar from "@brand/Harley Voss - Image 1.png";
import kendraMediaPic3 from "@brand/Kendra Media Pic 3.JPG";
import kendraMediaPic5 from "@brand/Kendra Media Pic 5.jpg";
import harleyMediaA from "@brand/Harley Voss (Image 3).png";
import harleyMediaB from "@brand/Harley Voss - Image 4.png";
import harleyMediaC from "@brand/Harley Voss - Image 5.png";

type Message = {
  id: string;
  from: "them" | "me";
  text: string;
};

type DirectoryTab = "users" | "labels";

type Conversation = {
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

const conversations: readonly Conversation[] = [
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
    sharedPhotos: [kendraMediaPic3, kendraMediaPic5, harleyMediaA, brayImg, harleyMediaB, harleyMediaC],
  },
  {
    id: "bray-knapp",
    category: "users",
    title: "Bray Knapp",
    role: "DJ & producer",
    preview: "Just dropped a new mix. Send notes?",
    time: "now",
    avatar: brayImg,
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
    sharedPhotos: [brayImg, harleyMediaA, harleyMediaB, kendraMediaPic3, kendraMediaPic5, harleyMediaC],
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
    sharedPhotos: [harleyMediaA, harleyMediaB, harleyMediaC, kendraMediaPic3, kendraMediaPic5, brayImg],
  },
] as const;

const initialMessageRequests: MessageRequest[] = [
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

const bubbleBase = "max-w-[85%] rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed";

export function MessagesPage() {
  const [activeTab, setActiveTab] = useState<DirectoryTab>("users");
  const [activeId, setActiveId] = useState<Conversation["id"]>("bray-knapp");
  const [requestsOpen, setRequestsOpen] = useState(false);
  const [pendingRequests, setPendingRequests] = useState(initialMessageRequests);

  const activeConversation = conversations.find((c) => c.id === activeId) ?? conversations[0];
  const visibleConversations = conversations.filter((c) => c.category === activeTab);

  const handleRequestAction = (id: string) => {
    setPendingRequests((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <div className="min-h-screen bg-mixr-off-black">
      <div className="grid min-h-screen lg:grid-cols-[minmax(0,1fr)_280px]">
        <section
          className="flex min-h-[42rem] min-w-0 flex-col bg-mixr-off-black"
          aria-label="Conversation"
        >
          <div className="border-b border-mixr-border px-4 py-2.5">
            <div className="flex items-center gap-3">
              <img
                src={activeConversation.avatar}
                alt=""
                className="h-10 w-10 rounded-full object-cover ring-2 ring-mixr-accent/40"
              />
              <p className="truncate text-sm font-semibold text-white">{activeConversation.title}</p>
            </div>
          </div>

          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {activeConversation.messages.map((m) => (
              <div key={m.id} className={cn("flex", m.from === "me" ? "justify-end" : "justify-start")}>
                <p
                  className={cn(
                    bubbleBase,
                    m.from === "me" ? "bg-mixr-accent text-white" : "bg-white/[0.05] text-neutral-200"
                  )}
                >
                  {m.text}
                </p>
              </div>
            ))}
          </div>

          <footer className="border-t border-mixr-border px-4 py-3">
            <label htmlFor="messages-input" className="sr-only">
              Type a message
            </label>
            <input
              id="messages-input"
              type="text"
              placeholder={`Message ${activeConversation.title}...`}
              className="h-10 w-full rounded-lg border border-mixr-border bg-black/20 px-3 text-[13px] text-white outline-none ring-mixr-accent/30 placeholder:text-mixr-muted focus:border-mixr-accent/40 focus:ring-2"
            />
          </footer>
        </section>

        <aside className="flex min-h-[42rem] flex-col border-l border-mixr-border bg-mixr-surface">
          <div className="flex h-[61px] items-center border-b border-mixr-border px-2">
            <div className="flex w-full rounded-lg border border-mixr-border bg-black/20 p-1">
              {(["users", "labels"] as const).map((tab) => {
                const selected = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={cn(
                      "flex-1 rounded-md px-3 py-1.5 text-[12px] font-semibold capitalize transition",
                      selected
                        ? "bg-mixr-accent text-white"
                        : "text-mixr-muted hover:bg-white/[0.04] hover:text-neutral-200"
                    )}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
            <div className="min-h-0 flex-1 overflow-y-auto p-2">
              <ul className="space-y-1">
                {visibleConversations.map((t) => {
                  const active = t.id === activeId;
                  return (
                    <li key={t.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab(t.category);
                          setActiveId(t.id);
                        }}
                        className={cn(
                          "w-full rounded-lg px-2.5 py-2 text-left transition",
                          active ? "bg-mixr-accent/12" : "hover:bg-white/[0.04]"
                        )}
                      >
                        <div className="flex items-center gap-2.5">
                          <img
                            src={t.avatar}
                            alt=""
                            className={cn(
                              "h-9 w-9 shrink-0 object-cover",
                              t.category === "users" ? "rounded-full" : "rounded-md"
                            )}
                            width={36}
                            height={36}
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[13px] font-semibold text-white">{t.title}</p>
                            <p className="truncate text-[11px] text-mixr-muted">{t.preview}</p>
                          </div>
                          <span className="shrink-0 text-[10px] font-medium uppercase tracking-wide text-neutral-500">
                            {t.time}
                          </span>
                        </div>
                        {t.unread ? (
                          <span className="mt-1 ml-11 block h-1.5 w-1.5 rounded-full bg-mixr-accent" />
                        ) : null}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {pendingRequests.length > 0 ? (
              <div className="shrink-0 px-2.5 pb-1 pt-2">
                <button
                  type="button"
                  onClick={() => setRequestsOpen(true)}
                  className="w-full py-1.5 text-left text-[11px] font-normal tracking-wide text-mixr-muted/70 transition hover:text-mixr-muted"
                >
                  {pendingRequests.length} new requests
                </button>
              </div>
            ) : null}
          </div>

          <div className="border-t border-mixr-border p-3">
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-mixr-accent text-white shadow-sm shadow-black/30 transition hover:brightness-110"
              aria-label="Start new chat"
            >
              <Plus className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </aside>
      </div>

      <MessageRequestsModal
        open={requestsOpen}
        onClose={() => setRequestsOpen(false)}
        requests={pendingRequests}
        onApprove={handleRequestAction}
        onReject={handleRequestAction}
      />
    </div>
  );
}
