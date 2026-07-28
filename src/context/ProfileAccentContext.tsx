import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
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

function applyAccentToDocument(selection: AccentSelection) {
  document.documentElement.style.setProperty(
    "--mixr-accent-rgb",
    rgbForAccentSelection(selection)
  );
}

export function ProfileAccentProvider({ children }: { children: ReactNode }) {
  const [accentSelection, setAccentSelection] = useState<AccentSelection>(
    readStoredAccentSelection
  );

  useLayoutEffect(() => {
    applyAccentToDocument(accentSelection);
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
      <div className="flex min-h-screen bg-mixr-bg">{children}</div>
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
