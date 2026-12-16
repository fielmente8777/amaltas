"use client";

import { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Navigation, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { landingPageData } from "./pagedata";
import { Container, Section } from "@/src/components/sectionComponants";
import SectionActionButtons from "@/src/components/buttons/SectionActionButtons";
import { useWebContext } from "@/src/context-api/WebContext";
import { BtnNextIcon, BtnPrevIcon, ZoomIcon } from "@/src/utils/icons";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/effect-coverflow";

export function Gallery() {
  const data = landingPageData.gallery;
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);
  const { openGallery } = useWebContext();

  if (!data.images.length) return null;

  return (
    <Section
      id="gallery"
      defaultPadding={false}
      className="overflow-hidden border-b border-sand-border bg-[#EADCC0] py-8 sm:py-14"
    >
      <Container>
        <div className="mb-4 text-center sm:mb-9">
          <p className="mb-1.5 sm:mb-4 font-sans text-[16px] uppercase font-medium tracking-[2.3px] text-[#8F6226]">
            {data.tag}
          </p>
          <h2 className="heading-h2 text-[#1E3824]">
            {data.heading}
          </h2>
          <p className="mt-2 sm:mt-3 font-sans text-[18px] leading-relaxed text-[#374238]">
            {data.subtext}
          </p>
        </div>
        <div className="gallery-carousel">
          <Swiper
            modules={[EffectCoverflow, Navigation, Autoplay]}
            onSwiper={setSwiperInstance}
            effect="coverflow"
            grabCursor
            centeredSlides
            loop={data.images.length >= 4}
            speed={800}
            preventInteractionOnTransition
            coverflowEffect={{
              rotate: 0,
              stretch: "24%",
              depth: 260,
              modifier: 2.2,
              slideShadows: false,
            }}
            slidesPerView={1}
            breakpoints={{
              0: { slidesPerView: 1, spaceBetween: 0 },
              640: { slidesPerView: 1.15, spaceBetween: 10 },
              768: { slidesPerView: 1.35, spaceBetween: 20 },
              1024: { slidesPerView: 1.38, spaceBetween: 24 },
            }}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            className="w-full !overflow-visible"
          >
            {data.images.map((src, index) => (
              <SwiperSlide
                key={src}
                className="flex items-center justify-center"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl shadow-lg [transform:translateZ(0)] group/slide">
                  <Image
                    src={src}
                    alt={`Amaltas Gallery ${index + 1}`}
                    fill
                    loading="eager"
                    sizes="(max-width: 767px) 100vw, 720px"
                    className="rounded-2xl object-cover transition-transform duration-700 ease-out group-hover/slide:scale-105"
                    draggable={false}
                  />
                  <button
                    type="button"
                    onClick={() => openGallery({ images: data.images, index })}
                    aria-label={`View gallery photo ${index + 1} in full screen`}
                    className="gallery-zoom-btn absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-20 cursor-pointer bg-transparent p-0 text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)] transition-all duration-200 hover:scale-105 hover:!opacity-100 active:scale-95 [&_svg]:w-9 [&_svg]:h-9 sm:[&_svg]:w-12 sm:[&_svg]:h-12"
                  >
                    <ZoomIcon />
                  </button>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          {data.images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => swiperInstance?.slidePrev()}
                aria-label="Previous gallery photo"
                className="gallery-control gallery-control--prev drop-shadow-md"
              >
                <BtnPrevIcon />
              </button>
              <button
                type="button"
                onClick={() => swiperInstance?.slideNext()}
                aria-label="Next gallery photo"
                className="gallery-control gallery-control--next drop-shadow-md"
              >
                <BtnNextIcon />
              </button>
            </>
          )}
        </div>
        <div className="mt-4 flex justify-center sm:mt-8">
          <SectionActionButtons section="Gallery" />
        </div>
      </Container>
    </Section>
  );
}

export default Gallery;
