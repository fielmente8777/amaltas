"use client";

import { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Keyboard } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { FaStar } from "react-icons/fa";
import { Container, Section } from "@/src/components/sectionComponants";
import { landingPageData } from "./pagedata";
import "swiper/css";

const guestReviews = landingPageData.reviews.testimonials.map((review) => ({
  ...review,
  rating: Number.parseFloat(landingPageData.reviews.rating),
}));
const loopReviews = [...guestReviews, ...guestReviews];

function GoogleWordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <svg
        width={compact ? 14 : 16}
        height={compact ? 14 : 16}
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          fill="#4285F4"
          d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
        />
        <path
          fill="#34A853"
          d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
        />
        <path
          fill="#FBBC05"
          d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
        />
        <path
          fill="#EA4335"
          d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
        />
      </svg>
      <span className={`font-sans font-semibold text-[#131C15] ${compact ? "text-xs" : "text-sm"}`}>
        Google
      </span>
    </span>
  );
}

export function Reviews() {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <Section
      id="reviews"
      defaultPadding={false}
      className="bg-[#131C15] text-[#FAF6EE] border-b border-[#2B3B2E] py-8 sm:py-16"
    >
      <Container>
        <div className="mb-5 border-b border-[#2E3E31] pb-4 sm:mb-10 sm:pb-6">
          <p className="mb-2 sm:mb-4 font-sans text-[16px] font-medium tracking-[2.3px] uppercase text-[#E8BD3A]">
            {landingPageData.reviews.tag}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="heading-h2 text-[#FAF6EE]">
              {landingPageData.reviews.heading}
            </h2>
            <div className="inline-flex max-w-full flex-wrap items-center gap-3 rounded-2xl border border-[#E8BD3A]/30 bg-[#1B281E] px-4 py-2 text-[#FAF6EE] shadow-sm">
              <span className="inline-flex items-center gap-2 rounded-2xl bg-white px-2.5 py-1">
                <GoogleWordmark compact />
                <span className="font-sans text-xs font-semibold text-[#131C15]">4.4</span>
                <FaStar size={11} className="text-[#E8BD3A]" aria-hidden="true" />
              </span>
              <span className="inline-flex items-center gap-2 rounded-2xl bg-white px-2.5 py-1">
                <Image src="/MakeMyTrip.png" alt="MakeMyTrip" width={68} height={22} className="h-5 w-[68px] object-contain" />
                <span className="font-sans text-xs font-semibold text-[#131C15]">
                  {Number.parseFloat(landingPageData.reviews.rating).toFixed(1)}
                </span>
                <FaStar size={11} className="text-[#E8BD3A]" aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
        <Swiper
          modules={[A11y, Autoplay, Keyboard]}
          onSwiper={(instance) => setSwiper(instance)}
          onSlideChange={(instance) =>
            setActiveIndex(instance.realIndex % guestReviews.length)
          }
          slidesPerView={1}
          spaceBetween={20}
          breakpoints={{
            768: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 24 },
          }}
          speed={800}
          loop={true}
          grabCursor={true}
          keyboard={{ enabled: true, onlyInViewport: true }}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          className="reviews-slider"
        >
          {loopReviews.map((review, idx) => {
            const initial = review.author.trim().charAt(0).toUpperCase() || "G";
            return (
              <SwiperSlide key={`${review.author}-${idx}`} className="!h-auto py-2">
                <figure className="review-card group flex h-full min-h-[240px] sm:min-h-[270px] flex-col rounded-2xl border border-[#131C15]/15 bg-[#EADCC0] p-5 sm:p-6 text-[#131C15] shadow-md transition-transform duration-300 motion-safe:hover:-translate-y-1">
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <div
                      className="flex gap-1 text-[#E8BD3A]"
                      role="img"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }, (_, i) => (
                        <FaStar key={i} aria-hidden="true" size={14} />
                      ))}
                    </div>
                    <span className="rounded-full border border-[#131C15]/20 bg-[#131C15] px-2.5 py-0.5 font-dm-sans text-xs font-semibold text-[#E8BD3A]">
                      {review.rating} / 5
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className="font-display text-4xl leading-none text-[#8F6226]/40 select-none"
                  >
                    &ldquo;
                  </span>

                  <blockquote
                    id={`review-${idx}`}
                    className="mt-1 font-sans text-[18px] leading-relaxed text-[#374238]"
                  >
                    {review.quote}
                  </blockquote>

                  <div className="grow" />

                  <figcaption className="mt-5 flex items-center justify-between gap-3 border-t border-[#131C15]/15 pt-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        aria-hidden="true"
                        className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[#131C15]/20 bg-[#131C15] font-display text-sm font-semibold text-[#E8BD3A]"
                      >
                        {initial}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-dm-sans text-sm font-semibold capitalize text-[#1E3824]">
                          {review.author}
                        </p>
                        <p className="font-dm-sans text-xs text-[#374238]/85">
                          {review.type}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex shrink-0 items-center">
                      {review.source === "Google" ? (
                        <GoogleWordmark compact />
                      ) : (
                        <Image src="/MakeMyTrip.png" alt="MakeMyTrip" width={64} height={20} className="h-5 w-16 object-contain" />
                      )}
                    </span>
                  </figcaption>
                </figure>
              </SwiperSlide>
            );
          })}
        </Swiper>
        <div
          className="mt-5 flex justify-center gap-1"
          aria-label="Review navigation"
        >
          {guestReviews.map((review, index) => (
            <button
              key={review.author}
              type="button"
              onClick={() => swiper?.slideToLoop(index)}
              aria-label={`View review ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className="flex h-11 min-w-9 cursor-pointer items-center justify-center px-1"
            >
              <span
                className={`block h-2.5 rounded-full transition-all duration-300 ${activeIndex === index ? "w-8 bg-[#E8BD3A]" : "w-2.5 bg-[#FAF6EE]/30 hover:bg-[#FAF6EE]/50"}`}
              />
            </button>
          ))}
        </div>
      </Container>
    </Section>
  );
}
