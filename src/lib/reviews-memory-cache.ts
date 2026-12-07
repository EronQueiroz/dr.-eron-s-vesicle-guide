import type { GooglePlacesData } from "./google-reviews.functions";

export const REVIEWS_CACHE_TTL_MS = 24 * 60 * 60 * 1000;
const FAILURE_RETRY_MS = 30_000;

/** Instantiate only in the server handler's module; concurrent reads share one refresh. */
export function createReviewsMemoryCache() {
  let cached: GooglePlacesData | null = null;
  let expiresAt = 0;
  let pending: Promise<GooglePlacesData> | undefined;

  return (load: () => Promise<{ data: GooglePlacesData; expiresAt: number }>, now = Date.now()) => {
    if (cached && now < expiresAt) return Promise.resolve(cached);
    if (pending) return pending;
    pending = load()
      .then(({ data, expiresAt: sourceExpiry }) => {
        cached = data;
        expiresAt = (
          data.rating != null && data.userRatingCount != null
            ? Math.min(sourceExpiry, Date.now() + REVIEWS_CACHE_TTL_MS)
            : Date.now() + FAILURE_RETRY_MS
        );
        return data;
      })
      .finally(() => { pending = undefined; });
    return pending;
  };
}