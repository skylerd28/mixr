import { hexToRgbTriplet, normalizeHex } from "@/lib/accentColorSpace";

export const PROFILE_ACCENTS = [
  { id: "purple", label: "Violet", rgb: "168 85 247" },
  { id: "yellow", label: "Sun", rgb: "234 179 8" },
  { id: "blue", label: "Ocean", rgb: "59 130 246" },
  { id: "orange", label: "Citrus", rgb: "249 115 22" },
] as const;

export type ProfileAccentId = (typeof PROFILE_ACCENTS)[number]["id"];

export const PROFILE_ACCENT_STORAGE_KEY = "mixr-profile-accent-id";

/** Stored in `PROFILE_ACCENT_STORAGE_KEY` when a custom hex accent is active. */
export const PROFILE_ACCENT_CUSTOM_MARKER = "custom";

export const PROFILE_CUSTOM_HEX_KEY = "mixr-profile-accent-custom-hex";

export type AccentSelection =
  | { kind: "preset"; id: ProfileAccentId }
  | { kind: "custom"; hex: string };

export function readStoredAccentSelection(): AccentSelection {
  if (typeof window === "undefined") {
    return { kind: "preset", id: "purple" };
  }
  const raw = localStorage.getItem(PROFILE_ACCENT_STORAGE_KEY);
  if (raw === PROFILE_ACCENT_CUSTOM_MARKER) {
    const storedHex = localStorage.getItem(PROFILE_CUSTOM_HEX_KEY);
    const hex = normalizeHex(storedHex) ?? "#a855f7";
    return { kind: "custom", hex };
  }
  const match = PROFILE_ACCENTS.find((a) => a.id === raw);
  return { kind: "preset", id: match?.id ?? "purple" };
}

export function persistAccentSelection(selection: AccentSelection): void {
  if (selection.kind === "preset") {
    localStorage.setItem(PROFILE_ACCENT_STORAGE_KEY, selection.id);
    localStorage.removeItem(PROFILE_CUSTOM_HEX_KEY);
  } else {
    const hex = normalizeHex(selection.hex) ?? "#a855f7";
    localStorage.setItem(PROFILE_ACCENT_STORAGE_KEY, PROFILE_ACCENT_CUSTOM_MARKER);
    localStorage.setItem(PROFILE_CUSTOM_HEX_KEY, hex);
  }
}

export function rgbForAccentId(id: string): string {
  const found = PROFILE_ACCENTS.find((a) => a.id === id);
  return found?.rgb ?? PROFILE_ACCENTS[0].rgb;
}

export function rgbForAccentSelection(selection: AccentSelection): string {
  if (selection.kind === "preset") return rgbForAccentId(selection.id);
  return hexToRgbTriplet(selection.hex);
}
