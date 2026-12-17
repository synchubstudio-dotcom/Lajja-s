import React from "react";
import { Star, ExternalLink, MapPin, MessageSquarePlus } from "lucide-react";
import { getGoogleReviews } from "@/lib/google-reviews";

function GoogleBadgeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-8.97Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.1.74-2.5 1.18-4.22 1.18-3.24 0-5.99-2.19-6.97-5.13H1.04v3.14C3.05 21.17 7.21 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.03 14.04A7.18 7.18 0 0 1 4.65 12c0-.71.13-1.4.38-2.04V6.82H1.04A11.97 11.97 0 0 0 0 12c0 1.93.46 3.76 1.04 5.18l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.83c1.8 0 3.41.62 4.68 1.84l3.51-3.51C18.07 1.19 15.3 0 12 0 7.21 0 3.05 2.83 1.04 6.82l3.99 3.14C6.01 7.02 8.76 4.83 12 4.83Z"
      />
    </svg>
  );
}

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
}

export async function GoogleReviewsSection() {
  const embedUrl = process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_EMBED_URL?.trim();
  const data = await getGoogleReviews();

  return (
    <section
      aria-labelledby="google-reviews-heading"
      className="border-t border-stone-200/80 bg-[#FAF7F2] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Rating Summary */}
        <div className="mb-10 flex flex-col justify-between gap-6 rounded-3xl border border-stone-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:p-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-bold text-stone-700">
              <GoogleBadgeIcon />
              <span>Google Customer Reviews</span>
            </div>

            <h2
              id="google-reviews-heading"
              className="font-serif text-2xl font-bold text-[#1f5a3d] sm:text-3xl"
            >
              What Our Customers Say on Google
            </h2>

            {data.rating !== null && data.userRatingCount !== null ? (
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <span className="font-serif text-3xl font-extrabold text-stone-800">
                  {data.rating.toFixed(1)}
                </span>
                <div
                  className="flex items-center gap-0.5"
                  aria-label={`Rated ${data.rating.toFixed(1)} out of 5 stars`}
                >
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.round(data.rating || 5)
                          ? "fill-[#FBBC05] text-[#FBBC05]"
                          : "fill-stone-200 text-stone-200"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-semibold text-stone-600 sm:text-sm">
                  Based on {data.userRatingCount} Google Reviews
                </span>
              </div>
            ) : (
              <p className="text-xs text-stone-600 sm:text-sm">
                Read genuine feedback from our customers or share your experience with {data.placeName} on Google.
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={data.googleMapsUri}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#1f5a3d] px-5 py-3 text-xs font-bold text-white shadow-xs transition-all hover:bg-[#174b36] sm:text-sm"
            >
              <MessageSquarePlus className="h-4 w-4 text-[#d7b16b]" />
              <span>View &amp; Write Google Review</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-80" />
            </a>
          </div>
        </div>

        {/* Option 1: External Google Reviews Embed Widget (if configured) */}
        {embedUrl ? (
          <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white p-2 shadow-xs">
            <iframe
              title="Customer Google Reviews"
              src={embedUrl}
              className="h-[520px] w-full border-0 rounded-2xl"
              loading="lazy"
            />
          </div>
        ) : data.reviews.length > 0 ? (
          /* Option 2: Live Google Places API Reviews */
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {data.reviews.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-6 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1f5a3d]/40 hover:shadow-card"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      {review.authorPhotoUrl ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={review.authorPhotoUrl}
                          alt={review.authorName}
                          referrerPolicy="no-referrer"
                          className="h-10 w-10 shrink-0 rounded-full object-cover border border-stone-200"
                        />
                      ) : (
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1f5a3d] text-xs font-bold text-white">
                          {getInitials(review.authorName)}
                        </div>
                      )}
                      <div>
                        {review.authorProfileUrl ? (
                          <a
                            href={review.authorProfileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-serif text-sm font-bold text-stone-800 hover:text-[#1f5a3d] hover:underline"
                          >
                            {review.authorName}
                          </a>
                        ) : (
                          <h3 className="font-serif text-sm font-bold text-stone-800">
                            {review.authorName}
                          </h3>
                        )}
                        <p className="text-[11px] text-stone-500">
                          {review.relativeTimeDescription}
                        </p>
                      </div>
                    </div>
                    <GoogleBadgeIcon />
                  </div>

                  <div className="mt-3 flex items-center gap-0.5">
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        className={`h-3.5 w-3.5 ${
                          idx < review.rating
                            ? "fill-[#FBBC05] text-[#FBBC05]"
                            : "fill-stone-200 text-stone-200"
                        }`}
                      />
                    ))}
                  </div>

                  {review.text && (
                    <p className="mt-3 text-xs leading-relaxed text-stone-700 sm:text-sm line-clamp-5">
                      &ldquo;{review.text}&rdquo;
                    </p>
                  )}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-3">
                  <span className="text-[11px] font-semibold text-stone-500">
                    Posted on Google
                  </span>
                  <a
                    href={data.googleMapsUri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#1f5a3d] hover:underline"
                  >
                    <span>Verify on Google</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* Clean Prompt Card when Google Places API / Place ID is not yet connected */
          <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-8 text-center space-y-3">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-stone-50 border border-stone-200">
              <MapPin className="h-5 w-5 text-[#1f5a3d]" />
            </div>
            <h3 className="font-serif text-lg font-bold text-stone-800">
              Google Business Reviews Ready to Connect
            </h3>
            <p className="mx-auto max-w-xl text-xs sm:text-sm text-stone-600">
              Connect your Google Place ID and API key in environment configuration (
              <code className="rounded bg-stone-100 px-1.5 py-0.5 text-xs">
                GOOGLE_PLACE_ID
              </code>{" "}
              and{" "}
              <code className="rounded bg-stone-100 px-1.5 py-0.5 text-xs">
                GOOGLE_PLACES_API_KEY
              </code>
              ) to display live customer reviews posted on your Google Business page.
            </p>
            <div className="pt-2">
              <a
                href={data.googleMapsUri}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#1f5a3d] px-5 py-2.5 text-xs font-bold text-[#1f5a3d] hover:bg-[#1f5a3d] hover:text-white transition-colors"
              >
                <span>Open Client Google Review Page</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
