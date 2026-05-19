/** Demo-only: slugs that resolve to a full public profile layout. */
export const PUBLIC_PROFILE_SLUGS = ["harley-voss"] as const;

export type PublicProfileSlug = (typeof PUBLIC_PROFILE_SLUGS)[number];

export function isPublicProfileSlug(
  slug: string | undefined
): slug is PublicProfileSlug {
  return (
    slug !== undefined &&
    (PUBLIC_PROFILE_SLUGS as readonly string[]).includes(slug)
  );
}
