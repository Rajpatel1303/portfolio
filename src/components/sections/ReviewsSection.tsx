import { ArrowUpRight, Star } from "lucide-react";
import {
  reviewMeta,
  reviewsRowA,
  reviewsRowB,
  type ReviewItem,
} from "@/data/reviews";

function ReviewCard({ review }: { review: ReviewItem }) {
  return (
    <article className="flex w-[320px] shrink-0 flex-col justify-between rounded-3xl border border-black/15 bg-[#f4f0e6] p-6 sm:w-[370px]">
      <div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            {Array.from({ length: review.rating }).map((_, idx) => (
              <Star
                key={idx}
                className="h-3.5 w-3.5 fill-[#ff4a1c] text-[#ff4a1c]"
              />
            ))}
          </div>
          <span className="mono text-[10px] text-[#121210]/55">
            {review.duration}
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#121210]/85">
          “{review.quote}”
        </p>
      </div>

      <div className="mt-6 flex items-center gap-3 border-t border-black/10 pt-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#121210] font-display text-xs font-bold text-[#ece7db]">
          {review.initial}
        </div>
        <div>
          <p className="text-xs font-semibold">{review.author}</p>
          <p className="text-[11px] text-[#121210]/60">{review.country}</p>
        </div>
      </div>
    </article>
  );
}

export function ReviewsSection() {
  return (
    <section id="reviews" className="overflow-hidden py-24 sm:py-32">
      <div className="mx-auto mb-12 flex w-full max-w-7xl flex-col justify-between gap-6 px-5 sm:px-8 lg:flex-row lg:items-end">
        <div>
          <span className="mono text-[#121210]/65">(Reviews)</span>
          <h2 className="font-display mt-3 text-[clamp(36px,6vw,78px)] font-bold leading-[0.94] tracking-[-0.04em]">
            Trusted by clients worldwide<span className="text-[#ff4a1c]">.</span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className="h-4 w-4 fill-[#ff4a1c] text-[#ff4a1c]"
                />
              ))}
            </div>
            <span className="text-sm font-semibold">
              {reviewMeta.score} · ({reviewMeta.count})
            </span>
          </div>

          <a
            href={reviewMeta.platformUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-black/25 px-4 py-2 text-xs font-medium transition-colors hover:border-[#121210]"
          >
            {reviewMeta.platformLabel}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Dual-row staggered marquee */}
      <div className="space-y-4">
        <div className="marquee-wrap overflow-hidden">
          <div
            className="animate-marquee-left gap-4 pl-4"
            style={{ ["--marquee-duration" as string]: "46s" }}
          >
            {[...reviewsRowA, ...reviewsRowA, ...reviewsRowA].map((rev, i) => (
              <ReviewCard key={`a-${rev.author}-${i}`} review={rev} />
            ))}
          </div>
        </div>

        <div className="marquee-wrap overflow-hidden">
          <div
            className="animate-marquee-right gap-4 pl-4"
            style={{ ["--marquee-duration" as string]: "50s" }}
          >
            {[...reviewsRowB, ...reviewsRowB, ...reviewsRowB].map((rev, i) => (
              <ReviewCard key={`b-${rev.author}-${i}`} review={rev} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
