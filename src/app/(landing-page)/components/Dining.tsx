"use client";

import React from "react";
import Image from "next/image";
import { landingPageData } from "./pagedata";
import SwiperCarousel from "@/src/components/sliders/SwiperCarousel";
import { Navigation, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { BtnNextIcon, BtnPrevIcon } from "@/src/utils/icons";
import SectionActionButtons from "@/src/components/buttons/SectionActionButtons";
import { Section } from "@/src/components/sectionComponants";

function DiningSlideImage({ src, alt }: { src: string; alt: string }) {
  const [isPortrait, setIsPortrait] = React.useState(false);

  const checkOrientation = React.useCallback((img: HTMLImageElement | null) => {
    if (img && img.naturalWidth > 0 && img.naturalHeight > img.naturalWidth) {
      setIsPortrait(true);
    }
  }, []);

  return (
    <div className="relative w-full h-full bg-black">
      <Image
        ref={checkOrientation}
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 1023px) 100vw, 58vw"
        onLoad={(e) => checkOrientation(e.currentTarget)}
        className={`${
          isPortrait ? "object-contain" : "object-cover object-center"
        } transition-transform duration-700 ease-out group-hover/dining:scale-105`}
      />
    </div>
  );
}

export const Dining: React.FC = () => {
  const [swiperInstance, setSwiperInstance] = React.useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const diningImages =
    landingPageData.dining.images && landingPageData.dining.images.length > 0
      ? landingPageData.dining.images
      : [{ src: landingPageData.dining.image, alt: "Dining at Amaltas Villa" }];

  return (
    <Section className="w-full bg-[#131C15] py-8 sm:py-12 md:py-24 border-b border-[#2B3B2E]">
      <div className="max_width space-y-5 sm:space-y-8 md:space-y-14">
        {/* Section Header */}
        <div className="text-center space-y-2 sm:space-y-4 max-w-3xl mx-auto">
          <p className="text-[16px] uppercase tracking-[2.3px] text-[#E8BD3A] font-medium font-sans">
            {landingPageData.dining.tag}
          </p>
          <h2
            className="heading-h2 text-[#FAF6EE]"
            dangerouslySetInnerHTML={{ __html: landingPageData.dining.heading }}
          />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-[40px] items-center max-w-[1320px] mx-auto">
          {/* Left Side Image Slider (Cleanly Aligned, No Background Offset Border) */}
          <div className="lg:col-span-7 flex items-center justify-center lg:justify-start">
            <div className="group/dining relative w-full max-w-[770.67px] h-[260px] sm:h-[400px] lg:h-[517.65px] rounded-2xl overflow-hidden shadow-lg">
              <SwiperCarousel
                data={diningImages}
                slidesPerView={1}
                spaceBetween={0}
                modules={[Navigation, Autoplay]}
                autoplay={{
                  delay: 3500,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                onSwiper={(swiper) => setSwiperInstance(swiper)}
                onRealIndexChange={(swiper) => setActiveIndex(swiper.realIndex)}
                loop={diningImages.length > 1}
                speed={700}
                className="w-full h-full"
                swiperSlideClassName="w-full h-full"
                renderSlide={(item) => (
                  <DiningSlideImage src={item.src} alt={item.alt} />
                )}
              />

              {diningImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => swiperInstance?.slidePrev()}
                    aria-label="Previous dining photo"
                    className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 transition-transform active:opacity-75 cursor-pointer drop-shadow-md flex items-center justify-center scale-90 sm:scale-100"
                  >
                    <BtnPrevIcon />
                  </button>

                  <button
                    type="button"
                    onClick={() => swiperInstance?.slideNext()}
                    aria-label="Next dining photo"
                    className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 transition-transform active:opacity-75 cursor-pointer drop-shadow-md flex items-center justify-center scale-90 sm:scale-100"
                  >
                    <BtnNextIcon />
                  </button>

                  <div
                    className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-20 flex items-center justify-center gap-1.5"
                    role="group"
                    aria-label="Dining photos"
                  >
                    {diningImages.map((item, index) => (
                      <button
                        key={`${item.src}-dot-${index}`}
                        type="button"
                        onClick={() => swiperInstance?.slideToLoop(index)}
                        aria-label={`Go to dining photo ${index + 1}`}
                        aria-current={activeIndex === index ? "true" : undefined}
                        className="flex cursor-pointer items-center justify-center p-1"
                      >
                        <span
                          aria-hidden="true"
                          className={`block h-2.5 rounded-full transition-all duration-300 drop-shadow-sm ${
                            activeIndex === index
                              ? "w-7 bg-white"
                              : "w-2.5 bg-white/55 hover:bg-white/85"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Right Side Dining List */}
          <div className="lg:col-span-5 flex flex-col justify-center items-center lg:items-end w-full">
            <div className="flex flex-col justify-between w-full max-w-[536px] lg:h-[517.65px] border-y-[0.8px] border-[#BBAF98] divide-y-[0.8px] divide-[#BBAF98]">
              {landingPageData.dining.items.map((item, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => {
                      swiperInstance?.slideToLoop(idx);
                      setActiveIndex(idx);
                    }}
                    aria-pressed={isActive}
                    className="group w-full py-3 sm:py-4 lg:py-5 flex flex-col justify-center space-y-1 sm:space-y-1.5 flex-1 text-left cursor-pointer transition-colors"
                  >
                    <h3
                      className={`text-xl sm:text-2xl leading-snug font-display font-normal transition-colors ${
                        isActive
                          ? "text-[#E8BD3A]"
                          : "text-[#FAF6EE] group-hover:text-[#E8BD3A]"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="text-[18px] text-[#C9D1C8] font-sans font-normal leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: item.description }}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Centered CTAs at Bottom */}
        <div className="flex justify-center pt-1 sm:pt-4">
          <SectionActionButtons section="Dining" theme="dark" />
        </div>
      </div>
    </Section>
  );
};

export default Dining;
