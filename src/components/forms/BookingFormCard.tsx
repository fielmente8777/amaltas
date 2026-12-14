"use client";

import React from "react";
import Form1 from "./Form1";
import BookingBenefitsBar from "./BookingBenefitsBar";

interface BookingFormCardProps {
  id?: string;
  benefits: string;
}

/** Shared horizontal booking form card with white field wrapper and benefits/callback bar. */
export default function BookingFormCard({ id, benefits }: BookingFormCardProps) {
  return (
    <>
      <div
        id={id}
        className="w-full rounded-t-2xl bg-white p-3.5 shadow-[0_-8px_35px_rgba(0,0,0,0.06)] sm:p-4"
      >
        <Form1 />
      </div>
      <BookingBenefitsBar benefits={benefits} />
    </>
  );
}
