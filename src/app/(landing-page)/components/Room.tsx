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

interface RoomItemProps {
  room: {
    id: string;
    tag: string;
    title: string;
    description: string;
    features: string[];
    image: string;
    images?: string[];
  };
}

function RoomSlideImage({ src, alt }: { src: string; alt: string }) {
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
        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
        onLoad={(e) => checkOrientation(e.currentTarget)}
        className={`${
          isPortrait ? "object-contain" : "object-cover object-center"
        } transition-transform duration-700 ease-out group-hover/room:scale-105`}
      />
    </div>
  );
}

const RoomCard: React.FC<RoomItemProps> = ({ room }) => {
  const [swiperInstance, setSwiperInstance] = React.useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const images = room.images && room.images.length > 0 ? room.images : [room.image];

  return (
    <article className="flex flex-col w-full md:w-[calc(50%-14px)] lg:w-[calc((100%-56px)/3)] min-w-0 bg-[#EADCC0] rounded-2xl border border-[#BBAF98] overflow-hidden shadow-lg">
      {/* Top Image Slider */}
      <div className="group/room relative w-full min-w-0 h-[220px] sm:h-[240px] bg-black overflow-hidden shrink-0">
        <SwiperCarousel
          data={images}
          slidesPerView={1}
          spaceBetween={0}
          modules={[Navigation, Autoplay]}
          autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          onSwiper={(swiper) => setSwiperInstance(swiper)}
          onRealIndexChange={(swiper) => setActiveIndex(swiper.realIndex)}
          loop={true}
          speed={700}
          className="w-full h-full"
          swiperSlideClassName="w-full h-full"
          renderSlide={(img) => (
            <RoomSlideImage src={img} alt={room.title} />
          )}
        />

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => swiperInstance?.slidePrev()}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 transition-transform active:opacity-75 cursor-pointer drop-shadow-md flex items-center justify-center scale-90"
            >
              <BtnPrevIcon />
            </button>

            <button
              type="button"
              onClick={() => swiperInstance?.slideNext()}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 transition-transform active:opacity-75 cursor-pointer drop-shadow-md flex items-center justify-center scale-90"
            >
              <BtnNextIcon />
            </button>

            <div
              className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center justify-center gap-1"
              role="group"
              aria-label={`${room.title} photos`}
            >
              {images.map((img, index) => (
                <button
                  key={`${img}-dot-${index}`}
                  type="button"
                  onClick={() => swiperInstance?.slideToLoop(index)}
                  aria-label={`Go to ${room.title} photo ${index + 1}`}
                  aria-current={activeIndex === index ? "true" : undefined}
                  className="flex cursor-pointer items-center justify-center p-1"
                >
                  <span
                    aria-hidden="true"
                    className={`block h-2 rounded-full transition-all duration-300 drop-shadow-sm ${
                      activeIndex === index
                        ? "w-6 bg-white"
                        : "w-2 bg-white/55 hover:bg-white/85"
                    }`}
                  />
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-4 sm:p-6">
        <div>
          <span className="text-[16px] uppercase tracking-[2.3px] text-[#8F6226] font-medium font-sans block">
            {room.tag}
          </span>

          <h3 className="font-display text-xl sm:text-2xl leading-snug font-normal text-[#131C15] mt-2.5 sm:mt-4">
            {room.title}
          </h3>

          <p className="text-[18px] text-[#374238] leading-relaxed font-sans font-normal mt-1.5 sm:mt-2.5">
            {room.description}
          </p>
        </div>

        {/* Feature Tags */}
        <div className="flex flex-wrap gap-2 mt-auto pt-3 sm:pt-4">
          {room.features.map((feat, idx) => (
            <span
              key={idx}
              className="px-3 py-1 bg-transparent text-[#4A554A] text-xs font-sans font-normal rounded-2xl border border-[#BBAF98]"
            >
              {feat}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};

export const Room: React.FC = () => {
  return (
    <Section className="w-full bg-[#131C15] py-8 sm:py-12 md:py-20 border-b border-[#2B3B2E]">
      <div className="max_width space-y-5 sm:space-y-10 md:space-y-14">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-6 w-full">
          <div className="space-y-2 sm:space-y-4">
            <p className="text-[16px] uppercase tracking-[2.3px] text-[#E8BD3A] font-medium font-sans">
              {landingPageData.accommodation.tag}
            </p>
            <h2
              className="heading-h2 text-[#FAF6EE] max-w-2xl"
              dangerouslySetInnerHTML={{ __html: landingPageData.accommodation.heading }}
            />
          </div>
          <div className="flex lg:justify-end">
            <p
              className="text-[18px] text-[#C9D1C8] max-w-full lg:max-w-[490px] font-sans leading-relaxed text-left"
              dangerouslySetInnerHTML={{ __html: landingPageData.accommodation.subtext }}
            />
          </div>
        </div>

        {/* Centered 3-Column Rooms Layout (3 on row 1, 2 centered on row 2) */}
        <div className="flex flex-wrap justify-center items-stretch gap-5 sm:gap-7">
          {landingPageData.accommodation.rooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>

        {/* Centered Section CTAs Below All 5 Rooms */}
        <div className="flex justify-center pt-2 sm:pt-4">
          <SectionActionButtons section="Accommodation" theme="dark" />
        </div>
      </div>
    </Section>
  );
};

export default Room;
