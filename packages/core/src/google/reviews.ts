import type { GoogleReview, GoogleStarRatingEnum, RawGoogleReview, RawReviewV1alpha } from "./client";

const STARS: Record<GoogleStarRatingEnum, number | null> = {
  STAR_RATING_UNSPECIFIED: null,
  ONE: 1,
  TWO: 2,
  THREE: 3,
  FOUR: 4,
  FIVE: 5,
};

/** v4 StarRating enum -> 1..5, or null for STAR_RATING_UNSPECIFIED, missing or unknown values. */
export function mapStarRating(value: string | undefined | null): number | null {
  if (!value) return null;
  return (STARS as Record<string, number | null>)[value] ?? null;
}

export function mapReview(raw: RawGoogleReview): GoogleReview {
  const { starRating, ...rest } = raw;
  return { ...rest, starRating: mapStarRating(starRating) };
}

/**
 * Reviews API v1alpha -> our `GoogleReview`. We keep the v4.9 style name (`accounts/{a}/locations/{l}/reviews/{r}`): it is the
 * stored key of every review, Pub/Sub names are matched on it, and Google says the location and review ids did not change
 * (https://developers.google.com/my-business/content/reviews-migration). v1alpha has no isAnonymous, so a reviewer without a
 * name, or with Google's placeholder name, counts as anonymous.
 */
export function mapReviewV1alpha(raw: RawReviewV1alpha, accountName: string): GoogleReview {
  const { name, starRating, reviewer, ...rest } = raw;
  const displayName = reviewer?.displayName?.trim();
  return {
    ...rest,
    name: `${accountName}/${name}`,
    starRating: Number.isInteger(starRating) && starRating! >= 1 && starRating! <= 5 ? starRating! : null,
    reviewer: {
      ...(displayName ? { displayName } : {}),
      ...(reviewer?.profilePhotoUri ? { profilePhotoUrl: reviewer.profilePhotoUri } : {}),
      isAnonymous: !displayName || displayName.toLowerCase() === "a google user",
    },
  };
}

/** Our stored review name -> the name the Reviews API v1alpha uses (`locations/{l}/reviews/{r}`), or null when it is not a review name. */
export function reviewNameV1alpha(name: string): string | null {
  const p = parseReviewName(name);
  return p && `${p.locationName}/reviews/${p.reviewId}`;
}

/** `accounts/{a}/locations/{l}/reviews/{r}` -> parts, or null when it is not a review name. */
export function parseReviewName(
  name: string,
): { accountName: string; locationName: string; reviewId: string } | null {
  const m = /^(accounts\/[^/]+)\/(locations\/[^/]+)\/reviews\/([^/]+)$/.exec(name);
  return m && !name.includes("..")
    ? { accountName: m[1]!, locationName: m[2]!, reviewId: m[3]! }
    : null;
}
