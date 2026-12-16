"use client";

import React from "react";
import Image from "next/image";
import { landingPageData } from "./pagedata";
import SwiperCarousel from "@/src/components/sliders/SwiperCarousel";
import { Navigation, Autoplay } from "swiper/modules";
import { BtnNextIcon, BtnPrevIcon } from "@/src/utils/icons";
import SectionActionButtons from "@/src/components/buttons/SectionActionButtons";
import { contact } from "@/src/utils/constent";

import type { Swiper as SwiperType } from "swiper";
import { Section } from "@/src/components/sectionComponants";

export const Experience: React.FC = () => {
  const [swiperInstance, setSwiperInstance] = React.useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);

  return (
    <Section className="w-full bg-[#EADCC0] py-8 sm:py-12 md:py-20 border-b border-[#BBAF98]">
      {/* Section Header */}
      <div className="text-center space-y-2 sm:space-y-4 max-w-3xl mx-auto px-4 sm:px-6 mb-4 sm:mb-8 md:mb-12">
        <p className="text-[16px] uppercase tracking-[2.3px] text-[#8F6226] font-medium font-sans">
          {landingPageData.experience.tag}
        </p>
        <h2 className="heading-h2 text-[#131C15]">
          {landingPageData.experience.heading}
        </h2>
      </div>

      {/* EXPERIENCE CAROUSEL (Larger width, capped & centered so it never stretches on zoom-out) */}
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 relative overflow-hidden">
        <SwiperCarousel
          data={landingPageData.experience.cards}
          modules={[Navigation, Autoplay]}
          onSwiper={(swiper) => setSwiperInstance(swiper)}
          onRealIndexChange={(swiper) => setActiveIndex(swiper.realIndex)}
          slidesPerView={1}
          spaceBetween={16}
          loop={true}
          speed={700}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 16 },
            768: { slidesPerView: 3, spaceBetween: 18 },
            1024: { slidesPerView: 4, spaceBetween: 20 },
          }}
          className="w-full"
          swiperSlideClassName="!h-auto"
          renderSlide={(card) => (
            <a
              href={contact.WhatsappCta}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block h-[360px] sm:h-[500px] lg:h-[580px] w-full rounded-2xl overflow-hidden cursor-pointer"
            >
              <Image
                src={card.image}
                alt={card.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* LIGHT OVERLAY ON HOVER */}
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors z-10" />

              {/* BOTTOM TITLE STRIP */}
              <div className="absolute bottom-0 left-0 w-full bg-black/30 py-3 sm:py-4 px-4 text-center z-20">
                <p className="text-base font-sans font-normal text-white tracking-wide">
                  {card.title}
                </p>
              </div>
            </a>
          )}
        />

        {/* PREVIOUS / NEXT SLIDER BUTTONS */}
        <button
          type="button"
          onClick={() => swiperInstance?.slidePrev()}
          className="absolute left-5 sm:left-8 lg:left-12 top-1/2 -translate-y-1/2 z-30 transition-transform active:opacity-75 cursor-pointer drop-shadow-md flex items-center justify-center scale-[0.8] sm:scale-90 lg:scale-100"
          aria-label="Previous experience"
        >
          <BtnPrevIcon />
        </button>

        <button
          type="button"
          onClick={() => swiperInstance?.slideNext()}
          className="absolute right-5 sm:right-8 lg:right-12 top-1/2 -translate-y-1/2 z-30 transition-transform active:opacity-75 cursor-pointer drop-shadow-md flex items-center justify-center scale-[0.8] sm:scale-90 lg:scale-100"
          aria-label="Next experience"
        >
          <BtnNextIcon />
        </button>
      </div>

      {/* Pagination Dots */}
      {landingPageData.experience.cards.length > 1 && (
        <div
          className="mt-3 sm:mt-4 flex items-center justify-center gap-1.5"
          role="group"
          aria-label="Experience slides"
        >
          {landingPageData.experience.cards.map((card, index) => (
            <button
              key={`${card.title}-dot-${index}`}
              type="button"
              onClick={() => swiperInstance?.slideToLoop(index)}
              aria-label={`Go to ${card.title}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className="flex cursor-pointer items-center justify-center p-1"
            >
              <span
                aria-hidden="true"
                className={`block h-2.5 rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? "w-7 bg-[#131C15]"
                    : "w-2.5 bg-[#131C15]/30 hover:bg-[#131C15]/55"
                }`}
              />
            </button>
          ))}
        </div>
      )}

      {/* Global Section CTAs */}
      <div className="flex justify-center pt-4 sm:pt-8 px-4 sm:px-6">
        <SectionActionButtons section="Experiences" />
      </div>
    </Section>
  );
};

export default Experience;
