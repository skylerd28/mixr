import { cn } from "@/lib/cn";
import { DetailsModal } from "@/components/ui/DetailsModal";

export type MessageRequest = {
  id: string;
  title: string;
  preview: string;
  category: "users" | "labels";
  avatar: string;
};

type MessageRequestsModalProps = {
  open: boolean;
  onClose: () => void;
  requests: MessageRequest[];
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
};

export function MessageRequestsModal({
  open,
  onClose,
  requests,
  onApprove,
  onReject,
}: MessageRequestsModalProps) {
  return (
    <DetailsModal title="Message requests" open={open} onClose={onClose}>
      {requests.length === 0 ? (
        <p className="text-[13px] text-mixr-muted">You&apos;re all caught up — no pending requests.</p>
      ) : (
        <ul className="flex flex-col gap-0 sm:gap-3">
          {requests.map((request, index) => (
            <li
              key={request.id}
              className={cn(
                "border-b border-mixr-border py-4 last:border-b-0 sm:rounded-xl sm:border sm:bg-black/20 sm:p-3 sm:last:border-b"
              )}
            >
              <div className="flex items-start gap-3">
                <img
                  src={request.avatar}
                  alt=""
                  className={cn(
                    "h-12 w-12 shrink-0 object-cover sm:h-11 sm:w-11",
                    request.category === "users" ? "rounded-full" : "rounded-lg"
                  )}
                  width={48}
                  height={48}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[15px] font-semibold text-white sm:text-[14px]">
                    {request.title}
                  </p>
                  <p className="mt-0.5 text-[11px] capitalize text-mixr-muted">
                    {request.category === "users" ? "Artist" : "Label"}
                  </p>
                  <p className="mt-1.5 text-[13px] leading-snug text-neutral-300 sm:leading-relaxed">
                    {request.preview}
                  </p>
                </div>
              </div>
              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => onReject(request.id)}
                  className="flex-1 rounded-full border border-mixr-border py-2.5 text-[13px] font-semibold text-neutral-200 transition hover:border-white/20 hover:bg-white/[0.04] sm:rounded-lg sm:py-2 sm:text-[12px]"
                >
                  Decline
                </button>
                <button
                  type="button"
                  onClick={() => onApprove(request.id)}
                  className="flex-1 rounded-full bg-mixr-accent py-2.5 text-[13px] font-semibold text-white transition hover:brightness-110 sm:rounded-lg sm:py-2 sm:text-[12px]"
                >
                  Accept
                </button>
              </div>
              {index < requests.length - 1 ? (
                <span className="sr-only">Request {index + 1} of {requests.length}</span>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </DetailsModal>
  );
}
