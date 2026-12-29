"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { StepVisual, type StepVisualKey } from "./HowItWorksVisuals";
import { VENUO_EASE } from "./MotionPrimitives";

interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
  visual: StepVisualKey;
}

const STEPS: readonly HowItWorksStep[] = [
  {
    number: "01",
    title: "Discover Your Venue",
    description:
      "Explore a variety of event venues and find spaces that match your location, occasion, guest count, and preferences.",
    visual: "discover",
  },
  {
    number: "02",
    title: "Compare Your Options",
    description:
      "Explore venue photos, facilities, capacity, location, pricing, and important details before making your decision.",
    visual: "compare",
  },
  {
    number: "03",
    title: "Send Your Enquiry",
    description:
      "Choose your preferred event date, share your requirements, and send an enquiry directly through VENUO.",
    visual: "enquiry",
  },
  {
    number: "04",
    title: "Confirm and Celebrate",
    description:
      "Connect with the venue owner, finalise the details, and proceed with your booking according to the venue's confirmation process.",
    visual: "celebrate",
  },
] as const;

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="how-it-works"
      className="w-full bg-muted border-y border-border py-14 sm:py-16 lg:py-20"
      aria-labelledby="how-it-works-heading"
    >
      <div
        ref={sectionRef}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={isInView || prefersReducedMotion ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.4, ease: VENUO_EASE }}
          className="max-w-2xl mb-10 sm:mb-12"
        >
          <p className="text-[11.5px] font-semibold tracking-[0.12em] uppercase text-primary mb-2.5">
            HOW IT WORKS
          </p>
          <h2
            id="how-it-works-heading"
            className="font-serif text-[26px] leading-[1.18] sm:text-[32px] lg:text-[36px] font-semibold tracking-[-0.02em] text-foreground text-balance"
          >
            Your perfect venue, in four simple steps.
          </h2>
          <p className="mt-2.5 text-[14.5px] sm:text-[15px] leading-[1.6] text-muted-foreground max-w-xl text-pretty">
            From discovering the right space to confirming your event, VENUO makes finding and booking a venue simple.
          </p>
        </motion.div>

        {/* Connected 4-Step Timeline */}
        <div className="relative">
          {/* Desktop horizontal connecting rail */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[18px] left-[18px] right-[12.5%] h-px bg-border"
          >
            <motion.div
              initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
              animate={isInView || prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 0.9, ease: VENUO_EASE, delay: 0.12 }}
              className="h-full w-full origin-left bg-primary/55"
            />
          </div>

          {/* Mobile vertical connecting rail */}
          <div
            aria-hidden="true"
            className="sm:hidden absolute top-[18px] bottom-8 left-[17px] w-px bg-border"
          >
            <motion.div
              initial={prefersReducedMotion ? { scaleY: 1 } : { scaleY: 0 }}
              animate={isInView || prefersReducedMotion ? { scaleY: 1 } : { scaleY: 0 }}
              transition={{ duration: 0.85, ease: VENUO_EASE, delay: 0.12 }}
              className="h-full w-full origin-top bg-primary/55"
            />
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-x-7 sm:gap-y-10 lg:gap-6 list-none p-0 m-0">
            {STEPS.map((step, index) => (
              <motion.li
                key={step.number}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={
                  isInView || prefersReducedMotion
                    ? { opacity: 1, y: 0 }
                    : undefined
                }
                transition={{
                  duration: 0.42,
                  delay: prefersReducedMotion ? 0 : 0.08 + index * 0.09,
                  ease: VENUO_EASE,
                }}
                className="group relative flex sm:flex-col items-start gap-4 sm:gap-5 min-w-0"
              >
                {/* Step Number Node */}
                <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-coral-200 bg-card text-[12.5px] font-semibold text-primary tabular-nums shadow-[0_1px_2px_rgba(28,25,23,0.06)] transition-colors duration-200 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                  {step.number}
                </div>

                {/* Content Column */}
                <div className="min-w-0 flex-1 flex flex-col gap-4">
                  <StepVisual kind={step.visual} />

                  <div className="min-w-0">
                    <h3 className="font-serif text-[18.5px] sm:text-[19px] font-semibold leading-snug tracking-[-0.01em] text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-[1.6] text-muted-foreground text-pretty">
                      {step.description}
                    </p>
                  </div>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>

        {/* Bottom CTA Band */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={isInView || prefersReducedMotion ? { opacity: 1, y: 0 } : undefined}
          transition={{
            duration: 0.4,
            delay: prefersReducedMotion ? 0 : 0.36,
            ease: VENUO_EASE,
          }}
          className="mt-12 sm:mt-14 pt-8 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-5"
        >
          <div className="max-w-lg">
            <h3 className="font-serif text-[21px] sm:text-[24px] font-semibold tracking-[-0.015em] text-foreground leading-snug">
              Ready to find your perfect venue?
            </h3>
            <p className="mt-1 text-[14px] leading-[1.55] text-muted-foreground">
              Explore spaces that bring your next event to life.
            </p>
          </div>

          <Link
            href="/venues"
            className="inline-flex h-10 w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-primary px-5 text-[13.5px] font-semibold text-primary-foreground hover:bg-coral-700 active:bg-coral-800 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-muted"
          >
            <span>Explore Venues</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
