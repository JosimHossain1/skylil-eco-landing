"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import type { Review } from "@/lib/content";

export type ReviewsProps = {
  content: {
    badge: string;
    title: string;
    description: string;
    reviews: readonly Review[];
  };
};

function Stars() {
  return (
    <div className="flex gap-1" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className="h-3.5 w-3.5 fill-lime text-lime"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

function Avatar({
  review,
  inverted = false,
}: {
  review: Review;
  inverted?: boolean;
}) {
  return (
    <span
      className={
        inverted
          ? "flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-lime text-[12px] font-bold text-forest"
          : "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest text-[11px] font-bold text-lime"
      }
    >
      {review.initials}
    </span>
  );
}

/** Customer review slider with a featured card and two previews. */
export function Reviews({ content }: ReviewsProps) {
  const count = content.reviews.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || count < 2) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const id = setInterval(() => {
      setActive((value) => (value + 1) % count);
    }, 6500);
    return () => clearInterval(id);
  }, [paused, count]);

  if (count === 0) return null;

  const featured = content.reviews[active];
  const previews = [1, 2]
    .map((offset) => content.reviews[(active + offset) % count])
    .filter((review): review is Review => Boolean(review));

  const go = (direction: number) => {
    setActive((value) => (value + direction + count) % count);
  };

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      aria-roledescription="carousel"
      className="relative isolate overflow-hidden bg-[#f7f8ee] py-20 lg:py-24"
    >
      <SectionBackdrop className="object-[center_35%]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 -z-10 h-80 w-80 rounded-full bg-lime/20 blur-[100px]"
      />

      <Container className="relative">
        <div className="mx-auto max-w-[680px] text-center">
          <Badge className="border-forest bg-forest px-4 py-1.5 text-[13px] font-semibold normal-case tracking-normal text-white">
            {content.badge}
          </Badge>
          <h2
            id="reviews-title"
            className="mt-4 text-[32px] font-bold leading-[1.08] tracking-[-0.02em] text-[#08231b] sm:text-[38px] lg:text-[46px]"
          >
            {content.title}
          </h2>
          <p className="mx-auto mt-4 max-w-[560px] text-[15px] leading-6 text-[#33453c] lg:text-[16px] lg:leading-7">
            {content.description}
          </p>
        </div>

        <div
          className="mt-12 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node)) {
              setPaused(false);
            }
          }}
        >
          <article className="relative overflow-hidden rounded-[28px] bg-[#0b3627] p-7 text-white shadow-[0_30px_70px_-35px_rgba(11,54,39,0.75)] sm:p-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-lime/15 blur-3xl"
            />

            <div className="flex items-start justify-between gap-4">
              <Quote className="h-8 w-8 text-lime/70" aria-hidden="true" />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous review"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-lime hover:bg-lime hover:text-forest"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next review"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-lime hover:bg-lime hover:text-forest"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-4">
              <Stars />
            </div>

            <div
              key={active}
              className="animate-in fade-in slide-in-from-right-4 duration-300"
            >
              <blockquote className="mt-4 text-[18px] font-medium leading-8 text-white/90 sm:text-[20px] sm:leading-9">
                “{featured.quote}”
              </blockquote>
              <div className="mt-8 flex items-center gap-3">
                <Avatar review={featured} inverted />
                <div>
                  <p className="text-[14px] font-semibold">{featured.role}</p>
                  <p className="text-[12px] text-white/60">
                    {featured.location} · {featured.meta}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex gap-1.5">
              {content.reviews.map((review, index) => (
                <button
                  key={review.quote}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-label={`Show review ${index + 1}`}
                  aria-current={index === active}
                  className={
                    index === active
                      ? "h-1.5 w-6 rounded-full bg-lime transition-all"
                      : "h-1.5 w-1.5 rounded-full bg-white/25 transition-all hover:bg-white/50"
                  }
                />
              ))}
            </div>
          </article>

          <div className="grid gap-5">
            {previews.map((review, index) => (
              <button
                key={`${review.quote}-${index}`}
                type="button"
                onClick={() =>
                  setActive((active + index + 1) % count)
                }
                aria-label={`Show review from ${review.role}, ${review.location}`}
                className="animate-in fade-in duration-300 rounded-2xl border border-[#e8e3d5] bg-white p-6 text-left shadow-[0_8px_28px_-22px_rgba(18,45,29,0.35)] transition-all duration-200 hover:-translate-y-1 hover:border-[#c9dfa7] hover:shadow-[0_20px_44px_-26px_rgba(18,45,29,0.4)]"
              >
                <Stars />
                <blockquote className="mt-3 text-[14px] leading-6 text-zinc-600">
                  “{review.quote}”
                </blockquote>
                <div className="mt-4 flex items-center gap-2.5">
                  <Avatar review={review} />
                  <div>
                    <p className="text-[13px] font-semibold text-[#08231b]">
                      {review.role}
                    </p>
                    <p className="text-[11px] text-zinc-500">
                      {review.location} · {review.meta}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
