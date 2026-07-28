import { MobilePageChrome } from "@/components/layout/MobilePageChrome";
import { cn, widgetHoverMotion } from "@/lib/cn";
import { useSidebarPrefs, type SidebarBehavior } from "@/context/SidebarPrefsContext";

const behaviorChoices: Array<{
  id: SidebarBehavior;
  title: string;
  description: string;
}> = [
  {
    id: "toggle",
    title: "Toggle",
    description:
      "Sidebar stays collapsed or expanded until you change it with the sidebar button.",
  },
  {
    id: "hover",
    title: "Expand on hover",
    description:
      "Sidebar stays icon-only by default and expands when you move your cursor over it.",
  },
];

export function SettingsPage() {
  const { behavior, setBehavior, toggleExpanded, setToggleExpanded } = useSidebarPrefs();

  return (
    <div className="min-h-screen">
      <MobilePageChrome title="Settings" backTo="/profile" />
      <div className="px-4 pb-12 pt-4 sm:px-6 sm:pt-8 lg:px-10">
      <header className="mb-6 hidden max-w-3xl lg:block">
        <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Settings</h1>
        <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-mixr-muted">
          Personalize how your Mixr workspace behaves.
        </p>
      </header>

      <section
        className={cn(
          "max-w-3xl rounded-card border border-mixr-border bg-mixr-surface p-4 sm:p-5",
          widgetHoverMotion
        )}
        aria-labelledby="settings-sidebar-heading"
      >
        <h2
          id="settings-sidebar-heading"
          className="text-base font-semibold tracking-tight text-white"
        >
          Sidebar behavior
        </h2>
        <p className="mt-1 text-[12px] text-mixr-muted">
          Choose how the left navigation rail should open.
        </p>

        <div className="mt-4 space-y-2.5">
          {behaviorChoices.map((choice) => {
            const checked = behavior === choice.id;
            return (
              <label
                key={choice.id}
                className={cn(
                  "flex cursor-pointer items-start gap-3 rounded-lg border px-3 py-2.5 transition-colors",
                  checked
                    ? "border-mixr-accent/50 bg-mixr-accent/10"
                    : "border-mixr-border bg-black/20 hover:border-white/15"
                )}
              >
                <input
                  type="radio"
                  name="sidebar-behavior"
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[rgb(var(--mixr-accent-rgb))]"
                  checked={checked}
                  onChange={() => setBehavior(choice.id)}
                />
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold text-white">{choice.title}</span>
                  <span className="mt-0.5 block text-[11px] leading-snug text-mixr-muted">
                    {choice.description}
                  </span>
                </span>
              </label>
            );
          })}
        </div>

        {behavior === "toggle" ? (
          <div className="mt-4 flex items-center justify-between rounded-lg border border-mixr-border bg-black/20 px-3 py-2.5">
            <div>
              <p className="text-[13px] font-semibold text-white">Default toggle state</p>
              <p className="text-[11px] text-mixr-muted">
                Set whether the rail should be open or collapsed.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setToggleExpanded(!toggleExpanded)}
              className="rounded-lg border border-mixr-border px-3 py-1.5 text-[12px] font-medium text-neutral-200 transition hover:border-white/15 hover:bg-white/[0.05]"
            >
              {toggleExpanded ? "Expanded" : "Collapsed"}
            </button>
          </div>
        ) : null}
      </section>
      </div>
    </div>
  );
}

