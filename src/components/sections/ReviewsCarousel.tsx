"use client";

import { BadgeCheck, Star } from "lucide-react";
import { GoogleLogo } from "@/components/ui/GoogleLogo";
import { InfiniteMarquee } from "@/components/ui/InfiniteMarquee";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  getPublishedReviews,
  reviewsConfig,
  type Review,
} from "@/config/reviews";
import { cn } from "@/lib/cn";

function ReviewCard({ review }: { review: Review }) {
  return (
    <article
      data-review-kind={review.placeholder ? "development-sample" : "published"}
      className="mx-3 flex h-full w-[min(24.5rem,calc(100vw-2.5rem))] flex-col rounded-[18px] border border-line bg-white p-6 shadow-[0_8px_24px_rgba(25,27,30,0.06)] sm:w-[23.5rem] lg:w-[25rem]"
    >
      {review.placeholder ? (
        <span className="sr-only">Sample review for development. Not shown in production.</span>
      ) : null}
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          {review.photoUrl ? (
            <span
              className="h-11 w-11 shrink-0 rounded-full bg-cover bg-center"
              style={{ backgroundImage: `url(${review.photoUrl})` }}
              aria-hidden="true"
            />
          ) : (
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cream text-sm font-semibold text-charcoal">
              {review.initials}
            </span>
          )}
          <div className="min-w-0">
            <p className="font-semibold text-charcoal">{review.name}</p>
            <div
              className="mt-1.5 flex gap-0.5 text-[#F5B400]"
              aria-label={`${review.rating} out of 5 stars`}
            >
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  className={cn(
                    "h-4 w-4",
                    index < review.rating
                      ? "fill-[#F5B400] text-[#F5B400]"
                      : "fill-transparent text-line",
                  )}
                />
              ))}
            </div>
          </div>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-cream px-2 py-1">
          <GoogleLogo className="h-4 w-4" />
          <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold tracking-wide text-charcoal">
            <BadgeCheck className="h-3 w-3 text-[#4285F4]" aria-hidden="true" />
            Google Verified
          </span>
        </span>
      </div>
      <p className="mt-3 text-sm leading-6 text-muted">{review.text}</p>
    </article>
  );
}

export function ReviewsCarousel() {
  const reviews = getPublishedReviews();

  return (
    <section id="reviews" className="scroll-section bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="GUEST EXPERIENCES"
          title="What Our Guests Say"
          description="Discover the experiences of travellers who have stayed with us."
        />
      </div>
      {reviews.length === 0 ? (
        <div className="mx-auto mt-10 max-w-2xl px-4">
          <div className="rounded-[24px] border border-line bg-white p-8 text-center shadow-[0_12px_32px_rgba(25,27,30,0.06)]">
            <p className="text-muted">
              Guest reviews will appear here once they are published from a
              verified Google Business Profile.
            </p>
            {reviewsConfig.googleReviewsUrl ? (
              <a
                href={reviewsConfig.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-5 bg-charcoal px-5 py-3 text-sm shadow-none hover:bg-charcoal-mid"
              >
                View Google Reviews
              </a>
            ) : null}
          </div>
        </div>
      ) : (
        <Reveal delay={0.12} className="mt-10">
          <InfiniteMarquee
            items={reviews}
            duration="85s"
            fadeColor="#FFF8F0"
            pauseOnHover={false}
            accessiblePause
            pauseLabel="reviews"
            staticClassName="mx-auto max-w-7xl overflow-x-auto px-4 pb-2 sm:px-6 lg:px-8"
            renderItem={(review) => <ReviewCard review={review} />}
          />
          {reviewsConfig.googleReviewsUrl ? (
            <div className="mt-8 text-center">
              <a
                href={reviewsConfig.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary bg-charcoal px-5 py-3 text-sm shadow-none hover:bg-charcoal-mid"
              >
                View Google Reviews
              </a>
            </div>
          ) : null}
        </Reveal>
      )}
    </section>
  );
}
