import { ChevronLeft } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Conversation } from "./messagesDemo";

const bubbleBase = "max-w-[80%] px-3.5 py-2 text-[15px] leading-snug lg:max-w-[85%] lg:px-4 lg:py-2.5 lg:text-[13px] lg:leading-relaxed";

export function MessageThread({
  conversation,
  onBack,
}: {
  conversation: Conversation;
  onBack?: () => void;
}) {
  const isUser = conversation.category === "users";

  return (
    <div className="flex min-h-0 min-w-0 flex-1 flex-col bg-mixr-off-black">
      <header className="sticky top-0 z-10 shrink-0 border-b border-mixr-border bg-mixr-off-black/90 px-3 py-2.5 backdrop-blur-md supports-[backdrop-filter]:bg-mixr-off-black/75 lg:px-4">
        <div className="flex items-center gap-2.5">
          {onBack ? (
            <button
              type="button"
              className="-ml-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-mixr-nav-muted transition hover:bg-white/[0.06] hover:text-white lg:hidden"
              aria-label="Back to conversations"
              onClick={onBack}
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={2} aria-hidden />
            </button>
          ) : null}
          <img
            src={conversation.avatar}
            alt=""
            className={cn(
              "h-9 w-9 shrink-0 object-cover ring-2 ring-mixr-accent/30",
              isUser ? "rounded-full" : "rounded-lg"
            )}
            width={36}
            height={36}
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[15px] font-semibold text-white lg:text-sm">
              {conversation.title}
            </p>
            <p className="truncate text-[12px] text-mixr-muted lg:text-[11px]">
              {conversation.role}
            </p>
          </div>
        </div>
      </header>

      <div className="min-h-0 flex-1 space-y-2 overflow-y-auto px-4 py-4 lg:space-y-3 lg:px-4">
        {conversation.messages.map((m) => (
          <div
            key={m.id}
            className={cn("flex", m.from === "me" ? "justify-end" : "justify-start")}
          >
            <p
              className={cn(
                bubbleBase,
                m.from === "me"
                  ? "rounded-2xl rounded-br-md bg-mixr-accent text-white"
                  : "rounded-2xl rounded-bl-md bg-white/[0.07] text-neutral-100"
              )}
            >
              {m.text}
            </p>
          </div>
        ))}
      </div>

      <footer className="shrink-0 border-t border-mixr-border px-4 py-3 lg:px-4">
        <label htmlFor="messages-input" className="sr-only">
          Type a message to {conversation.title}
        </label>
        <input
          id="messages-input"
          type="text"
          placeholder="Message…"
          className="h-11 w-full rounded-full border border-mixr-border bg-white/[0.04] px-4 text-[15px] text-white outline-none ring-mixr-accent/30 placeholder:text-mixr-muted focus:border-mixr-accent/40 focus:ring-2 lg:h-10 lg:rounded-xl lg:text-[13px]"
        />
      </footer>
    </div>
  );
}
