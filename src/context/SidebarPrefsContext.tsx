import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type SidebarBehavior = "toggle" | "hover";

type SidebarPrefsContextValue = {
  behavior: SidebarBehavior;
  setBehavior: (next: SidebarBehavior) => void;
  toggleExpanded: boolean;
  setToggleExpanded: (next: boolean) => void;
};

const SIDEBAR_BEHAVIOR_KEY = "mixr.sidebar.behavior";
const SIDEBAR_TOGGLE_EXPANDED_KEY = "mixr.sidebar.toggleExpanded";

function readStoredBehavior(): SidebarBehavior {
  const raw = localStorage.getItem(SIDEBAR_BEHAVIOR_KEY);
  return raw === "hover" || raw === "toggle" ? raw : "toggle";
}

function readStoredToggleExpanded(): boolean {
  const raw = localStorage.getItem(SIDEBAR_TOGGLE_EXPANDED_KEY);
  if (raw === "false") return false;
  return true;
}

const SidebarPrefsContext = createContext<SidebarPrefsContextValue | null>(null);

export function SidebarPrefsProvider({ children }: { children: ReactNode }) {
  const [behavior, setBehavior] = useState<SidebarBehavior>(readStoredBehavior);
  const [toggleExpanded, setToggleExpanded] = useState<boolean>(readStoredToggleExpanded);

  useEffect(() => {
    localStorage.setItem(SIDEBAR_BEHAVIOR_KEY, behavior);
  }, [behavior]);

  useEffect(() => {
    localStorage.setItem(SIDEBAR_TOGGLE_EXPANDED_KEY, String(toggleExpanded));
  }, [toggleExpanded]);

  return (
    <SidebarPrefsContext.Provider
      value={{ behavior, setBehavior, toggleExpanded, setToggleExpanded }}
    >
      {children}
    </SidebarPrefsContext.Provider>
  );
}

export function useSidebarPrefs(): SidebarPrefsContextValue {
  const ctx = useContext(SidebarPrefsContext);
  if (!ctx) {
    throw new Error("useSidebarPrefs must be used within SidebarPrefsProvider");
  }
  return ctx;
}

