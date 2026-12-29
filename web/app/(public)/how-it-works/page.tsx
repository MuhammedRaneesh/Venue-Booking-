import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { HowItWorksAudienceTabs } from "@/components/how-it-works/HowItWorksAudienceTabs";
import { OwnerActionButton } from "@/components/how-it-works/OwnerActionButton";
import { FaqSection } from "@/components/landing/FaqSection";
import {
  BOOKING_RULES,
  BOOKING_STATUSES,
} from "@/lib/booking-constants";

export const metadata: Metadata = {
  title: "How It Works — Venuo",
  description:
    "Request a date. Pay after the owner says yes. Learn how booking requests, approvals, Razorpay payments, hourly and full-day formats, and cancellations work on Venuo.",
};

export default function HowItWorksPage() {
  const { minHourlyHours, cancellationWindowDays } = BOOKING_RULES;

  return (
    <div className="w-full bg-background">
      {/* 1 & 2. Left-aligned Intro + Audience Switch + Vertical Timeline */}
      <HowItWorksAudienceTabs />

      {/* 3. Booking Statuses (compact list using exact code status names) */}
      <section
        id="statuses"
        aria-labelledby="statuses-heading"
        className="w-full bg-background py-12 sm:py-16"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2
            id="statuses-heading"
            className="font-serif text-[26px] sm:text-[30px] leading-[1.2] font-semibold tracking-[-0.02em] text-foreground"
          >
            Booking statuses
          </h2>
          <p className="mt-2 text-[14.5px] leading-[1.6] text-muted-foreground max-w-xl">
            Every booking moves through these statuses in your account.
          </p>

          <dl className="mt-8 divide-y divide-border border-y border-border">
            {BOOKING_STATUSES.map((status) => (
              <div
                key={status.name}
                className="py-3.5 sm:py-4 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1.5 sm:gap-6 items-baseline"
              >
                <dt className="inline-flex items-center gap-2.5 text-[14px] font-semibold font-mono text-foreground">
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full shrink-0 ${status.dotClass}`}
                  />
                  <span>{status.name}</span>
                </dt>
                <dd className="text-[14px] leading-[1.6] text-muted-foreground">
                  {status.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 4. Hourly or full day (two plain columns) */}
      <section
        id="formats"
        aria-labelledby="formats-heading"
        className="w-full bg-background border-t border-border py-12 sm:py-16"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2
            id="formats-heading"
            className="font-serif text-[26px] sm:text-[30px] leading-[1.2] font-semibold tracking-[-0.02em] text-foreground"
          >
            Hourly or full day
          </h2>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12">
            <div className="border-t border-foreground/20 pt-5">
              <h3 className="font-serif text-[20px] font-semibold text-foreground">
                Hourly
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.65] text-muted-foreground max-w-[44ch]">
                Choose start and end time within opening hours, minimum{" "}
                {minHourlyHours} {minHourlyHours === 1 ? "hour" : "hours"}.
              </p>
            </div>

            <div className="border-t border-foreground/20 pt-5">
              <h3 className="font-serif text-[20px] font-semibold text-foreground">
                Full day
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.65] text-muted-foreground max-w-[44ch]">
                Book the whole date at the daily rate.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Cancelling a booking (date line ending at Event day, last 5 days shaded) */}
      <section
        id="cancellation"
        aria-labelledby="cancellation-heading"
        className="w-full bg-muted border-y border-border py-12 sm:py-16"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2
            id="cancellation-heading"
            className="font-serif text-[26px] sm:text-[30px] leading-[1.2] font-semibold tracking-[-0.02em] text-foreground"
          >
            Cancelling a booking
          </h2>
          <p className="mt-2.5 text-[14.5px] sm:text-[15px] leading-[1.65] text-muted-foreground max-w-2xl">
            Cancel online up to {cancellationWindowDays} days before your event,
            with a reason. Online cancellation closes after that.
          </p>

          {/* Visual date line ending at Event day with last 5 days shaded */}
          <div className="mt-8 rounded-xl border border-border bg-card p-5 sm:p-7">
            <div className="grid grid-cols-12 h-11 overflow-hidden rounded-lg border border-border">
              {/* Open cancellation window */}
              <div className="col-span-7 sm:col-span-8 bg-background flex items-center px-3 sm:px-4 text-[12px] sm:text-[13px] font-medium text-foreground">
                <span className="truncate">Online cancellation open</span>
              </div>

              {/* Last 5 days shaded */}
              <div className="col-span-5 sm:col-span-4 bg-coral-100 border-l-2 border-primary flex items-center justify-between px-3 sm:px-4 text-[12px] sm:text-[13px] font-semibold text-coral-800">
                <span className="truncate">Last {cancellationWindowDays} days</span>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-12 items-center text-[12px] text-muted-foreground">
              <span className="col-span-7 sm:col-span-8">Booking confirmed</span>
              <div className="col-span-5 sm:col-span-4 flex items-center justify-between gap-2">
                <span className="font-medium text-foreground">
                  {cancellationWindowDays} days before
                </span>
                <span className="font-semibold text-foreground">Event day</span>
              </div>
            </div>

            {/* TODO: Define refund policy (eligibility, platform fee refund rules, and Razorpay refund processing timeline) once implemented in backend/src/modules/booking/booking.service.ts. */}
            <p className="mt-5 pt-4 border-t border-border/80 text-[13px] text-muted-foreground">
              TODO: Refund terms are not yet defined in the backend. Confirm refund
              eligibility and timelines before launch.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Existing FAQ accordion */}
      <FaqSection />

      {/* 7. Closing band (1 primary button, 48px high, 8px corners, no arrows) */}
      <section
        aria-labelledby="closing-heading"
        className="w-full bg-muted border-t border-border py-12 sm:py-16"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2
              id="closing-heading"
              className="font-serif text-[26px] sm:text-[32px] leading-[1.2] font-semibold tracking-[-0.02em] text-foreground"
            >
              Ready to find your venue?
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <Link
              href="/venues"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-[#d93832] px-6 text-[14px] font-semibold tracking-[-0.01em] text-white shadow-[0_1px_2px_rgba(28,25,23,0.14),inset_0_1px_0_rgba(255,255,255,0.18)] hover:bg-[#c02d28] hover:shadow-[0_4px_12px_-3px_rgba(217,56,50,0.42),inset_0_1px_0_rgba(255,255,255,0.2)] active:bg-[#a62420] active:scale-[0.98] transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-muted"
            >
              Explore venues
            </Link>
            <OwnerActionButton variant="secondary" />
          </div>
        </div>
      </section>
    </div>
  );
}
