"use client";

import React from "react";
import Link from "next/link";
import { WhatsAppIcon, BookNowIcon } from "@/src/utils/icons";
import { contact } from "@/src/utils/constent";
import { useWebContext } from "@/src/context-api/WebContext";

interface SectionActionButtonsProps {
  section?: string;
  className?: string;
  compact?: boolean;
  theme?: "light" | "dark";
}

export const SectionActionButtons: React.FC<SectionActionButtonsProps> = ({
  className = "",
  theme = "light",
}) => {
  const { setIsOpenFormPopUp } = useWebContext();
  const isDark = theme === "dark";

  return (
    <div className={`flex flex-row items-center justify-center lg:justify-start gap-[12px] font-open-sans ${className}`}>
      {/* Enquire Now */}
      <Link
        href={contact.WhatsappCta}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn-click w-[140px] sm:w-[160px] h-[50px] px-[16px] py-[12px] rounded-[17px] border border-transparent font-normal font-open-sans text-[14px] leading-[20px] uppercase cursor-pointer shadow-xs hover:bg-transparent hover:border-white hover:shadow-none active:bg-transparent active:border-white active:shadow-none bg-white text-[#131C15] flex items-center justify-center gap-[8px] whitespace-nowrap shrink-0 ${
          isDark
            ? "hover:text-white active:text-white"
            : "hover:text-[#131C15] active:text-[#131C15]"
        }`}
      >
        <WhatsAppIcon className="w-4 h-4 shrink-0" />
        <span>Enquire Now</span>
      </Link>

      {/* Book Now */}
      <button
        type="button"
        onClick={() => setIsOpenFormPopUp(true)}
        className={`btn-click w-[140px] sm:w-[160px] h-[50px] px-[16px] py-[12px] rounded-[17px] border border-transparent font-normal font-open-sans text-[14px] leading-[20px] uppercase cursor-pointer shadow-sm bg-[#E8BD3A] text-[#131C15] hover:bg-transparent hover:border-white hover:shadow-none active:bg-transparent active:border-white active:shadow-none flex items-center justify-center gap-[8px] whitespace-nowrap shrink-0 ${
          isDark
            ? "hover:text-white active:text-white"
            : "hover:text-[#131C15] active:text-[#131C15]"
        }`}
      >
        <BookNowIcon className="w-3.5 h-3.5 shrink-0" />
        <span>Book Now</span>
      </button>
    </div>
  );
};

export default SectionActionButtons;
