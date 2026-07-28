import { PulseDeepDives } from "@/components/pulse/PulseDeepDives";
import { PulseEditorsPicks } from "@/components/pulse/PulseEditorsPicks";
import { PulseFilterPills } from "@/components/pulse/PulseFilterPills";
import { PulseHeroSection } from "@/components/pulse/PulseHeroSection";
import { PulseRightRail } from "@/components/pulse/PulseRightRail";
import { PulseTopBar } from "@/components/pulse/PulseTopBar";

export function PulsePage() {
  return (
    <div className="min-h-screen bg-mixr-bg">
      <PulseTopBar />
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-5 py-4 sm:px-6 lg:flex-row lg:items-start lg:gap-8 lg:px-8 lg:py-8">
        <div className="min-w-0 flex-1">
          <header className="mb-3 hidden lg:mb-5 lg:block">
            <h1 className="text-xl font-semibold tracking-tight text-white lg:text-3xl">
              The Pulse
            </h1>
            <p className="mt-1 hidden max-w-2xl text-[14px] leading-relaxed text-mixr-muted lg:block">
              Your source for industry news, trends, and opportunities shaping the future of
              music.
            </p>
          </header>

          <PulseFilterPills />

          <div className="lg:mt-6">
            <PulseHeroSection />
          </div>

          <PulseDeepDives />
          <PulseEditorsPicks />
        </div>

        <aside className="hidden shrink-0 lg:block lg:sticky lg:top-[4.25rem] lg:self-start">
          <PulseRightRail />
        </aside>
      </div>
    </div>
  );
}
