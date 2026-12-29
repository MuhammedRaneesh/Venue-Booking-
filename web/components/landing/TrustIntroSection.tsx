import React from "react";
import { Reveal } from "./MotionPrimitives";

export function TrustIntroSection() {
  return (
    <section
      className="w-full bg-muted border-y border-border py-10 sm:py-12"
      aria-label="About Venuo"
    >
      <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-[22px] leading-[1.25] sm:text-[26px] font-semibold tracking-tight text-foreground text-balance">
              One place to compare venues and request dates.
            </h2>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <h3 className="text-[13.5px] font-semibold text-foreground">
                Reviewed listings
              </h3>
              <p className="mt-1 text-[13px] leading-[1.55] text-muted-foreground">
                Hosts and properties are reviewed before going live.
              </p>
            </div>
            <div>
              <h3 className="text-[13.5px] font-semibold text-foreground">
                Direct enquiries
              </h3>
              <p className="mt-1 text-[13px] leading-[1.55] text-muted-foreground">
                Send guest counts, dates, and setup notes straight to owners.
              </p>
            </div>
            <div>
              <h3 className="text-[13.5px] font-semibold text-foreground">
                Clear pricing
              </h3>
              <p className="mt-1 text-[13px] leading-[1.55] text-muted-foreground">
                See hourly and full-day rates before you request a booking.
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
