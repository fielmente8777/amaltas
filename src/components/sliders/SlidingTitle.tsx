import {
  LuArmchair,
  LuWaves,
  LuFlame,
  LuTrees,
  LuBinoculars,
} from "react-icons/lu";
import { Container, Section } from "@/src/components/sectionComponants";

const icons = [LuTrees, LuArmchair, LuFlame, LuBinoculars, LuWaves];

export default function SlidingTitle({
  items,
}: {
  items: { title: string }[];
}) {
  return (
    <Section
      defaultPadding={false}
      className="bg-[#EADCC0] border-y border-sand-border py-6 sm:py-10"
    >
      <Container>
        <ul className="flex flex-wrap lg:flex-nowrap items-stretch justify-center gap-2.5 sm:gap-4">
          {items.map((item, index) => {
            const Icon = icons[index % icons.length];
            return (
              <li
                key={item.title}
                className="group flex w-full min-[480px]:w-[calc(50%-5px)] md:w-[calc(33.333%-11px)] lg:w-auto lg:flex-1 min-w-0 flex-col items-center justify-start rounded-2xl border border-[#2B3B2E] bg-[#131C15] px-4 py-4 sm:px-5 sm:py-6 text-center shadow-sm transition-all duration-300 motion-safe:hover:-translate-y-1 hover:border-[#E8BD3A]/50 hover:shadow-md"
              >
                <span className="mb-2.5 sm:mb-4 flex size-10 sm:size-12 shrink-0 items-center justify-center rounded-full border border-[#E8BD3A]/40 bg-[#E8BD3A]/15 text-[#E8BD3A] transition-transform duration-300 group-hover:scale-105">
                  <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <p className="max-w-[210px] font-dm-sans text-base font-medium leading-6 text-[#FAF6EE] sm:text-base">
                  {item.title}
                </p>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
