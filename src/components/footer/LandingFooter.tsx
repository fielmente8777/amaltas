"use client";

import React from "react";
import Image from "next/image";
import BookingFormCard from "@/src/components/forms/BookingFormCard";
import { landingPageData } from "@/src/app/(landing-page)/components/pagedata";
import { FooterLocationIcon, PhoneIcon, EmailIcon } from "@/src/utils/icons";
import { contact } from "@/src/utils/constent";

export const LandingFooter: React.FC = () => {
  return (
    <footer className="w-full font-sans max_screen_width">
      {/* Dark Green Booking Form Banner Strip Above Footer */}
      <div id="booking-form" className="w-full bg-[#131C15] py-5 sm:py-10 md:py-12 border-b border-[#E8BD3A]/30">
        <div className="max_width !max-w-[1440px] xl:!px-6">
          <div className="flex flex-col text-left">
            <BookingFormCard benefits={landingPageData.hero.benefits} />
          </div>
        </div>
      </div>

      {/* Main Footer Info (Height: Hug 294px, Width: 1440px max, Background: #EADCC0) */}
      <div className="w-full bg-[#EADCC0] border-t border-[#BBAF98]">
        <div className="max_width py-6 sm:py-10 md:py-12 flex flex-col md:flex-row md:items-center justify-between gap-5 md:gap-8 font-sans">
          {/* Column 1: Logo (Width: 149px, Height: 160px) */}
          <div className="flex items-center">
            <div className="relative w-[120px] h-[130px] sm:w-[149px] sm:h-[160px] rounded-2xl overflow-hidden shrink-0">
              <Image
                src="/logo-image1.png"
                alt="Amaltas Logo"
                fill
                className="object-contain transition-transform duration-700 ease-out hover:scale-105"
              />
            </div>
          </div>

          {/* Column 2: Location */}
          <div className="space-y-1.5 sm:space-y-2 max-w-[340px]">
            <p className="font-sans font-medium text-[13px] uppercase tracking-[2px] text-[#8F6226]">
              Location
            </p>
            <div className="flex items-start gap-2.5 text-[18px] leading-relaxed text-[#374238] font-sans">
              <span className="mt-1.5 text-[#8F6226] shrink-0">
                <FooterLocationIcon className="w-[18px] h-[18px]" />
              </span>
              <p className="leading-relaxed">
                {landingPageData.contact.location}
              </p>
            </div>
          </div>

          {/* Column 3: Contact */}
          <div className="space-y-1.5 sm:space-y-2">
            <p className="font-sans font-medium text-[13px] uppercase tracking-[2px] text-[#8F6226]">
              Contact
            </p>
            <div className="space-y-1.5 sm:space-y-2 text-[18px] leading-relaxed text-[#374238] font-sans">
              <div className="flex items-center gap-2.5">
                <span className="text-[#8F6226] shrink-0">
                  <PhoneIcon className="w-[18px] h-[18px]" />
                </span>
                <div className="flex flex-wrap gap-x-1">
                  {contact.phone.map((phone, index) => (
                    <span key={phone} className="whitespace-nowrap">
                      <a
                        href={`tel:${phone.replace(/[\s-]/g, "")}`}
                        className="hover:text-[#131C15] transition-colors"
                      >
                        {phone.trim()}
                      </a>
                      {index < contact.phone.length - 1 ? "," : null}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-[#8F6226] shrink-0">
                  <EmailIcon className="w-[18px] h-[18px]" />
                </span>
                <a
                  href={`mailto:${contact.email}`}
                  className="hover:text-[#131C15] transition-colors"
                >
                  {contact.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sub-Footer Bar (Primary Color #131C15, Height: 53px, Padding: px-6 md:px-16) */}
      <div className="w-full bg-[#131C15] min-h-[44px] sm:h-[53px] py-2.5 sm:py-0 flex flex-col sm:flex-row items-center justify-between text-[14px] text-white/90 font-dm-sans border-t border-[#131C15] gap-1 sm:gap-0 text-center sm:text-left">
        <div className="max_width flex flex-col sm:flex-row items-center justify-between gap-1">
        <p>© 2026 AMALTAS. All rights reserved.</p>
        <p>Powered by Fielmente</p>
        </div>
      </div>
    </footer>
  );
};

export default LandingFooter;
