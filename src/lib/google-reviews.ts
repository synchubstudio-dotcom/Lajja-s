import { SITE_CONFIG } from "@/lib/constants";

export interface LiveGoogleReview {
  id: string;
  authorName: string;
  authorPhotoUrl?: string;
  authorProfileUrl?: string;
  rating: number;
  relativeTimeDescription: string;
  publishTime?: string;
  text: string;
}

export interface GooglePlaceReviewsResult {
  configured: boolean;
  placeName: string;
  rating: number | null;
  userRatingCount: number | null;
  googleMapsUri: string;
  reviews: LiveGoogleReview[];
  error?: string;
}

interface PlacesV1Review {
  name?: string;
  relativePublishTimeDescription?: string;
  publishTime?: string;
  rating?: number;
  text?: { text?: string };
  originalText?: { text?: string };
  authorAttribution?: {
    displayName?: string;
    uri?: string;
    photoUri?: string;
  };
}

interface PlacesV1Response {
  displayName?: { text?: string };
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: PlacesV1Review[];
}

export async function getGoogleReviews(): Promise<GooglePlaceReviewsResult> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim();
  const placeId = process.env.GOOGLE_PLACE_ID?.trim();
  const fallbackMapsUrl =
    process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_URL?.trim() ||
    SITE_CONFIG.contact.googleMapsUrl;

  if (!apiKey || !placeId) {
    return {
      configured: false,
      placeName: SITE_CONFIG.name,
      rating: null,
      userRatingCount: null,
      googleMapsUri: fallbackMapsUrl,
      reviews: [],
    };
  }

  try {
    const endpoint = `https://places.googleapis.com/v1/places/${encodeURIComponent(
      placeId
    )}`;
    const response = await fetch(endpoint, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask":
          "displayName,rating,userRatingCount,googleMapsUri,reviews",
      },
      // Revalidate hourly so reviews stay fresh without slowing down page loads
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      const errBody = await response.text().catch(() => "");
      console.error(
        `Google Places API returned ${response.status}:`,
        errBody
      );
      return {
        configured: true,
        placeName: SITE_CONFIG.name,
        rating: null,
        userRatingCount: null,
        googleMapsUri: fallbackMapsUrl,
        reviews: [],
        error: `Google Places API error (${response.status})`,
      };
    }

    const data = (await response.json()) as PlacesV1Response;
    const reviews: LiveGoogleReview[] = (data.reviews || []).map(
      (rev, index) => ({
        id: rev.name || `google-review-${index}`,
        authorName: rev.authorAttribution?.displayName || "Google User",
        authorPhotoUrl: rev.authorAttribution?.photoUri,
        authorProfileUrl: rev.authorAttribution?.uri,
        rating: typeof rev.rating === "number" ? rev.rating : 5,
        relativeTimeDescription:
          rev.relativePublishTimeDescription || "Verified Google Review",
        publishTime: rev.publishTime,
        text: rev.text?.text || rev.originalText?.text || "",
      })
    );

    return {
      configured: true,
      placeName: data.displayName?.text || SITE_CONFIG.name,
      rating: typeof data.rating === "number" ? data.rating : null,
      userRatingCount:
        typeof data.userRatingCount === "number" ? data.userRatingCount : null,
      googleMapsUri: data.googleMapsUri || fallbackMapsUrl,
      reviews,
    };
  } catch (error) {
    console.error("Failed to fetch Google Reviews:", error);
    return {
      configured: true,
      placeName: SITE_CONFIG.name,
      rating: null,
      userRatingCount: null,
      googleMapsUri: fallbackMapsUrl,
      reviews: [],
      error: "Unable to load Google Reviews at this moment.",
    };
  }
}
