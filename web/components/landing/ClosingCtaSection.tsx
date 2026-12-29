import React from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { Reveal } from "./MotionPrimitives";

export function ClosingCtaSection() {
  return (
    <section
      className="w-full bg-muted border-t border-border py-12 sm:py-14"
      aria-label="Explore venues"
    >
      <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border bg-card px-6 py-8 sm:px-10 sm:py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-lg">
            <h2 className="font-serif text-[24px] leading-[1.2] sm:text-[28px] lg:text-[30px] font-semibold tracking-tight text-foreground text-balance">
              Your next event deserves the right space.
            </h2>
            <p className="mt-1.5 text-[14px] leading-[1.55] text-muted-foreground">
              Search available spaces across Kerala by city, date, guest count, and category.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
            <Link
              href="/venues"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-[13.5px] font-semibold text-primary-foreground hover:bg-coral-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-muted"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              <span>Explore venues</span>
            </Link>

            <Link
              href="/onboarding/application"
              className="inline-flex h-10 items-center justify-center rounded-lg border border-input bg-card px-5 text-[13.5px] font-semibold text-foreground hover:bg-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-muted"
            >
              List your venue
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
