"use client";

import { useId, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import useBookingForm from "@/src/hooks/useBookingForm";
import { countries } from "@/src/utils/constent";
import { IoIosArrowDown } from "react-icons/io";
import {
  CalendarIcon,
  CallIcon,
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
    },
  });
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
              style={{ width: `${formData.countryCode.length + 2.5}ch` }}
              className="appearance-none pr-4"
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
