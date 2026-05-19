import { useLocation } from "react-router-dom";
import { useProfileAccent } from "@/context/ProfileAccentContext";
import { AccentPalette } from "@/components/profile/AccentPalette";
import { ProfileContent } from "@/components/profile/ProfileContent";
import { ProfileHeader } from "@/components/profile/ProfileHeader";

export function ProfilePage() {
  const { pathname } = useLocation();
  const isEditView = pathname === "/edit";
  const { accentSelection, setPresetAccent, setCustomAccent } = useProfileAccent();

  return (
    <div className="min-h-screen">
      {isEditView ? (
        <AccentPalette
          accentSelection={accentSelection}
          onPresetSelect={setPresetAccent}
          onCustomAccentChange={setCustomAccent}
        />
      ) : null}
      <ProfileHeader viewer="owner" isEditView={isEditView} />
      <ProfileContent viewer="owner" isEditView={isEditView} />
    </div>
  );
}
