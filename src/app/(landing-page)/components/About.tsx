import { landingPageData } from "./pagedata";
import SectionActionButtons from "@/src/components/buttons/SectionActionButtons";
import LazyLoadedVideo from "@/src/components/Video/LazyLoadedVideo";
import { SectionWithContainer } from "@/src/components/sectionComponants";

export const About = () => (
  <SectionWithContainer
    sectionId="about"
    defaultPadding={false}
    sectionClassName="bg-dark-main text-[#FAF6EE] border-b border-[#2B3B2E]"
    containerClassName="pt-12 sm:pt-16 md:pt-[111px] pb-12 sm:pb-16 md:pb-24"
  >
    {/* Mobile Header: Eyebrow + H2 above image on < lg */}
    <div className="lg:hidden space-y-4 mb-6 sm:mb-8">
      <p className="text-[16px] tracking-[2.3px] uppercase text-[#E8BD3A] font-medium font-sans">
        {landingPageData.about.tag}
      </p>
      <h2 className="heading-h2 text-[#FAF6EE]">
        {landingPageData.about.heading}
      </h2>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-14 items-center">
      {/* Left Side: Same Video Component */}
      <div className="flex justify-center lg:justify-start">
        <div className="group/video relative w-full max-w-[648px] h-[240px] sm:h-[420px] lg:h-[600px] rounded-2xl overflow-hidden shadow-lg border border-[#2B3B2E]">
          <LazyLoadedVideo
            src={landingPageData.location.video?.src || "/location-video.mp4"}
            poster={
              landingPageData.location.video?.poster ||
              landingPageData.location.videoPlaceholder ||
              "/banner/image4.jpg"
            }
          />
        </div>
      </div>

      {/* Right Side: Heading + Description + Buttons */}
      <div className="space-y-5 sm:space-y-6">
        <div className="hidden lg:block space-y-4">
          <p className="text-[16px] tracking-[2.3px] uppercase text-[#E8BD3A] font-medium font-sans">
            {landingPageData.about.tag}
          </p>
          <h2 className="heading-h2 text-[#FAF6EE]">
            {landingPageData.about.heading}
          </h2>
        </div>

        <div className="space-y-4 text-[#C9D1C8] text-[18px] leading-relaxed font-sans">
          {landingPageData.about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <SectionActionButtons section="About" theme="dark" className="pt-2" />
      </div>
    </div>
  </SectionWithContainer>
);

export default About;
