import { useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { cn } from "@/lib/cn";
import { AppMainRefContext } from "@/context/AppMainContext";
import { ProfileAccentProvider } from "@/context/ProfileAccentContext";
import { SidebarPrefsProvider } from "@/context/SidebarPrefsContext";
import { Sidebar } from "./Sidebar";

export function AppShell() {
  const mainRef = useRef<HTMLElement | null>(null);
  const { pathname } = useLocation();
  const isMessages = pathname === "/messages";

  return (
    <ProfileAccentProvider>
      <SidebarPrefsProvider>
        <Sidebar />
        <AppMainRefContext.Provider value={mainRef}>
          <main
            ref={mainRef}
            id="mixr-app-main"
            className={cn(
              "min-w-0 flex-1 overflow-x-hidden",
              isMessages && "bg-mixr-off-black"
            )}
          >
            <Outlet />
          </main>
        </AppMainRefContext.Provider>
      </SidebarPrefsProvider>
    </ProfileAccentProvider>
  );
}
