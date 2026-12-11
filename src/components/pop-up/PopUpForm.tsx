"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { MdClose } from "react-icons/md";
import { useWebContext } from "@/src/context-api/WebContext";
import { landingPageData } from "@/src/app/(landing-page)/components/pagedata";
import Form1 from "../forms/Form1";

export default function PopUpForm() {
  const { isOpenFormPopUp, setIsOpenFormPopUp } = useWebContext();
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpenFormPopUp) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current
      ?.querySelector<HTMLInputElement>('input[name="name"]')
      ?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpenFormPopUp(false);
      if (event.key !== "Tab") return;
      const controls = Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>(
          'button:not(:disabled), input:not(:disabled), select:not(:disabled), [tabindex="0"]'
        ) ?? []
      ).filter((element) => element.getClientRects().length > 0);
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [isOpenFormPopUp, setIsOpenFormPopUp]);

  if (!isOpenFormPopUp) return null;

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) setIsOpenFormPopUp(false);
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Book Now"
        className="booking-modal relative w-full max-w-[410px] rounded-2xl bg-[#131C15] border border-[#2B3B2E] p-3 sm:p-4 text-[#FAF6EE] shadow-2xl"
      >
        <button
          type="button"
          onClick={() => setIsOpenFormPopUp(false)}
          aria-label="Close modal"
          className="absolute right-2.5 top-2.5 flex size-7 cursor-pointer items-center justify-center rounded-full bg-[#131C15] border border-[#2E3E31] text-[#FAF6EE] transition-colors hover:bg-[#E8BD3A] hover:text-[#131C15] hover:border-[#E8BD3A]"
        >
          <MdClose size={17} />
        </button>
        <div className="mb-2.5 flex justify-center border-b border-[#2E3E31] pb-2.5">
          <div className="rounded-2xl overflow-hidden">
            <Image
              src={landingPageData.hero.logo}
              alt="Amaltas Villa"
              width={149}
              height={160}
              className="w-[54px] h-auto object-contain transition-transform duration-700 ease-out hover:scale-105"
            />
          </div>
        </div>
        <div className="mb-3 text-center">
          <p className="font-display text-xl text-[#FAF6EE] leading-snug">
            Plan Your Corbett Getaway
          </p>
          <p className="mt-0.5 text-sm text-[#C9D1C8]">
            {landingPageData.hero.benefits}
          </p>
        </div>
        <Form1 gridView />
      </div>
    </div>
  );
}
