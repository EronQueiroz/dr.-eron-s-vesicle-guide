import type { GooglePlacesData } from "./google-reviews.functions";

export const REVIEWS_WAIT_MS = 300;

/** Only the initial read has a deadline; a late result is fetched after hydration. */
export async function reviewsWithinDeadline(
  load: () => Promise<GooglePlacesData | null>,
): Promise<GooglePlacesData | null> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      load().catch(() => null),
      new Promise<null>((resolve) => {
        timer = setTimeout(() => resolve(null), REVIEWS_WAIT_MS);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}