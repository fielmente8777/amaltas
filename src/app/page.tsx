import LandingNavbar from "../components/navbar/LandingNavbar";
import ImageB from "../components/banners/Image";
import SlidingTitle from "../components/sliders/SlidingTitle";
import BookingFormCard from "../components/forms/BookingFormCard";
import { SectionWithContainer } from "../components/sectionComponants";
import { landingPageData } from "./(landing-page)/components/pagedata";
import { About } from "./(landing-page)/components/About";
import { Room } from "./(landing-page)/components/Room";
import { Experience } from "./(landing-page)/components/Experience";
import { Dining } from "./(landing-page)/components/Dining";
import { Gallery } from "./(landing-page)/components/Gallery";
import { Location } from "./(landing-page)/components/Location";
import { Faqs } from "./(landing-page)/components/Faqs";
import { Reviews } from "./(landing-page)/components/Reviews";
import { LandingFooter } from "./(landing-page)/components/LandingFooter";

export default function LandingPage() {
  return (

      <main className="min-h-screen w-full bg-bg-main text-dark-main font-sans">
        {/* Header Navigation */}
        <LandingNavbar />

        {/* Hero Image Swiper Banner */}
        <ImageB hero={landingPageData.hero} />

        {/* Horizontal Booking Form Strip & Benefits Disclaimer */}
        <SectionWithContainer
          defaultPadding={false}
          reveal={false}
          sectionClassName="relative flow-root bg-dark-main pb-5 sm:pb-7"
          containerClassName="relative z-30 -mt-12 sm:-mt-14 flex flex-col !max-w-[1440px] xl:!px-6"
        >
          <BookingFormCard id="form" benefits={landingPageData.hero.benefits} />
        </SectionWithContainer>

        <SlidingTitle items={landingPageData.step} />

        {/* Remaining Landing Page Sections */}
        <About />
        <Gallery />
        <Room />
        <Experience />
        <Dining />
        <Location />
        <Reviews />
        <Faqs />
        <LandingFooter />
      </main>
  );
}
