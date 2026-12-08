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
      className="relative w-full h-[650px] sm:h-[720px] lg:h-[800px] overflow-hidden"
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
          <div className="relative w-full h-full">
            <Image
              src={image}
              alt="Amaltas Hero"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-[#131C15]/90" />
          </div>
        )}
      />

      {/* OVERLAY & TEXT CONTENT */}
      <div className="absolute inset-0 z-20 flex items-center pb-16 pt-28 pointer-events-none">
        <Container>
          <div className="space-y-3 w-full text-center max-w-4xl mx-auto">
            {/* TAG BADGE */}
            <p className="flex items-center justify-center w-fit mx-auto max-w-full min-h-[34px] px-3 sm:px-4 bg-white/10 backdrop-blur-[12px] border border-white/20 rounded-full text-xs text-white uppercase tracking-[1px] sm:tracking-[2.3px] font-dm-sans font-semibold text-center">
              {hero.tag}
            </p>

            {/* HERO TITLE */}
            <h1
              className="font-display text-3xl sm:text-5xl lg:text-[56px] text-white leading-tight lg:leading-[64px] tracking-normal"
              dangerouslySetInnerHTML={{ __html: hero.title }}
            />
            <p className="text-base sm:text-lg leading-relaxed text-white font-dm-sans max-w-2xl mx-auto">{hero.description}</p>
          </div>
        </Container>
      </div>

      {/* Pagination dots */}
      {hero.images.length > 1 && (
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-40 flex items-center justify-center gap-1" role="group" aria-label="Hero slides">
          {hero.images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => swiperRef.current?.slideToLoop(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={`flex cursor-pointer items-center justify-center p-1.5 transition-all duration-300 ${activeIndex === index ? "opacity-100 scale-125" : "opacity-45 hover:opacity-85 scale-100"}`}
            >
              <span aria-hidden="true" className="size-2.5 rounded-full bg-white drop-shadow-sm" />
            </button>
          ))}
        </div>
      )}
    </Section>
  );
};

export default ImageB;
