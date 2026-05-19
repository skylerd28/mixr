import { Navigate, useParams } from "react-router-dom";
import { isPublicProfileSlug } from "@/data/publicProfileSlugs";
import { ProfileContent } from "@/components/profile/ProfileContent";
import { ProfileHeader } from "@/components/profile/ProfileHeader";

/**
 * Viewing another member’s profile (read-only). Same layout as your profile
 * demo, without edit affordances — header uses Message / Bookmark instead.
 */
export function PublicProfilePage() {
  const { profileSlug } = useParams<{ profileSlug: string }>();

  if (!isPublicProfileSlug(profileSlug)) {
    return <Navigate to="/discover" replace />;
  }

  return (
    <div className="min-h-screen">
      <ProfileHeader viewer="visitor" isEditView={false} />
      <ProfileContent viewer="visitor" isEditView={false} />
    </div>
  );
}
