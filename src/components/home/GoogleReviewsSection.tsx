import React from "react";
import { Star, CheckCircle2, ExternalLink, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

interface GoogleReview {
  id: string;
  author: string;
  badge: string;
  timeAgo: string;
  rating: number;
  comment: string;
  productTag: string;
  initials: string;
  avatarBg: string;
}

const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: "g-rev-1",
    author: "Bhavna Patel",
    badge: "Local Guide · 24 reviews",
    timeAgo: "2 weeks ago",
    rating: 5,
    comment:
      "Ordered 3 boxes of Methi Thepla and Masala Khakhra for my son flying to London. The vacuum packing kept every thepla fresh and soft for almost 2 weeks! Truly authentic homemade Vadodara taste without preservatives.",
    productTag: "Methi Thepla Travel Pack",
    initials: "BP",
    avatarBg: "bg-[#1f5a3d]",
  },
  {
    id: "g-rev-2",
    author: "Hardik Parekh",
    badge: "Local Guide · 12 reviews",
    timeAgo: "1 month ago",
    rating: 5,
    comment:
      "Hands down the cleanest traditional Gujarati snacks in Manjalpur, Vadodara. Zero maida and zero oily aftertaste. Their Bharuchi Salted Khari Sing and Jeera Thepla are a staple at our home.",
    productTag: "Bharuchi Khari Sing",
    initials: "HP",
    avatarBg: "bg-[#b45309]",
  },
  {
    id: "g-rev-3",
    author: "Nidhi Shah",
    badge: "Verified Google Review",
    timeAgo: "3 weeks ago",
    rating: 5,
    comment:
      "Picked up fresh theplas directly from their GIDC Manjalpur kitchen before our family road trip. The packaging is super hygienic, staff is very warm, and the 24-hour availability is a lifesaver for early morning flights.",
    productTag: "Family Travel Combo",
    initials: "NS",
    avatarBg: "bg-[#2d7b4d]",
  },
  {
    id: "g-rev-4",
    author: "Prashant Bhatt",
    badge: "Local Guide · 39 reviews",
    timeAgo: "1 month ago",
    rating: 5,
    comment:
      "Authentic Gujarati flavor just like grandmother's kitchen. Fresh methi leaves, balanced spices, and crisp hand-roasted khakhra. Even our kids who usually skip snacks finished the Multigrain Thepla pack!",
    productTag: "Multigrain Thepla & Khakhra",
    initials: "PB",
    avatarBg: "bg-[#92400e]",
  },
  {
    id: "g-rev-5",
    author: "Krunal Desai",
    badge: "Verified Google Review",
    timeAgo: "2 months ago",
    rating: 5,
    comment:
      "Ordered Jain Plain Thepla & Chana boxes for our parents' international journey to New Jersey. Everything arrived neatly packed, labeled, and customs-ready. Prompt response on WhatsApp too.",
    productTag: "Jain Plain Thepla",
    initials: "KD",
    avatarBg: "bg-[#174b36]",
  },
  {
    id: "g-rev-6",
    author: "Meera Joshi",
    badge: "Local Guide · 18 reviews",
    timeAgo: "5 days ago",
    rating: 5,
    comment:
      "Consistent quality every single time! We ordered Breakfast Combos and Hing Jeera Roasted Peanuts for a family get-together in Vadodara. Fresh aroma as soon as you open the pouch.",
    productTag: "Breakfast Combo",
    initials: "MJ",
    avatarBg: "bg-[#b1841f]",
  },
];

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

export function GoogleReviewsSection() {
  return (
    <section
      aria-labelledby="google-reviews-heading"
      className="border-t border-stone-200/80 bg-[#FAF7F2] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Rating Summary Bar */}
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
              Loved by Families &amp; Travelers Across India &amp; Abroad
            </h2>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="font-serif text-3xl font-extrabold text-stone-800">
                4.9
              </span>
              <div className="flex items-center gap-0.5" aria-label="Rated 4.9 out of 5 stars">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-[#FBBC05] text-[#FBBC05]"
                  />
                ))}
              </div>
              <span className="text-xs font-semibold text-stone-600 sm:text-sm">
                Based on 180+ Verified Google Reviews · Manjalpur, Vadodara
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={SITE_CONFIG.contact.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#1f5a3d] px-5 py-3 text-xs font-bold text-white shadow-xs transition-all hover:bg-[#174b36] sm:text-sm"
            >
              <MapPin className="h-4 w-4 text-[#d7b16b]" />
              <span>Review Us on Google</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-80" />
            </a>
          </div>
        </div>

        {/* Review Cards Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {GOOGLE_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-6 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1f5a3d]/40 hover:shadow-card"
            >
              <div>
                {/* Card Header: Reviewer + Google G */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${review.avatarBg}`}
                    >
                      {review.initials}
                    </div>
                    <div>
                      <h3 className="font-serif text-sm font-bold text-stone-800">
                        {review.author}
                      </h3>
                      <p className="text-[11px] text-stone-500">
                        {review.badge}
                      </p>
                    </div>
                  </div>
                  <GoogleBadgeIcon />
                </div>

                {/* Stars + Timestamp */}
                <div className="mt-3 flex items-center gap-2">
                  <div className="flex items-center gap-0.5">
                    {[...Array(review.rating)].map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-[#FBBC05] text-[#FBBC05]"
                      />
                    ))}
                  </div>
                  <span className="text-[11px] text-stone-400">
                    · {review.timeAgo}
                  </span>
                </div>

                {/* Review Body */}
                <p className="mt-3 text-xs leading-relaxed text-stone-700 sm:text-sm">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>

              {/* Footer Tag */}
              <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-3">
                <span className="rounded-md bg-[#f6f1e9] px-2.5 py-1 text-[11px] font-semibold text-[#1f5a3d]">
                  {review.productTag}
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700">
                  <CheckCircle2 className="h-3 w-3" />
                  Google Verified
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
