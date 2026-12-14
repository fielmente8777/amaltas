"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import useBookingForm from "@/src/hooks/useBookingForm";
import useClickOutside from "@/src/hooks/useClickOutside";
import { countries } from "@/src/utils/constent";
import { IoIosArrowDown } from "react-icons/io";
import {
  CalendarIcon,
  CallIcon,
  GuestsIcon,
  MailIcon,
  UserIcon,
  BookingCalenderIcon,
} from "@/src/utils/formIcons";

interface Form1Props {
  gridView?: boolean;
}

function dateValue(date: Date | null) {
  if (!date) return "";
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export default function Form1({ gridView = false }: Form1Props) {
  const id = useId();
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [isGuestOpen, setIsGuestOpen] = useState(false);
  const guestRef = useRef<HTMLDivElement>(null);
  const closeGuestPopover = useCallback(() => setIsGuestOpen(false), []);
  useClickOutside(guestRef, closeGuestPopover);

  useEffect(() => {
    if (!isGuestOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsGuestOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isGuestOpen]);

  const {
    isSubmitting,
    errors,
    handleSubmit,
    formData,
    handleChange,
    setFieldValue,
  } = useBookingForm({
    includeCheckIn: true,
    includeCheckOut: true,
    onSubmitSuccess: () => {
      setStartDate(null);
      setEndDate(null);
      setIsGuestOpen(false);
    },
  });
  const adults = Number(formData.adults || 2);
  const childrenCount = Number(formData.children || 0);
  const guestLabel = `${adults} ${adults === 1 ? "Adult" : "Adults"}${
    childrenCount > 0 ? `, ${childrenCount} ${childrenCount === 1 ? "Child" : "Children"}` : ""
  }`;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dateError = errors.checkIn || errors.checkOut;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`booking-form ${gridView ? "booking-form--popup" : "booking-form--banner"}`}
    >
      <div className="booking-field-group">
        <label className="sr-only" htmlFor={`${id}-name`}>
          Full Name
        </label>
        <div className="booking-field">
          <span aria-hidden="true">
            <UserIcon />
          </span>
          <input
            id={`${id}-name`}
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${id}-name-error` : undefined}
          />
        </div>
        {errors.name && (
          <span id={`${id}-name-error`} className="booking-error" role="alert">
            {errors.name}
          </span>
        )}
      </div>
      <div className="booking-field-group">
        <label className="sr-only" htmlFor={`${id}-phone`}>
          Ph Number
        </label>
        <div className="booking-field">
          <span aria-hidden="true">
            <CallIcon />
          </span>
          <div className="relative flex shrink-0 items-center">
            <label className="sr-only" htmlFor={`${id}-country`}>
              Country code
            </label>
            <select
              id={`${id}-country`}
              name="countryCode"
              autoComplete="tel-country-code"
              value={formData.countryCode}
              onChange={handleChange}
              style={{ width: `calc(${formData.countryCode.length}ch + 1.15rem)` }}
              className="appearance-none pr-3.5"
            >
              {countries.map((country, index) => (
                <option key={`${country.name}-${index}`} value={country.code} className="bg-[#FAF6EE] text-[#131C15]">
                  {country.code}
                </option>
              ))}
            </select>
            <IoIosArrowDown
              aria-hidden="true"
              className="pointer-events-none absolute right-0 text-xs"
            />
          </div>
          <input
            id={`${id}-phone`}
            type="tel"
            inputMode="tel"
            name="phone"
            autoComplete="tel-national"
            placeholder="Ph Number"
            value={formData.phone}
            onChange={handleChange}
            required
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${id}-phone-error` : undefined}
          />
        </div>
        {errors.phone && (
          <span id={`${id}-phone-error`} className="booking-error" role="alert">
            {errors.phone}
          </span>
        )}
      </div>
      <div className="booking-field-group">
        <label className="sr-only" htmlFor={`${id}-email`}>
          Email ID
        </label>
        <div className="booking-field">
          <span aria-hidden="true">
            <MailIcon />
          </span>
          <input
            id={`${id}-email`}
            type="email"
            name="email"
            autoComplete="email"
            placeholder="Email ID"
            value={formData.email}
            onChange={handleChange}
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${id}-email-error` : undefined}
          />
        </div>
        {errors.email && (
          <span id={`${id}-email-error`} className="booking-error" role="alert">
            {errors.email}
          </span>
        )}
      </div>
      <div className="booking-field-group relative" ref={guestRef}>
        <label className="sr-only" htmlFor={`${id}-guests`}>
          Guests
        </label>
        <button
          id={`${id}-guests`}
          type="button"
          onClick={() => setIsGuestOpen((prev) => !prev)}
          aria-expanded={isGuestOpen}
          aria-haspopup="dialog"
          className="booking-field w-full cursor-pointer text-left"
        >
          <span aria-hidden="true">
            <GuestsIcon />
          </span>
          <span className="min-w-0 flex-1 truncate text-[#4d4d4d] text-[15px]">
            {guestLabel}
          </span>
          <IoIosArrowDown
            aria-hidden="true"
            className={`shrink-0 text-xs text-[#4d4d4d] transition-transform duration-200 ${
              isGuestOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isGuestOpen && (
          <div
            role="dialog"
            aria-label="Select guests"
            className="absolute left-0 top-full z-[1000] mt-2 w-full min-w-[260px] rounded-2xl border border-black/10 bg-white p-5 text-[#131C15] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-sans text-base font-semibold text-[#131C15]">
                  Adults
                </p>
                <p className="font-sans text-xs text-[#6B635E]">Ages 13+</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setFieldValue("adults", String(Math.max(1, adults - 1)))
                  }
                  disabled={adults <= 1}
                  aria-label="Decrease adults"
                  className="flex size-8 items-center justify-center rounded-full border border-[#131C15]/25 text-base font-medium text-[#131C15] transition-colors hover:border-[#131C15] disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
                >
                  &minus;
                </button>
                <span className="w-5 text-center font-sans text-base font-semibold text-[#131C15]">
                  {adults}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setFieldValue("adults", String(Math.min(20, adults + 1)))
                  }
                  disabled={adults >= 20}
                  aria-label="Increase adults"
                  className="flex size-8 items-center justify-center rounded-full border border-[#131C15]/25 text-base font-medium text-[#131C15] transition-colors hover:border-[#131C15] disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            <div className="my-4 border-b border-[#131C15]/15" />

            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-sans text-base font-semibold text-[#131C15]">
                  Children
                </p>
                <p className="font-sans text-xs text-[#6B635E]">Ages 0–12</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setFieldValue("children", String(Math.max(0, childrenCount - 1)))
                  }
                  disabled={childrenCount <= 0}
                  aria-label="Decrease children"
                  className="flex size-8 items-center justify-center rounded-full border border-[#131C15]/25 text-base font-medium text-[#131C15] transition-colors hover:border-[#131C15] disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
                >
                  &minus;
                </button>
                <span className="w-5 text-center font-sans text-base font-semibold text-[#131C15]">
                  {childrenCount}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setFieldValue("children", String(Math.min(10, childrenCount + 1)))
                  }
                  disabled={childrenCount >= 10}
                  aria-label="Increase children"
                  className="flex size-8 items-center justify-center rounded-full border border-[#131C15]/25 text-base font-medium text-[#131C15] transition-colors hover:border-[#131C15] disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsGuestOpen(false)}
              className="mt-5 w-full cursor-pointer rounded-2xl bg-[#E8BD3A] py-2.5 font-sans text-sm font-semibold text-[#131C15] transition-colors hover:bg-[#d6ac2e]"
            >
              Done
            </button>
          </div>
        )}
      </div>
      <div className="booking-field-group">
        <label className="sr-only" htmlFor={`${id}-dates`}>
          Check-in &amp; out
        </label>
        <div className="booking-field">
          <span aria-hidden="true">
            <CalendarIcon />
          </span>
          <DatePicker
            id={`${id}-dates`}
            selectsRange
            startDate={startDate}
            endDate={endDate}
            onChange={([start, end]: [Date | null, Date | null]) => {
              setStartDate(start);
              setEndDate(end);
              setFieldValue("checkIn", dateValue(start));
              setFieldValue("checkOut", dateValue(end));
            }}
            placeholderText="Check-in & out"
            minDate={today}
            dateFormat="dd MMM yy"
            autoComplete="off"
            popperPlacement="bottom-end"
            popperClassName="booking-calendar"
            ariaInvalid={Boolean(dateError) ? "true" : "false"}
            ariaDescribedBy={dateError ? `${id}-dates-error` : undefined}
          />
        </div>
        {dateError && (
          <span id={`${id}-dates-error`} className="booking-error" role="alert">
            {dateError}
          </span>
        )}
      </div>
      <button type="submit" disabled={isSubmitting} className="booking-submit">
        <span aria-hidden="true">
          <BookingCalenderIcon />
        </span>
        {isSubmitting ? "Submitting..." : "Book Now"}
      </button>
    </form>
  );
}
