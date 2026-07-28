import type { ReactNode } from "react";
import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Bookmark,
  Newspaper,
  House,
  MessageSquare,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Star,
  UserRound,
  Users,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { useSidebarPrefs } from "@/context/SidebarPrefsContext";
import mixrLogo from "@brand/Mixr Icon White.png";

function NavRule() {
  return (
    <div
      className="my-2.5 h-px w-[75%] shrink-0 self-center bg-mixr-sidebar-divider"
      role="presentation"
      aria-hidden
    />
  );
}

const itemBase =
  "group flex w-full items-center rounded-lg py-2.5 text-left text-[13px] font-medium leading-snug tracking-tight transition-colors";

function navLinkClass({
  isActive,
  isExpanded,
}: {
  isActive: boolean;
  isExpanded: boolean;
}) {
  return cn(
    itemBase,
    isExpanded ? "gap-2.5 px-2.5 justify-start" : "justify-center px-2",
    isActive
      ? "bg-mixr-accent/15 text-white shadow-sm shadow-black/20"
      : "text-mixr-nav-muted hover:bg-white/[0.035] hover:text-neutral-100"
  );
}

function NavIcon({
  isActive,
  children,
}: {
  isActive: boolean;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "flex h-5 w-5 shrink-0 items-center justify-center [&>svg]:h-5 [&>svg]:w-5",
        isActive
          ? "text-mixr-accent"
          : "text-neutral-500 group-hover:text-neutral-300"
      )}
    >
      {children}
    </span>
  );
}

export function Sidebar() {
  const { pathname } = useLocation();
  const profileNavActive =
    pathname === "/profile" || pathname === "/edit";
  const { behavior, toggleExpanded, setToggleExpanded } = useSidebarPrefs();
  const [hoverExpanded, setHoverExpanded] = useState(false);
  const isExpanded = behavior === "toggle" ? toggleExpanded : hoverExpanded;
  const showLabels = isExpanded;
  const isHoverMode = behavior === "hover";

  return (
    <aside
      className={cn(
        "sticky top-0 hidden h-[100dvh] shrink-0 lg:block",
        isHoverMode ? "z-[90]" : "z-0",
        isHoverMode ? "w-[74px] overflow-visible" : "transition-[width] duration-200",
        !isHoverMode && (isExpanded ? "w-[200px]" : "w-[74px]")
      )}
      aria-label="Main navigation"
    >
      <div
        className={cn(
          "flex h-full flex-col border-r border-solid border-mixr-border bg-mixr-surface pb-3 pt-6 transition-[width,padding,box-shadow] duration-200",
          isExpanded ? "w-[200px] px-2.5" : "w-[74px] px-2",
          isHoverMode ? "absolute inset-y-0 left-0 z-[100]" : "",
          isHoverMode && isExpanded ? "shadow-xl shadow-black/40" : ""
        )}
        onMouseEnter={isHoverMode ? () => setHoverExpanded(true) : undefined}
        onMouseLeave={isHoverMode ? () => setHoverExpanded(false) : undefined}
      >
      <div className="mb-4 flex justify-center">
        <Link
          to="/home"
          className="flex items-center justify-center outline-none ring-offset-2 ring-offset-mixr-surface focus-visible:rounded-lg focus-visible:ring-2 focus-visible:ring-mixr-accent"
        >
          <img
            src={mixrLogo}
            alt="Mixr"
            width={48}
            height={48}
            className="h-11 w-11 object-contain"
          />
        </Link>
      </div>

      <nav
        className="flex min-h-0 flex-1 flex-col overflow-y-auto overflow-x-hidden pb-2"
        aria-label="Application"
      >
        <div className="flex flex-col gap-1">
          <NavLink
            to="/home"
            className={({ isActive }) => navLinkClass({ isActive, isExpanded: showLabels })}
            title="Home"
            aria-label="Home"
          >
            {({ isActive }) => (
              <>
                <NavIcon isActive={isActive}>
                  <House strokeWidth={1.75} aria-hidden />
                </NavIcon>
                {showLabels ? "Home" : null}
              </>
            )}
          </NavLink>
          <NavLink
            to="/discover"
            className={({ isActive }) => navLinkClass({ isActive, isExpanded: showLabels })}
            title="Discover"
            aria-label="Discover"
          >
            {({ isActive }) => (
              <>
                <NavIcon isActive={isActive}>
                  <Users strokeWidth={1.75} aria-hidden />
                </NavIcon>
                {showLabels ? "Discover" : null}
              </>
            )}
          </NavLink>
          <NavLink
            to="/messages"
            className={({ isActive }) => navLinkClass({ isActive, isExpanded: showLabels })}
            title="Messages"
            aria-label="Messages"
          >
            {({ isActive }) => (
              <>
                <NavIcon isActive={isActive}>
                  <MessageSquare strokeWidth={1.75} aria-hidden />
                </NavIcon>
                {showLabels ? <span className="min-w-0 flex-1">Messages</span> : null}
                {showLabels ? (
                  <span className="flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-mixr-accent px-1.5 text-[11px] font-bold leading-none text-white">
                    3
                  </span>
                ) : null}
              </>
            )}
          </NavLink>
          <NavLink
            to="/profile"
            end
            className={({ isActive }) =>
              navLinkClass({
                isActive: isActive || profileNavActive,
                isExpanded: showLabels,
              })
            }
            title="My Profile"
            aria-label="My Profile"
          >
            {({ isActive }) => (
              <>
                <NavIcon isActive={isActive || profileNavActive}>
                  <UserRound strokeWidth={1.75} aria-hidden />
                </NavIcon>
                {showLabels ? "My Profile" : null}
              </>
            )}
          </NavLink>
        </div>

        <NavRule />

        <div className="flex flex-col gap-1">
          <NavLink
            to="/opportunities"
            className={({ isActive }) => navLinkClass({ isActive, isExpanded: showLabels })}
            title="Opportunities"
            aria-label="Opportunities"
          >
            {({ isActive }) => (
              <>
                <NavIcon isActive={isActive}>
                  <Star strokeWidth={1.75} aria-hidden />
                </NavIcon>
                {showLabels ? "Opportunities" : null}
              </>
            )}
          </NavLink>
          <NavLink
            to="/analytics"
            className={({ isActive }) => navLinkClass({ isActive, isExpanded: showLabels })}
            title="The Pulse"
            aria-label="The Pulse"
          >
            {({ isActive }) => (
              <>
                <NavIcon isActive={isActive}>
                  <Newspaper strokeWidth={1.75} aria-hidden />
                </NavIcon>
                {showLabels ? "The Pulse" : null}
              </>
            )}
          </NavLink>
        </div>

        <NavRule />

        <div className="flex flex-col gap-1">
          <NavLink
            to="/saved"
            className={({ isActive }) => navLinkClass({ isActive, isExpanded: showLabels })}
            title="Saved"
            aria-label="Saved"
          >
            {({ isActive }) => (
              <>
                <NavIcon isActive={isActive}>
                  <Bookmark strokeWidth={1.75} aria-hidden />
                </NavIcon>
                {showLabels ? "Saved" : null}
              </>
            )}
          </NavLink>
        </div>

      </nav>

      <div className="mt-auto shrink-0 border-t border-mixr-sidebar-divider pt-3">
        {showLabels ? (
          <div
            className={navLinkClass({
              isActive: pathname === "/settings",
              isExpanded: true,
            })}
          >
            <Link
              to="/settings"
              className="flex min-w-0 flex-1 items-center gap-2.5"
              title="Settings"
              aria-label="Settings"
            >
              <NavIcon isActive={pathname === "/settings"}>
                <Settings strokeWidth={1.75} aria-hidden />
              </NavIcon>
              Settings
            </Link>
            {behavior === "toggle" ? (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setToggleExpanded(!toggleExpanded);
                }}
                className="rounded-md p-1.5 text-mixr-nav-muted transition hover:bg-white/[0.06] hover:text-white"
                aria-label={toggleExpanded ? "Collapse sidebar" : "Expand sidebar"}
                title={toggleExpanded ? "Collapse sidebar" : "Expand sidebar"}
              >
                {toggleExpanded ? (
                  <PanelLeftClose className="h-4 w-4" aria-hidden />
                ) : (
                  <PanelLeftOpen className="h-4 w-4" aria-hidden />
                )}
              </button>
            ) : null}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-1">
            {behavior === "toggle" ? (
              <button
                type="button"
                onClick={() => setToggleExpanded(!toggleExpanded)}
                className="rounded-lg p-2 text-mixr-nav-muted transition hover:bg-white/[0.035] hover:text-neutral-100"
                aria-label={toggleExpanded ? "Collapse sidebar" : "Expand sidebar"}
                title={toggleExpanded ? "Collapse sidebar" : "Expand sidebar"}
              >
                {toggleExpanded ? (
                  <PanelLeftClose className="h-5 w-5" aria-hidden />
                ) : (
                  <PanelLeftOpen className="h-5 w-5" aria-hidden />
                )}
              </button>
            ) : null}
            <Link
              to="/settings"
              className={cn(
                "rounded-lg p-2 transition",
                pathname === "/settings"
                  ? "bg-mixr-accent/15 text-mixr-accent shadow-sm shadow-black/20"
                  : "text-mixr-nav-muted hover:bg-white/[0.035] hover:text-neutral-100"
              )}
              title="Settings"
              aria-label="Settings"
            >
              <Settings className="h-5 w-5" strokeWidth={1.75} aria-hidden />
            </Link>
          </div>
        )}
      </div>
      </div>
    </aside>
  );
}
