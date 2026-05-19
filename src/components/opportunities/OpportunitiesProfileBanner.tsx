import { useState } from "react";
import { Sparkles, X } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/cn";

export function OpportunitiesProfileBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      className={cn(
        "relative flex flex-col gap-4 rounded-card border border-mixr-accent/25 bg-mixr-accent/[0.08] p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-5"
      )}
      role="region"
      aria-label="Complete your profile"
    >
      <div className="flex min-w-0 items-start gap-3 pr-8 sm:pr-0">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-mixr-accent/20 text-mixr-accent">
          <Sparkles className="h-5 w-5" strokeWidth={1.75} aria-hidden />
        </span>
        <div className="min-w-0">
          <p className="text-[14px] font-semibold text-white">
            Get tailored opportunities
          </p>
          <p className="mt-0.5 text-[13px] leading-relaxed text-mixr-muted">
            Complete your profile to unlock better matches.
          </p>
        </div>
      </div>
      <Link
        to="/edit"
        className={cn(
          "inline-flex shrink-0 items-center justify-center rounded-lg bg-mixr-accent px-4 py-2 text-[13px] font-semibold text-white transition hover:brightness-110",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mixr-accent focus-visible:ring-offset-2 focus-visible:ring-offset-mixr-bg"
        )}
      >
        Complete Profile
      </Link>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        className="absolute right-3 top-3 rounded-lg p-1 text-mixr-muted transition hover:bg-white/[0.06] hover:text-white sm:right-4 sm:top-4"
        aria-label="Dismiss"
      >
        <X className="h-4 w-4" strokeWidth={1.75} aria-hidden />
      </button>
    </div>
  );
}
