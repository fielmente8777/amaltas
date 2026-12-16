"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Container, Section } from "../sectionComponants";
import { Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import SwiperCarousel from "../sliders/SwiperCarousel";

interface ImageBannerProps {
  hero: {
    tag: string;
    title: string;
    description: string;
    benefits: string;
    images: string[];
  };
}

const ImageB: React.FC<ImageBannerProps> = ({ hero }) => {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <Section
      defaultPadding={false}
      reveal={false}
      className="group/banner relative w-full h-[520px] sm:h-[680px] lg:h-[800px] overflow-hidden"
    >
      {/* BACKGROUND IMAGE SLIDER WITH AUTOPLAY */}
      <SwiperCarousel
        data={hero.images}
        slidesPerView={1}
        spaceBetween={0}
        modules={[Autoplay]}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onRealIndexChange={(swiper) => setActiveIndex(swiper.realIndex)}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
        }}
        loop={hero.images.length > 1}
        speed={900}
        className="absolute inset-0 w-full h-full"
        swiperSlideClassName="h-full"
        renderSlide={(image) => (
          <div className="relative w-full h-full overflow-hidden">
            <Image
              src={image}
              alt="Amaltas Hero"
              fill
              priority
              className="object-cover transition-transform duration-700 ease-out group-hover/banner:scale-105"
            />
          </div>
        )}
      />

      {/* OVERLAY & TEXT CONTENT */}
      <div className="absolute inset-0 z-20 flex items-center pb-10 pt-16 sm:pb-16 sm:pt-28 pointer-events-none">
        <Container>
          <div className="space-y-4 w-full text-center max-w-4xl mx-auto">
            {/* TAG BADGE */}
            <p className="flex items-center justify-center w-fit mx-auto max-w-full min-h-[34px] px-3 sm:px-4 bg-white/10 backdrop-blur-[12px] border border-white/20 rounded-full text-xs text-white uppercase tracking-[1px] sm:tracking-[2.3px] font-dm-sans font-semibold text-center">
              {hero.tag}
            </p>

            {/* HERO TITLE */}
            <h1
              className="heading-h1 text-white"
              dangerouslySetInnerHTML={{ __html: hero.title }}
            />
            <p className="text-[18px] leading-relaxed text-white font-sans max-w-2xl mx-auto">{hero.description}</p>
          </div>
        </Container>
      </div>

      {/* Pagination dots */}
      {hero.images.length > 1 && (
        <div className="absolute bottom-14 sm:bottom-20 left-1/2 -translate-x-1/2 z-40 flex items-center justify-center gap-1" role="group" aria-label="Hero slides">
          {hero.images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => swiperRef.current?.slideToLoop(index)}
              aria-label={`Go to slide ${index + 1}`}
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
      )}
    </Section>
  );
};

export default ImageB;
