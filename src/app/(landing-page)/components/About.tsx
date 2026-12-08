import { landingPageData } from "./pagedata";
import SectionActionButtons from "@/src/components/buttons/SectionActionButtons";
import { SectionWithContainer } from "@/src/components/sectionComponants";

export const About = () => (
  <SectionWithContainer
    sectionId="about"
    defaultPadding={false}
    sectionClassName="bg-dark-main text-[#FAF6EE] border-b border-[#2B3B2E]"
    containerClassName="pt-12 sm:pt-16 md:pt-[111px] pb-12 sm:pb-16 md:pb-24"
  >
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-20 items-center">
      <div className="space-y-3 sm:space-y-4">
        <p className="text-base tracking-[2.3px] uppercase text-[#E8BD3A] font-medium font-dm-sans">{landingPageData.about.tag}</p>
        <h2 className="heading-h2 font-display font-normal text-[#FAF6EE] leading-tight">{landingPageData.about.heading}</h2>
      </div>
      <div className="space-y-4 text-[#C9D1C8] text-base md:text-lg leading-[26px] font-dm-sans">
        {landingPageData.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </div>
    <SectionActionButtons section="About" theme="dark" className="justify-center mt-8 sm:mt-10" />
  </SectionWithContainer>
);

export default About;
