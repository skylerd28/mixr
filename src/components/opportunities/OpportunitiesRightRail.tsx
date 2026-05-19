import { Bookmark, Check, ChevronRight, User } from "lucide-react";
import { cn, widgetHoverMotion } from "@/lib/cn";
import {
  opportunityScore,
  savedOpportunities,
  standOutTips,
} from "./opportunitiesDemo";

function ScoreRing({ value }: { value: number }) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative h-[5.25rem] w-[5.25rem] shrink-0">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 80 80" aria-hidden>
        <circle
          cx="40"
          cy="40"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          className="text-white/[0.08]"
        />
        <circle
          cx="40"
          cy="40"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="text-mixr-accent transition-[stroke-dashoffset] duration-700"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-xl font-bold tabular-nums text-white">
        {value}
      </span>
    </div>
  );
}

export function OpportunitiesRightRail() {
  return (
    <div className="flex w-full flex-col gap-4 lg:max-w-[320px]">
      <section
        className={cn(
          "rounded-card border border-mixr-border bg-mixr-surface p-4",
          widgetHoverMotion
        )}
        aria-labelledby="opp-score-heading"
      >
        <h2
          id="opp-score-heading"
          className="text-[15px] font-semibold tracking-tight text-white"
        >
          Your opportunity score
        </h2>
        <div className="mt-4 flex gap-4">
          <ScoreRing value={opportunityScore.value} />
          <div className="min-w-0 flex-1 pt-1">
            <p className="text-[15px] font-semibold text-mixr-accent">
              {opportunityScore.label}
            </p>
            <p className="mt-0.5 text-[12px] leading-relaxed text-mixr-muted">
              {opportunityScore.summary}
            </p>
          </div>
        </div>
        <ul className="mt-4 flex flex-col gap-2">
          {opportunityScore.checklist.map((item) => (
            <li key={item} className="flex items-center gap-2 text-[12px] text-neutral-300">
              <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden />
              {item}
            </li>
          ))}
        </ul>
        <a
          href="#"
          className="mt-3 inline-block text-[12px] font-semibold text-mixr-accent transition hover:brightness-110"
        >
          Improve your score
        </a>
      </section>

      <section
        className={cn(
          "rounded-card border border-mixr-border bg-mixr-surface p-4",
          widgetHoverMotion
        )}
        aria-labelledby="opp-saved-heading"
      >
        <div className="flex items-center justify-between gap-2">
          <h2
            id="opp-saved-heading"
            className="text-[15px] font-semibold tracking-tight text-white"
          >
            Saved opportunities
          </h2>
          <a
            href="#"
            className="text-[12px] font-semibold text-mixr-accent transition hover:brightness-110"
          >
            View all
          </a>
        </div>
        <ul className="mt-4 flex flex-col gap-3">
          {savedOpportunities.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className="flex w-full items-center gap-3 rounded-lg text-left transition hover:bg-white/[0.03]"
              >
                {item.imageSrc ? (
                  <img
                    src={item.imageSrc}
                    alt=""
                    className="h-10 w-10 shrink-0 rounded-md object-cover ring-1 ring-inset ring-white/10"
                    width={40}
                    height={40}
                  />
                ) : (
                  <span
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-gradient-to-br text-[10px] font-bold text-white",
                      item.logoAccent
                    )}
                    aria-hidden
                  >
                    {item.logoInitials}
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-medium text-white">{item.title}</p>
                  <p className="truncate text-[11px] text-mixr-muted">{item.company}</p>
                </div>
                <Bookmark
                  className="h-4 w-4 shrink-0 fill-mixr-accent text-mixr-accent"
                  strokeWidth={1.75}
                  aria-hidden
                />
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="mt-4 w-full rounded-lg border border-mixr-accent/40 py-2 text-[12px] font-semibold text-mixr-accent transition hover:bg-mixr-accent/10"
        >
          View all saved
        </button>
      </section>

      <section
        className={cn(
          "rounded-card border border-mixr-border bg-mixr-surface p-4",
          widgetHoverMotion
        )}
        aria-labelledby="opp-tips-heading"
      >
        <div className="flex items-center justify-between gap-2">
          <h2
            id="opp-tips-heading"
            className="text-[15px] font-semibold tracking-tight text-white"
          >
            Tips to stand out
          </h2>
          <a
            href="#"
            className="text-[12px] font-semibold text-mixr-accent transition hover:brightness-110"
          >
            View all tips
          </a>
        </div>
        <ul className="mt-4 flex flex-col gap-1">
          {standOutTips.map((tip) => (
            <li key={tip.id}>
              <button
                type="button"
                className="flex w-full items-center gap-3 rounded-lg px-1 py-2.5 text-left transition hover:bg-white/[0.03]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-mixr-muted">
                  <User className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-medium text-white">{tip.title}</p>
                  <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-mixr-muted">
                    {tip.description}
                  </p>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-mixr-muted" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
