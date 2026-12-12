"use client";

import { Star } from "lucide-react";
import { GoogleLogo } from "@/components/ui/GoogleLogo";
import { InfiniteMarquee } from "@/components/ui/InfiniteMarquee";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPublishedReviews, type Review } from "@/config/reviews";
import { cn } from "@/lib/cn";

function ReviewCard({ review }: { review: Review }) {
  const googleLabel =
    review.source === "Google"
      ? review.verified
        ? "Google Verified"
        : "Google Review"
      : null;

  return (
    <article className="mx-3 flex h-full w-[min(20.5rem,calc(100vw-3.25rem))] flex-col rounded-[18px] border border-line bg-white p-6 shadow-[0_8px_24px_rgba(25,27,30,0.06)] sm:w-[21.5rem] lg:w-[22.5rem]">
      <div className="flex items-start justify-between gap-3">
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
        {googleLabel ? (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-cream px-2 py-1">
            <GoogleLogo className="h-4 w-4" />
            <span className="text-[10px] font-semibold tracking-wide text-charcoal">
              {googleLabel}
            </span>
          </span>
        ) : null}
      </div>
      <p className="mt-4 flex-1 whitespace-pre-line text-sm leading-6 text-muted">
        {review.text}
      </p>
    </article>
  );
}

export function ReviewsCarousel() {
  const reviews = getPublishedReviews();

  return (
    <section id="reviews" className="scroll-section overflow-x-hidden bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="GUEST EXPERIENCES"
          title="What Our Guests Say"
          description="Discover the experiences of travellers who have stayed with us."
        />
      </div>
      {reviews.length === 0 ? null : (
        <Reveal delay={0.12} className="mt-10">
          <InfiniteMarquee
            items={reviews}
            duration="100s"
            fadeColor="#FFF8F0"
            pauseOnHover={false}
            accessiblePause
            pauseLabel="reviews"
            staticClassName="mx-auto max-w-7xl overflow-x-auto px-4 pb-2 sm:px-6 lg:px-8"
            renderItem={(review) => <ReviewCard review={review} />}
          />
        </Reveal>
      )}
    </section>
  );
}
