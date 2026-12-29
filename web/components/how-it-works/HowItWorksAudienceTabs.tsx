"use client";

import React, { useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  BOOKING_RULES,
  calculateBookingTotal,
} from "@/lib/booking-constants";
import {
  GuestStepPreview,
  OwnerStepPreview,
  type GuestPreviewKind,
  type OwnerPreviewKind,
} from "./HowItWorksPreviews";
import { VENUO_EASE } from "@/components/landing/MotionPrimitives";
import { cn } from "@/lib/utils";

type Audience = "booking" | "owner";

interface GuestStep {
  id: string;
  number: string;
  title: string;
  description: string;
  note?: string;
  preview: GuestPreviewKind;
  /** Segment below this node is solid red after approval, dashed before it. */
  segmentStyle?: "dashed" | "solid";
  nodeState: "pre" | "post";
}

interface OwnerStep {
  id: string;
  number: string;
  title: string;
  description: string;
  note?: string;
  preview: OwnerPreviewKind;
  segmentStyle?: "dashed" | "solid";
  nodeState: "pre" | "post";
}

const EXAMPLE = calculateBookingTotal(BOOKING_RULES.exampleVenueAmount);

const GUEST_STEPS: readonly GuestStep[] = [
  {
    id: "find",
    number: "01",
    title: "Find a venue",
    description:
      "Search approved wedding halls, banquet rooms, and event spaces across Kerala by city, date, guest count, and category.",
    preview: "find",
    segmentStyle: "dashed",
    nodeState: "pre",
  },
  {
    id: "request",
    number: "02",
    title: "Send your request",
    description:
      "Choose your preferred date, time slot, guest count, and event type, then submit your booking request directly to the owner.",
    note: "No payment yet",
    preview: "request",
    segmentStyle: "dashed",
    nodeState: "pre",
  },
  {
    id: "review",
    number: "03",
    title: "Owner reviews it",
    description:
      "The venue owner checks your date and requirements and marks the request as approved or rejected inside their console.",
    preview: "review",
    segmentStyle: "solid",
    nodeState: "post",
  },
  {
    id: "pay",
    number: "04",
    title: "Pay and confirm",
    description: `Example: venue ₹${EXAMPLE.venueAmount.toLocaleString("en-IN")} + platform fee (${BOOKING_RULES.platformFeePercent}%) ₹${EXAMPLE.platformFee.toLocaleString("en-IN")} = ₹${EXAMPLE.totalAmount.toLocaleString("en-IN")}.`,
    note: "Pay online through Razorpay",
    preview: "pay",
    nodeState: "post",
  },
];

const OWNER_STEPS: readonly OwnerStep[] = [
  {
    id: "apply",
    number: "01",
    title: "Submit your host application",
    description:
      "Create an account and share your contact, identity, and venue business details through the onboarding form.",
    preview: "apply",
    segmentStyle: "dashed",
    nodeState: "pre",
  },
  {
    id: "admin-review",
    number: "02",
    title: "Admin review",
    description:
      "The Venuo team reviews your application and submitted venue details before your listings appear publicly.",
    preview: "admin-review",
    segmentStyle: "solid",
    nodeState: "post",
  },
  {
    id: "publish",
    number: "03",
    title: "Publish your venue and rates",
    description:
      "Upload photos, set seating capacity, amenities, working days, operating hours, and hourly or full-day pricing.",
    preview: "publish",
    segmentStyle: "solid",
    nodeState: "post",
  },
  {
    id: "manage",
    number: "04",
    title: "Review requests and track payouts",
    description:
      "Approve or reject incoming booking requests with full guest context and monitor confirmed bookings and payouts from the host console.",
    preview: "manage",
    nodeState: "post",
  },
];

const TABS: readonly { id: Audience; label: string }[] = [
  { id: "booking", label: "I'm booking" },
  { id: "owner", label: "I own a venue" },
];

export function HowItWorksAudienceTabs() {
  const [audience, setAudience] = useState<Audience>("booking");
  const prefersReducedMotion = useReducedMotion();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleTabKeyDown = (index: number, e: React.KeyboardEvent<HTMLButtonElement>) => {
    let nextIndex = index;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      nextIndex = (index + 1) % TABS.length;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      nextIndex = (index - 1 + TABS.length) % TABS.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = TABS.length - 1;
    } else {
      return;
    }
    e.preventDefault();
    const target = TABS[nextIndex];
    setAudience(target.id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <>
      {/* 1. Intro (left aligned) + Audience Switch */}
      <section
        aria-labelledby="how-it-works-intro-heading"
        className="w-full bg-background pt-12 pb-10 sm:pt-16 sm:pb-12"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h1
            id="how-it-works-intro-heading"
            className="font-serif text-[32px] leading-[1.14] sm:text-[42px] lg:text-[48px] font-bold tracking-[-0.025em] text-foreground max-w-2xl text-balance"
          >
            Request a date. Pay after the owner says yes.
          </h1>
          <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.6] text-muted-foreground max-w-xl">
            Sending a booking request costs nothing.
          </p>

          {/* High-contrast accessible segmented switch */}
          <div
            role="tablist"
            aria-label="Choose your journey"
            className="mt-8 inline-flex rounded-full border border-[#e6e4e1] bg-[#f4f3f1] p-1 shadow-[inset_0_1px_2px_rgba(28,25,23,0.04)]"
          >
            {TABS.map((tab, index) => {
              const active = audience === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  id={`tab-${tab.id}`}
                  type="button"
                  role="tab"
                  tabIndex={active ? 0 : -1}
                  aria-selected={active}
                  aria-controls={`panel-${tab.id}`}
                  onClick={() => setAudience(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(index, e)}
                  className={cn(
                    "relative h-10 px-5 rounded-full text-[13.5px] tracking-[-0.01em] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-[#f4f3f1]",
                    active
                      ? "text-white font-semibold"
                      : "text-[#57534e] font-medium hover:text-[#1c1917]"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="how-it-works-switch"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 450, damping: 36 }
                      }
                      className="absolute inset-0 rounded-full bg-[#1c1917] shadow-[0_2px_8px_-2px_rgba(28,25,23,0.32),inset_0_1px_0_rgba(255,255,255,0.12)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Vertical Timeline (dashed before approval, solid red after) */}
      <section
        aria-label={
          audience === "booking"
            ? "Steps for guests booking a venue"
            : "Steps for venue owners"
        }
        className="w-full bg-muted border-y border-border py-12 sm:py-16"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-8 text-[12px] text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="w-6 border-t-2 border-dashed border-foreground/30"
              />
              <span>Before approval</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="w-6 border-t-2 border-solid border-primary"
              />
              <span>After approval</span>
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={audience}
              id={`panel-${audience}`}
              role="tabpanel"
              aria-labelledby={`tab-${audience}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: VENUO_EASE }}
            >
              <ol className="list-none p-0 m-0">
                {(audience === "booking" ? GUEST_STEPS : OWNER_STEPS).map((step) => {
                  const isPost = step.nodeState === "post";
                  return (
                    <li
                      key={step.id}
                      className="relative grid grid-cols-[36px_1fr] gap-x-4 sm:gap-x-6 pb-10 last:pb-0"
                    >
                      {/* Connector column */}
                      <div className="relative flex flex-col items-center">
                        <span
                          className={cn(
                            "relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold tabular-nums",
                            isPost
                              ? "bg-primary text-primary-foreground"
                              : "border-2 border-dashed border-foreground/30 bg-card text-foreground"
                          )}
                        >
                          {step.number}
                        </span>

                        {step.segmentStyle && (
                          <span
                            aria-hidden="true"
                            className={cn(
                              "mt-1 w-0 flex-1 border-l-2",
                              step.segmentStyle === "solid"
                                ? "border-solid border-primary"
                                : "border-dashed border-foreground/25"
                            )}
                          />
                        )}
                      </div>

                      {/* Text left, static preview right (stacked under text on mobile) */}
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start pt-0.5">
                        <div className="md:col-span-6 space-y-2">
                          <h2 className="font-serif text-[22px] sm:text-[24px] leading-snug font-semibold tracking-[-0.015em] text-foreground">
                            {step.title}
                          </h2>
                          <p className="text-[14.5px] leading-[1.65] text-muted-foreground max-w-[46ch]">
                            {step.description}
                          </p>
                          {step.note && (
                            <p className="pt-1 text-[13px] font-medium text-foreground">
                              {step.note}
                            </p>
                          )}
                        </div>

                        <div className="md:col-span-6">
                          {audience === "booking" ? (
                            <GuestStepPreview kind={step.preview as GuestPreviewKind} />
                          ) : (
                            <OwnerStepPreview kind={step.preview as OwnerPreviewKind} />
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
