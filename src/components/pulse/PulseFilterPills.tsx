import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";
import { pulseFilters, type PulseFilterId } from "./pulseDemo";

export function PulseFilterPills() {
  const [active, setActive] = useState<PulseFilterId>("all");

  return (
    <div
      className="hidden lg:block"
      role="tablist"
      aria-label="News filters"
    >
      <div className="flex flex-wrap gap-2">
        {pulseFilters.map((filter) => {
          const isActive = active === filter.id;
          const isMore = filter.id === "more";
          return (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(filter.id)}
              className={cn(
                "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-medium transition",
                isActive
                  ? "border-mixr-accent/60 bg-mixr-accent/10 text-white"
                  : "border-mixr-border bg-mixr-surface text-mixr-muted hover:border-white/15 hover:text-neutral-200"
              )}
            >
              {filter.label}
              {isMore ? (
                <ChevronDown className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden />
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
