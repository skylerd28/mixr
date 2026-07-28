import { NavLink, useLocation } from "react-router-dom";
import { House, MessageSquare, Newspaper, Plus, UserRound, Users } from "lucide-react";
import { cn } from "@/lib/cn";

type NavItem = {
  to: string;
  label: string;
  icon: typeof House;
  end?: boolean;
  badge?: number;
  center?: boolean;
};

/** Home sits in the center; Pulse anchors the left edge. */
const navItems: NavItem[] = [
  { to: "/analytics", label: "Pulse", icon: Newspaper },
  { to: "/discover", label: "Discover", icon: Users },
  { to: "/home", label: "Home", icon: House, end: true, center: true },
  { to: "/messages", label: "Messages", icon: MessageSquare, badge: 3 },
  { to: "/profile", label: "Profile", icon: UserRound, end: true },
];

const glassShell = cn(
  "border border-white/[0.12] bg-white/[0.07]",
  "shadow-[0_8px_32px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)]",
  "backdrop-blur-2xl backdrop-saturate-150 supports-[backdrop-filter]:bg-white/[0.05]"
);

function isProfileActive(pathname: string) {
  return pathname === "/profile" || pathname === "/edit";
}

function isItemActive(pathname: string, to: string, end?: boolean) {
  if (to === "/profile") return isProfileActive(pathname);
  if (end) return pathname === to;
  return pathname === to || pathname.startsWith(`${to}/`);
}

const navIconActive = cn(
  "bg-mixr-accent text-white",
  "shadow-[0_4px_16px_rgba(var(--mixr-accent-rgb),0.45)]"
);

const navIconIdle = "text-white/50 group-hover:text-white/80";

const navLabelActive = "text-mixr-accent";
const navLabelIdle = "text-white/45";

function getAccentAction(pathname: string): { label: string } | null {
  if (pathname === "/home") return { label: "Create post" };
  return null;
}

function MobileAccentButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      className={cn(
        "flex h-[3.75rem] w-[3.75rem] shrink-0 items-center justify-center rounded-full transition-all duration-200",
        "border border-white/20 bg-mixr-accent text-white",
        "shadow-[0_8px_28px_rgba(var(--mixr-accent-rgb),0.55),inset_0_1px_0_rgba(255,255,255,0.25)]",
        "hover:brightness-110 active:scale-95"
      )}
      aria-label={label}
    >
      <Plus className="h-6 w-6 text-white" strokeWidth={2.5} aria-hidden />
    </button>
  );
}

export function BottomNav() {
  const { pathname } = useLocation();
  const accentAction = getAccentAction(pathname);

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
      aria-hidden={false}
    >
      <div
        className={cn(
          "pointer-events-auto mx-auto flex items-center gap-2.5",
          accentAction ? "max-w-[26.5rem]" : "max-w-[22rem] justify-center"
        )}
      >
        <nav
          className={cn(
            "flex h-[3.75rem] min-w-0 flex-1 items-center justify-between gap-0.5 rounded-full px-2",
            !accentAction && "max-w-[22rem]",
            glassShell
          )}
          aria-label="Main navigation"
        >
          {navItems.map(({ to, label, icon: Icon, end, badge, center }) => {
            const active = isItemActive(pathname, to, end);

            return (
              <NavLink
                key={to}
                to={to}
                end={end}
                className="group relative flex flex-1 flex-col items-center justify-center py-1"
                aria-label={badge ? `${label}, ${badge} unread` : label}
                aria-current={active ? "page" : undefined}
              >
                <span
                  className={cn(
                    "relative flex items-center justify-center rounded-full transition-all duration-200",
                    center ? "h-11 w-11" : "h-9 w-9",
                    active ? navIconActive : navIconIdle
                  )}
                >
                  <Icon
                    className={center ? "h-5 w-5" : "h-[21px] w-[21px]"}
                    strokeWidth={active ? 2.5 : center ? 2 : 1.75}
                    aria-hidden
                  />
                  {badge ? (
                    <span
                      className={cn(
                        "absolute -right-1 -top-0.5 flex h-[15px] min-w-[15px] items-center justify-center rounded-full px-1 text-[8px] font-bold leading-none text-white ring-2 ring-black/40",
                        active ? "bg-white text-mixr-accent" : "bg-mixr-accent"
                      )}
                    >
                      {badge}
                    </span>
                  ) : null}
                </span>
                <span
                  className={cn(
                    "mt-0.5 max-w-full truncate text-[9px] font-semibold leading-none tracking-wide",
                    active ? navLabelActive : navLabelIdle
                  )}
                >
                  {label}
                </span>
              </NavLink>
            );
          })}
        </nav>

        {accentAction ? <MobileAccentButton label={accentAction.label} /> : null}
      </div>
    </div>
  );
}
