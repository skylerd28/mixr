import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { ProfileAccentId } from "@/components/profile/profileAccents";
import {
  persistAccentSelection,
  readStoredAccentSelection,
  rgbForAccentSelection,
  type AccentSelection,
} from "@/components/profile/profileAccents";
import { normalizeHex } from "@/lib/accentColorSpace";

type ProfileAccentContextValue = {
  accentSelection: AccentSelection;
  setPresetAccent: (id: ProfileAccentId) => void;
  setCustomAccent: (hex: string) => void;
};

const ProfileAccentContext = createContext<ProfileAccentContextValue | null>(
  null
);

export function ProfileAccentProvider({ children }: { children: ReactNode }) {
  const shellRef = useRef<HTMLDivElement>(null);
  const [accentSelection, setAccentSelection] = useState<AccentSelection>(
    readStoredAccentSelection
  );

  useLayoutEffect(() => {
    const el = shellRef.current;
    if (!el) return;
    el.style.setProperty(
      "--mixr-accent-rgb",
      rgbForAccentSelection(accentSelection)
    );
  }, [accentSelection]);

  useEffect(() => {
    persistAccentSelection(accentSelection);
  }, [accentSelection]);

  const setPresetAccent = (id: ProfileAccentId) => {
    setAccentSelection({ kind: "preset", id });
  };

  const setCustomAccent = (hex: string) => {
    const n = normalizeHex(hex);
    if (n) setAccentSelection({ kind: "custom", hex: n });
  };

  return (
    <ProfileAccentContext.Provider
      value={{
        accentSelection,
        setPresetAccent,
        setCustomAccent,
      }}
    >
      <div ref={shellRef} className="flex min-h-screen bg-mixr-bg">
        {children}
      </div>
    </ProfileAccentContext.Provider>
  );
}

export function useProfileAccent(): ProfileAccentContextValue {
  const ctx = useContext(ProfileAccentContext);
  if (!ctx) {
    throw new Error("useProfileAccent must be used within ProfileAccentProvider");
  }
  return ctx;
}
