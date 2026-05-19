import { BadgeCheck, Bookmark, Globe, Sparkles } from "lucide-react";
import { cn, widgetHoverMotion } from "@/lib/cn";
import type { Opportunity, OpportunityTag } from "./opportunitiesDemo";

function TagPill({ tag }: { tag: OpportunityTag }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium",
        tag.tone === "success" &&
          "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
        tag.tone === "accent" && "border-mixr-accent/30 bg-mixr-accent/10 text-mixr-accent",
        tag.tone === "muted" && "border-mixr-border bg-black/20 text-mixr-muted"
      )}
    >
      {tag.label === "Global" ? (
        <Globe className="h-2.5 w-2.5" strokeWidth={2} aria-hidden />
      ) : tag.label === "Paid" ? (
        <Sparkles className="h-2.5 w-2.5" strokeWidth={2} aria-hidden />
      ) : null}
      {tag.label}
    </span>
  );
}

export function OpportunityCard({ opportunity }: { opportunity: Opportunity }) {
  return (
    <article
      className={cn(
        "flex flex-col gap-4 rounded-card border border-mixr-border bg-mixr-surface p-4 sm:flex-row sm:items-stretch sm:gap-5",
        widgetHoverMotion
      )}
    >
      <div className="relative h-28 w-full shrink-0 overflow-hidden rounded-lg sm:h-auto sm:w-[140px]">
        {opportunity.imageSrc ? (
          <img
            src={opportunity.imageSrc}
            alt=""
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            className={cn(
              "flex h-full min-h-[7rem] w-full items-center justify-center bg-gradient-to-br",
              opportunity.logoAccent
            )}
            aria-hidden
          >
            <span className="text-2xl font-bold text-white/90">
              {opportunity.logoInitials}
            </span>
          </div>
        )}
        <span
          className={cn(
            "absolute bottom-2 left-2 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br text-[10px] font-bold text-white ring-2 ring-mixr-surface",
            opportunity.logoAccent
          )}
          aria-hidden
        >
          {opportunity.logoInitials}
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
          <div className="min-w-0 flex-1">
            <div className="flex min-w-0 items-center gap-1">
              <h3 className="truncate text-[15px] font-semibold text-white">
                {opportunity.title}
              </h3>
              {opportunity.verified ? (
                <BadgeCheck
                  className="h-4 w-4 shrink-0 text-mixr-accent"
                  aria-label="Verified"
                />
              ) : null}
            </div>
            <p className="mt-0.5 text-[12px] text-mixr-muted">
              {opportunity.company} · {opportunity.companyType}
            </p>
            <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-neutral-300">
              {opportunity.description}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {opportunity.tags.map((tag) => (
                <TagPill key={tag.label} tag={tag} />
              ))}
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-end justify-between gap-3 sm:w-[7.5rem]">
            <div className="flex w-full items-center justify-between gap-2 sm:flex-col sm:items-end">
              <span className="text-[11px] text-mixr-muted">
                Posted {opportunity.postedAgo}
              </span>
              <button
                type="button"
                className="rounded-lg p-1.5 text-mixr-muted transition hover:bg-white/[0.06] hover:text-white"
                aria-label="Save opportunity"
              >
                <Bookmark className="h-4 w-4" strokeWidth={1.75} aria-hidden />
              </button>
            </div>
            <div className="flex w-full flex-col items-stretch gap-1 sm:items-end">
              <button
                type="button"
                className="rounded-lg bg-mixr-accent px-4 py-2 text-[12px] font-semibold text-white transition hover:brightness-110"
              >
                {opportunity.actionLabel}
              </button>
              <span className="text-center text-[10px] text-mixr-muted sm:text-right">
                Closes in {opportunity.closesIn}
              </span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
