import { ChevronRight, Plus, UserRound } from "lucide-react";
import { cn } from "@/lib/cn";
import { conversations, type Conversation, type DirectoryTab } from "./messagesDemo";
import type { MessageRequest } from "./MessageRequestsModal";

const tabs: { id: DirectoryTab; label: string }[] = [
  { id: "users", label: "Artists" },
  { id: "labels", label: "Labels" },
];

function Avatar({
  src,
  category,
  unread,
}: {
  src: string;
  category: DirectoryTab;
  unread: boolean;
}) {
  return (
    <div className="relative shrink-0">
      <img
        src={src}
        alt=""
        className={cn(
          "h-12 w-12 object-cover lg:h-10 lg:w-10",
          category === "users" ? "rounded-full" : "rounded-lg"
        )}
        width={48}
        height={48}
      />
      {unread ? (
        <span
          className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-mixr-off-black bg-mixr-accent lg:border-mixr-surface"
          aria-hidden
        />
      ) : null}
    </div>
  );
}

export function ConversationList({
  activeTab,
  setActiveTab,
  activeId,
  setActiveId,
  pendingRequests,
  onOpenRequests,
  onSelectConversation,
  onNewChat,
}: {
  activeTab: DirectoryTab;
  setActiveTab: (tab: DirectoryTab) => void;
  activeId: Conversation["id"];
  setActiveId: (id: Conversation["id"]) => void;
  pendingRequests: MessageRequest[];
  onOpenRequests: () => void;
  onSelectConversation?: () => void;
  onNewChat?: () => void;
}) {
  const visibleConversations = conversations.filter((c) => c.category === activeTab);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="px-5 pt-3 lg:px-3 lg:pt-2">
        <div
          className="flex gap-1.5 overflow-x-auto [scrollbar-width:none] lg:w-full lg:gap-1 lg:overflow-visible lg:rounded-lg lg:border lg:border-mixr-border lg:bg-black/20 lg:p-1 [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-label="Message directory"
        >
          {tabs.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "inline-flex shrink-0 items-center rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition",
                  "lg:flex-1 lg:rounded-md lg:border-transparent lg:px-3 lg:py-1.5 lg:text-[12px] lg:font-semibold",
                  selected
                    ? "border-mixr-accent/60 bg-mixr-accent/10 text-white lg:bg-mixr-accent lg:text-white"
                    : "border-mixr-border bg-mixr-surface text-mixr-muted lg:bg-transparent lg:text-mixr-muted lg:hover:bg-white/[0.04] lg:hover:text-neutral-200"
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {pendingRequests.length > 0 ? (
        <button
          type="button"
          onClick={onOpenRequests}
          className="mx-5 mt-3 flex items-center gap-3 rounded-xl border border-mixr-accent/25 bg-mixr-accent/8 px-3 py-2.5 text-left transition active:bg-mixr-accent/12 lg:mx-3"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mixr-accent/15 text-mixr-accent">
            <UserRound className="h-4 w-4" strokeWidth={1.75} aria-hidden />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[13px] font-semibold text-white">Message requests</span>
            <span className="block text-[11px] text-mixr-muted">
              {pendingRequests.length} pending
            </span>
          </span>
          <ChevronRight className="h-4 w-4 shrink-0 text-mixr-muted" aria-hidden />
        </button>
      ) : null}

      <div className="mt-3 min-h-0 flex-1 overflow-y-auto lg:mt-2">
        <ul className="lg:px-2">
          {visibleConversations.map((t) => {
            const active = t.id === activeId;
            return (
              <li key={t.id} className="border-b border-mixr-border last:border-b-0 lg:border-b-0">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab(t.category);
                    setActiveId(t.id);
                    onSelectConversation?.();
                  }}
                  className={cn(
                    "flex w-full items-center gap-3 px-5 py-3.5 text-left transition lg:rounded-lg lg:px-2.5 lg:py-2.5",
                    active ? "bg-mixr-accent/10 lg:bg-mixr-accent/12" : "active:bg-white/[0.03] lg:hover:bg-white/[0.04]"
                  )}
                >
                  <Avatar src={t.avatar} category={t.category} unread={t.unread} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p
                        className={cn(
                          "truncate text-[15px] text-white lg:text-[13px]",
                          t.unread ? "font-semibold" : "font-medium"
                        )}
                      >
                        {t.title}
                      </p>
                      <span className="shrink-0 text-[12px] tabular-nums text-mixr-muted lg:text-[10px]">
                        {t.time}
                      </span>
                    </div>
                    <p
                      className={cn(
                        "mt-0.5 truncate text-[13px] lg:text-[11px]",
                        t.unread ? "font-medium text-neutral-300" : "text-mixr-muted"
                      )}
                    >
                      {t.preview}
                    </p>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="hidden shrink-0 border-t border-mixr-border p-3 lg:block">
        <button
          type="button"
          onClick={onNewChat}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-mixr-accent text-white shadow-sm shadow-black/30 transition hover:brightness-110"
          aria-label="Start new chat"
        >
          <Plus className="h-5 w-5" aria-hidden />
        </button>
      </div>
    </div>
  );
}
