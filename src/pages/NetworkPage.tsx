import { DiscoverFilterPills } from "@/components/discover/DiscoverFilterPills";
import { DiscoverPeopleToKnow } from "@/components/discover/DiscoverPeopleToKnow";
import { DiscoverRightRail } from "@/components/discover/DiscoverRightRail";
import { DiscoverSectionHeader } from "@/components/discover/DiscoverSectionHeader";
import { DiscoverSpotlight } from "@/components/discover/DiscoverSpotlight";
import { DiscoverTopBar } from "@/components/discover/DiscoverTopBar";
import { DiscoverTrending } from "@/components/discover/DiscoverTrending";

export function NetworkPage() {
  return (
    <div className="min-h-screen bg-mixr-bg">
      <DiscoverTopBar />
      <div className="mx-auto flex max-w-[1400px] flex-col gap-8 px-4 py-6 sm:px-6 lg:flex-row lg:items-start lg:gap-8 lg:px-8 lg:py-8">
        <div className="min-w-0 flex-1">
          <header className="mb-5">
            <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Discover
            </h1>
            <p className="mt-1 max-w-2xl text-[14px] leading-relaxed text-mixr-muted">
              Explore artists, producers, labels, opportunities, and more.
            </p>
          </header>

          <DiscoverFilterPills />

          <section className="mt-8" aria-labelledby="discover-trending-heading">
            <DiscoverSectionHeader
              title="Trending on MIXR"
              description="What's hot in the community right now."
              className="mb-4"
            />
            <DiscoverTrending />
          </section>

          <section className="mt-10" aria-labelledby="discover-spotlight-heading">
            <DiscoverSectionHeader
              title="Spotlight"
              description="Profiles, releases, and opportunities we think you'll love."
              className="mb-4"
            />
            <DiscoverSpotlight />
          </section>

          <section className="mt-10" aria-labelledby="discover-people-heading">
            <DiscoverSectionHeader
              title="People to know"
              description="Curated suggestions based on your network and activity."
              className="mb-4"
            />
            <DiscoverPeopleToKnow />
          </section>
        </div>

        <aside className="shrink-0 lg:sticky lg:top-[4.25rem] lg:self-start">
          <DiscoverRightRail />
        </aside>
      </div>
    </div>
  );
}
