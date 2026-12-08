"use client";

import React from "react";

interface BookingBenefitsBarProps {
  benefits: string;
}

export default function BookingBenefitsBar({ benefits }: BookingBenefitsBarProps) {
  return (
    <div className="rounded-b-2xl bg-gradient-to-r from-[#fff0df] to-[#f4dcdf] px-5 py-4 font-open-sans text-sm leading-6 text-[#614b33] sm:text-base text-center">
      <p dangerouslySetInnerHTML={{ __html: benefits }} />
    </div>
  );
}
