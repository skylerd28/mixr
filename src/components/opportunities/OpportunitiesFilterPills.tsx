import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Award,
  Briefcase,
  Building2,
  Gem,
  Heart,
  Star,
  Ticket,
  Users,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { opportunityFilters, type OpportunityFilterId } from "./opportunitiesDemo";

const filterIcons: Record<OpportunityFilterId, LucideIcon> = {
  all: Star,
  collabs: Users,
  gigs: Ticket,
  internships: Briefcase,
  mentorship: Heart,
  grants: Gem,
  contests: Award,
  brands: Building2,
};

export function OpportunitiesFilterPills() {
  const [active, setActive] = useState<OpportunityFilterId>("all");

  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Opportunity filters">
      {opportunityFilters.map((filter) => {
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
  );
}
