"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { landingPageData } from "../../app/(landing-page)/components/pagedata";
import { contact } from "@/src/utils/constent";
import { WhatsAppIcon, BookNowIcon } from "@/src/utils/icons";
import { useWebContext } from "@/src/context-api/WebContext";
import { Container } from "@/src/components/sectionComponants";

const LandingNavbar = () => {
  const pathName = usePathname();
  const { setIsOpenFormPopUp } = useWebContext();

  if (pathName?.startsWith("/thank-you")) {
    return null;
  }

  return (
    <header className="absolute top-[15px] left-0 right-0 z-40 w-full bg-transparent">
      <Container className="flex items-center justify-between">
        {/* Logo */}
        <div className="bg-white rounded-lg sm:rounded-xl p-1 sm:p-1.5 shadow-md flex items-center justify-center border border-white/60 shrink-0 overflow-hidden">
          <Image
            src={landingPageData.hero.logo || "/logo-image1.png"}
            alt="Amaltas Logo"
            width={149}
            height={160}
            priority
            className="w-[58px] sm:w-[74px] h-auto object-contain"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-[8px] sm:gap-[12px]">
          {/* Enquire Now */}
          <Link
            href={contact.WhatsappCta}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Enquire on WhatsApp"
            className="btn-click w-[50px] sm:w-[160px] h-[50px] p-0 sm:px-[16px] sm:py-[12px] rounded-[17px] border border-transparent bg-white text-[#131C15] hover:bg-transparent hover:border-white hover:text-white hover:shadow-none active:bg-transparent active:border-white active:text-white active:shadow-none text-[14px] leading-[20px] uppercase font-open-sans font-normal shadow-sm flex items-center justify-center sm:gap-[8px] shrink-0 cursor-pointer"
          >
            <WhatsAppIcon className="w-[24px] h-[24px] sm:w-4 sm:h-4 shrink-0" />
            <span className="hidden sm:inline whitespace-nowrap">Enquire Now</span>
          </Link>

          {/* Book Now */}
          <button
            type="button"
            onClick={() => setIsOpenFormPopUp(true)}
            aria-label="Book Now"
            className="btn-click w-[50px] sm:w-[160px] h-[50px] p-0 sm:px-[16px] sm:py-[12px] rounded-[17px] border border-transparent bg-[#E8BD3A] text-[#131C15] hover:bg-transparent hover:border-white hover:text-white hover:shadow-none active:bg-transparent active:border-white active:text-white active:shadow-none text-[14px] leading-[20px] uppercase font-open-sans font-normal shadow-sm flex items-center justify-center sm:gap-[8px] shrink-0 cursor-pointer"
          >
            <BookNowIcon className="w-[20px] h-[20px] sm:w-3.5 sm:h-3.5 shrink-0" />
            <span className="hidden sm:inline whitespace-nowrap">Book Now</span>
          </button>
        </div>
      </Container>
    </header>
  );
};

export default LandingNavbar;
