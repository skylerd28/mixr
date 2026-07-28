import { OpportunitiesFilterPills } from "@/components/opportunities/OpportunitiesFilterPills";
import { OpportunitiesProfileBanner } from "@/components/opportunities/OpportunitiesProfileBanner";
import { OpportunitiesRightRail } from "@/components/opportunities/OpportunitiesRightRail";
import { OpportunitiesTopBar } from "@/components/opportunities/OpportunitiesTopBar";
import { OpportunityCard } from "@/components/opportunities/OpportunityCard";
import { recommendedOpportunities } from "@/components/opportunities/opportunitiesDemo";

export function OpportunitiesPage() {
  return (
    <div className="min-h-screen bg-mixr-bg">
      <OpportunitiesTopBar />
      <div className="mx-auto flex max-w-[1400px] flex-col gap-8 px-4 py-6 sm:px-6 lg:flex-row lg:items-start lg:gap-8 lg:px-8 lg:py-8">
        <div className="min-w-0 flex-1">
          <header className="mb-5 hidden lg:block">
            <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Opportunities
            </h1>
            <p className="mt-1 max-w-2xl text-[14px] leading-relaxed text-mixr-muted">
              Discover ways to grow your career and connect with the right people.
            </p>
          </header>

          <OpportunitiesFilterPills />

          <div className="mt-6">
            <OpportunitiesProfileBanner />
          </div>

          <section className="mt-8" aria-labelledby="opp-recommended-heading">
            <h2
              id="opp-recommended-heading"
              className="text-[17px] font-semibold tracking-tight text-white sm:text-lg"
            >
              Recommended for you
            </h2>
            <p className="mt-0.5 hidden text-[13px] text-mixr-muted lg:block">
              Opportunities matched to your profile and activity.
            </p>

            <ul className="mt-4 flex flex-col gap-4">
              {recommendedOpportunities.map((opportunity) => (
                <li key={opportunity.id}>
                  <OpportunityCard opportunity={opportunity} />
                </li>
              ))}
            </ul>

            <a
              href="#"
              className="mt-5 inline-block text-[13px] font-semibold text-mixr-accent transition hover:brightness-110"
            >
              View all opportunities
            </a>
          </section>
        </div>

        <aside className="shrink-0 lg:sticky lg:top-[4.25rem] lg:self-start">
          <OpportunitiesRightRail />
        </aside>
      </div>
    </div>
  );
}
