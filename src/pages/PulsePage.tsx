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
      <div className="mx-auto flex max-w-[1400px] flex-col gap-8 px-4 py-6 sm:px-6 lg:flex-row lg:items-start lg:gap-8 lg:px-8 lg:py-8">
        <div className="min-w-0 flex-1">
          <header className="mb-5">
            <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              The Pulse
            </h1>
            <p className="mt-1 max-w-2xl text-[14px] leading-relaxed text-mixr-muted">
              Your source for industry news, trends, and opportunities shaping the future of
              music.
            </p>
          </header>

          <PulseFilterPills />

          <div className="mt-6">
            <PulseHeroSection />
          </div>

          <PulseDeepDives />
          <PulseEditorsPicks />
        </div>

        <aside className="shrink-0 lg:sticky lg:top-[4.25rem] lg:self-start">
          <PulseRightRail />
        </aside>
      </div>
    </div>
  );
}
