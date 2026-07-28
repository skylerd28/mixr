import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import { Building2, Calendar, Disc3, Star, Users } from "lucide-react";
import { cn } from "@/lib/cn";
import { discoverFilters, type DiscoverFilterId } from "./discoverDemo";

const filterIcons: Record<DiscoverFilterId, LucideIcon> = {
  "for-you": Star,
  people: Users,
  labels: Building2,
  releases: Disc3,
  events: Calendar,
};

export function DiscoverFilterPills() {
  const [active, setActive] = useState<DiscoverFilterId>("for-you");

  return (
    <div className="hidden lg:block" role="tablist" aria-label="Discover filters">
      <div className="flex flex-wrap gap-2">
      {discoverFilters.map((filter) => {
        const Icon = filterIcons[filter.id];
        const isActive = active === filter.id;
        return (
          <button
            key={filter.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => setActive(filter.id)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-medium transition",
              isActive
                ? "border-mixr-accent/60 bg-mixr-accent/10 text-white"
                : "border-mixr-border bg-mixr-surface text-mixr-muted hover:border-white/15 hover:text-neutral-200"
            )}
          >
            <Icon
              className={cn(
                "h-3.5 w-3.5 shrink-0",
                isActive ? "text-mixr-accent" : "text-mixr-muted"
              )}
              strokeWidth={1.75}
              aria-hidden
            />
            {filter.label}
          </button>
        );
      })}
      </div>
    </div>
  );
}
