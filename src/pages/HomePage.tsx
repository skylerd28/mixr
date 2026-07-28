import { HomeFeedColumn } from "@/components/home/HomeFeedColumn";
import { HomeRightRail } from "@/components/home/HomeRightRail";
import { HomeTopBar } from "@/components/home/HomeTopBar";

/**
 * Home feed layout (static demo). Wire search, composer, and actions to real
 * services when the backend is available.
 */
export function HomePage() {
  return (
    <div className="min-h-screen bg-mixr-bg">
      <HomeTopBar />
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-5 py-4 sm:px-6 lg:flex-row lg:items-start lg:gap-8 lg:px-8 lg:py-8">
        <HomeFeedColumn />
        <aside className="shrink-0 lg:sticky lg:top-[4.25rem] lg:self-start">
          <HomeRightRail />
        </aside>
      </div>
    </div>
  );
}
