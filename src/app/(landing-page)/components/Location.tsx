"use client";

import React from "react";
import Image from "next/image";
import { landingPageData } from "./pagedata";
import { LocationPinIcon } from "@/src/utils/icons";
import SectionActionButtons from "@/src/components/buttons/SectionActionButtons";
import LazyLoadedMap from "@/src/components/map/LazyLoadedMap";
import { Section } from "@/src/components/sectionComponants";

export const Location: React.FC = () => {
  return (
    <Section className="w-full bg-[#EADCC0] py-8 sm:py-12 md:py-24 border-b border-[#BBAF98]">
      <div className="max_width space-y-4 sm:space-y-8 md:space-y-10">
        {/* Mobile Header (visible on < lg) */}
        <div className="block lg:hidden space-y-2 sm:space-y-4 text-left">
          <p className="text-[16px] uppercase tracking-[2.3px] text-[#8F6226] font-medium font-sans">
            {landingPageData.location.tag}
          </p>
          <h2
            className="heading-h2 text-[#131C15]"
            dangerouslySetInnerHTML={{
              __html: landingPageData.location.heading,
            }}
          />
          <p className="text-[18px] leading-relaxed text-[#374238] font-sans">
            {landingPageData.location.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-14 items-center">
          {/* Left Side: Desktop Header + Address & Distance Table */}
          <div className="order-2 lg:order-1 lg:col-span-6 space-y-3 sm:space-y-6">
            <div className="hidden lg:block space-y-4">
              <p className="text-[16px] uppercase tracking-[2.3px] text-[#8F6226] font-medium font-sans">
                {landingPageData.location.tag}
              </p>

              <h2
                className="heading-h2 text-[#131C15]"
                dangerouslySetInnerHTML={{
                  __html: landingPageData.location.heading,
                }}
              />
              <p className="text-[18px] leading-relaxed text-[#374238] font-sans">
                {landingPageData.location.description}
              </p>
            </div>

            <div className="flex items-center gap-2 text-[18px] leading-relaxed text-[#374238] font-sans pt-1 lg:pt-0">
              <span className="shrink-0">
                <LocationPinIcon />
              </span>
              <p className="whitespace-normal">
                {landingPageData.location.address}
              </p>
            </div>

            {/* Distance Matrix Table (No Icons, Clean Horizontal Border Dividers) */}
            <div className="border-y divide-y border-[#BBAF98] divide-[#BBAF98] text-[18px] font-sans">
              {landingPageData.location.matrix.map((row, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between py-2 sm:py-3.5"
                >
                  <span className="text-[#374238] font-normal">
                    {row.place}
                  </span>
                  <span className="text-[#8F6226] font-medium">
                    {row.distance}
                  </span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <SectionActionButtons section="Location" className="pt-1 sm:pt-2" />
          </div>

          {/* Right Side / Mobile Top: Embedded Google Map */}
          <div className="order-1 lg:order-2 lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[648px] h-[250px] sm:h-[420px] lg:h-[600px] rounded-2xl overflow-hidden shadow-lg border border-[#BBAF98]">
              <LazyLoadedMap src={landingPageData.location.mapUrl} />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Location;
