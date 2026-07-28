import { useState } from "react";
import { ConversationList } from "@/components/messages/ConversationList";
import { MessageThread } from "@/components/messages/MessageThread";
import {
  MessageRequestsModal,
  type MessageRequest,
} from "@/components/messages/MessageRequestsModal";
import {
  conversations,
  initialMessageRequests,
  type Conversation,
  type DirectoryTab,
} from "@/components/messages/messagesDemo";
import { cn } from "@/lib/cn";

export function MessagesPage() {
  const [activeTab, setActiveTab] = useState<DirectoryTab>("users");
  const [activeId, setActiveId] = useState<Conversation["id"]>("bray-knapp");
  const [requestsOpen, setRequestsOpen] = useState(false);
  const [pendingRequests, setPendingRequests] = useState<MessageRequest[]>(initialMessageRequests);
  const [mobileShowThread, setMobileShowThread] = useState(false);

  const activeConversation = conversations.find((c) => c.id === activeId) ?? conversations[0];

  const handleRequestAction = (id: string) => {
    setPendingRequests((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <div className="flex min-h-[calc(100dvh-var(--mixr-bottom-nav-height))] flex-col bg-mixr-off-black lg:min-h-screen">
      <div className="grid min-h-0 flex-1 lg:min-h-screen lg:grid-cols-[minmax(0,1fr)_300px]">
        <section
          className={cn(
            "flex min-h-0 min-w-0 flex-col",
            mobileShowThread ? "flex" : "hidden lg:flex"
          )}
          aria-label="Conversation"
        >
          <MessageThread
            conversation={activeConversation}
            onBack={() => setMobileShowThread(false)}
          />
        </section>

        <aside
          className={cn(
            "flex min-h-0 flex-col bg-mixr-off-black lg:min-h-[42rem] lg:border-l lg:border-mixr-border lg:bg-mixr-surface",
            mobileShowThread ? "hidden lg:flex" : "flex"
          )}
          aria-label="Conversations"
        >
          <div className="hidden border-b border-mixr-border px-4 py-3 lg:block">
            <h1 className="text-lg font-semibold text-white">Messages</h1>
          </div>
          <ConversationList
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            activeId={activeId}
            setActiveId={setActiveId}
            pendingRequests={pendingRequests}
            onOpenRequests={() => setRequestsOpen(true)}
            onSelectConversation={() => setMobileShowThread(true)}
          />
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
