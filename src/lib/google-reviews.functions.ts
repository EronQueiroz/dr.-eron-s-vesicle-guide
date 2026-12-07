import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";

export type GoogleReview = {
  authorName: string;
  text: string;
  rating: number;
  relativePublishTimeDescription: string;
};

export type GooglePlacesData = {
  rating: number | null;
  userRatingCount: number | null;
  reviews: GoogleReview[];
};

export const getGoogleReviews = createServerFn({ method: "GET" }).handler(
  async (): Promise<GooglePlacesData> => {
    const { readGoogleReviews } = await import("./google-reviews.server");
    const pending = readGoogleReviews();
    const request = getRequest() as Request & { waitUntil?: (work: Promise<unknown>) => void };
    request.waitUntil?.(pending.catch(() => undefined));
    return pending;
  },
);