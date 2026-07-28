import { Navigate, useParams } from "react-router-dom";
import { isPublicProfileSlug } from "@/data/publicProfileSlugs";
import { ProfileContent } from "@/components/profile/ProfileContent";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { getPublicProfile } from "@/components/profile/publicProfiles";
import { rgbForAccentSelection } from "@/components/profile/profileAccents";

/**
 * Viewing another member’s profile (read-only). Same layout as your profile
 * demo, without edit affordances — header uses Message / Bookmark instead.
 * Accent is scoped to this page so chrome (sidebar / bottom nav) stays yours.
 */
export function PublicProfilePage() {
  const { profileSlug } = useParams<{ profileSlug: string }>();

  if (!isPublicProfileSlug(profileSlug)) {
    return <Navigate to="/discover" replace />;
  }

  const profile = getPublicProfile(profileSlug);

  return (
    <div
      className="min-h-screen"
      style={
        profile
          ? { ["--mixr-accent-rgb" as string]: rgbForAccentSelection(profile.accent) }
          : undefined
      }
    >
      <ProfileHeader viewer="visitor" isEditView={false} profileSlug={profileSlug} />
      <ProfileContent viewer="visitor" isEditView={false} profileSlug={profileSlug} />
    </div>
  );
}
