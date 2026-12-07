import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { getGoogleReviews, type GooglePlacesData } from "@/lib/google-reviews.functions";

/** Recover only a timed-out initial read; never block the page or invent ratings. */
export function useGoogleReviews(initial: GooglePlacesData | null) {
  const [lateData, setLateData] = useState<GooglePlacesData | null>(null);
  const fetchReviews = useServerFn(getGoogleReviews);
  useEffect(() => {
    if (initial) return;
    let active = true;
    void fetchReviews().then((data) => {
      if (active) setLateData(data);
    }).catch(() => { /* Missing reviews stay hidden. */ });
    return () => { active = false; };
  }, [initial, fetchReviews]);
  return initial ?? lateData;
}