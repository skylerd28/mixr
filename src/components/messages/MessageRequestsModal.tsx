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
        <ul className="flex flex-col gap-3">
          {requests.map((request) => (
            <li
              key={request.id}
              className="rounded-lg border border-mixr-border bg-black/20 p-3"
            >
              <div className="flex items-start gap-3">
                <img
                  src={request.avatar}
                  alt=""
                  className={cn(
                    "h-11 w-11 shrink-0 object-cover",
                    request.category === "users" ? "rounded-full" : "rounded-md"
                  )}
                  width={44}
                  height={44}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[14px] font-semibold text-white">{request.title}</p>
                  <p className="mt-0.5 text-[12px] capitalize text-mixr-muted">{request.category}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-neutral-300">
                    {request.preview}
                  </p>
                </div>
              </div>
              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => onReject(request.id)}
                  className="flex-1 rounded-lg border border-mixr-border py-2 text-[12px] font-semibold text-neutral-200 transition hover:border-white/20 hover:bg-white/[0.04]"
                >
                  Reject
                </button>
                <button
                  type="button"
                  onClick={() => onApprove(request.id)}
                  className="flex-1 rounded-lg bg-mixr-accent py-2 text-[12px] font-semibold text-white transition hover:brightness-110"
                >
                  Approve
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </DetailsModal>
  );
}
