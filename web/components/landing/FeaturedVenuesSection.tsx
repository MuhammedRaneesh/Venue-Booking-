"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, MapPin, Users } from "lucide-react";
import { usePublicVenues, type PublicVenue } from "@/hooks/usePublicVenues";
import { Reveal } from "./MotionPrimitives";

function formatCity(venue: PublicVenue): string {
  const city = venue.location?.address?.city?.trim();
  const district = venue.location?.address?.district?.trim();
  if (city) return city;
  if (district) return district;
  return "Kerala";
}

function formatStartingPrice(venue: PublicVenue): string {
  const perDay = venue.pricing?.pricePerDay ?? 0;
  const perHour = venue.pricing?.pricePerHour ?? 0;
  if (perDay > 0) return `₹${perDay.toLocaleString("en-IN")}/day`;
  if (perHour > 0) return `₹${perHour.toLocaleString("en-IN")}/hr`;
  return "On request";
}

export function FeaturedVenuesSection() {
  const {
    data: venues = [],
    isLoading,
    isError,
    refetch,
  } = usePublicVenues({
    sort: "rating",
    limit: 6,
    page: 1,
  });

  return (
    <section
      id="featured"
      className="w-full bg-background py-12 sm:py-14"
      aria-label="Featured venues"
    >
      <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div className="max-w-lg">
            <h2 className="font-serif text-[24px] leading-[1.2] sm:text-[28px] lg:text-[30px] font-semibold tracking-tight text-foreground text-balance">
              Featured venues
            </h2>
            <p className="mt-1.5 text-[14px] leading-[1.55] text-muted-foreground">
              Approved halls, banquet rooms, and event spaces available for booking requests.
            </p>
          </div>

          <Link
            href="/venues"
            className="inline-flex items-center gap-1 text-[13.5px] font-medium text-primary hover:text-coral-700 transition-colors w-fit shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
          >
            <span>Explore all venues</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Loading skeleton: 6 balanced cards */}
        {isLoading && (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            aria-busy="true"
            aria-label="Loading featured venues"
          >
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-border bg-card overflow-hidden animate-pulse"
              >
                <div className="aspect-[16/10] w-full bg-muted" />
                <div className="p-4 space-y-3">
                  <div className="h-5 w-2/3 rounded bg-muted" />
                  <div className="h-3.5 w-1/2 rounded bg-muted" />
                  <div className="pt-3 border-t border-border flex items-center justify-between">
                    <div className="h-3.5 w-24 rounded bg-muted" />
                    <div className="h-4 w-20 rounded bg-muted" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error state */}
        {!isLoading && isError && (
          <div
            role="status"
            className="rounded-2xl border border-border bg-card p-8 text-center max-w-lg mx-auto"
          >
            <p className="text-[14px] font-medium text-foreground">
              Venues could not be loaded right now.
            </p>
            <p className="mt-1 text-[13px] text-muted-foreground">
              Check your connection and try again.
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-4 inline-flex h-9 items-center justify-center rounded-lg border border-input bg-background px-4 text-[13px] font-semibold text-foreground hover:bg-muted transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Try again
            </button>
          </div>
        )}

        {/* Honest empty state — zero invented venues, ratings, or prices */}
        {!isLoading && !isError && venues.length === 0 && (
          <div
            role="status"
            className="rounded-2xl border border-border bg-muted/40 p-8 sm:p-10 text-center max-w-xl mx-auto"
          >
            <span className="mx-auto mb-3.5 flex h-11 w-11 items-center justify-center rounded-xl bg-coral-100 text-primary">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="font-serif text-[20px] font-semibold text-foreground">
              No venues published yet
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-[1.6] text-muted-foreground max-w-md mx-auto">
              Approved venues added by owners appear here automatically. Browse the marketplace or list your own property to get started.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <Link
                href="/venues"
                className="inline-flex h-10 items-center justify-center rounded-lg border border-input bg-card px-5 text-[13.5px] font-semibold text-foreground hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Explore venues
              </Link>
              <Link
                href="/onboarding/application"
                className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-5 text-[13.5px] font-semibold text-primary-foreground hover:bg-coral-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                List your venue
              </Link>
            </div>
          </div>
        )}

        {/* Live data grid: up to 6 approved venues */}
        {!isLoading && !isError && venues.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {venues.slice(0, 6).map((venue) => {
              const city = formatCity(venue);
              const startingPrice = formatStartingPrice(venue);
              const hasCapacity = typeof venue.capacity === "number" && venue.capacity > 0;

              return (
                <Link
                  key={venue._id}
                  href={`/venues?search=${encodeURIComponent(venue.venueName)}`}
                  className="group flex flex-col rounded-2xl border border-border bg-card overflow-hidden transition-colors hover:border-foreground/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                    {venue.photos?.[0] ? (
                      <Image
                        src={venue.photos[0]}
                        alt={venue.venueName}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                        <Building2 className="h-9 w-9" aria-hidden="true" />
                      </div>
                    )}
                  </div>

                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-[18px] leading-snug font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                        {venue.venueName}
                      </h3>
                      <p className="mt-1 flex items-center gap-1.5 text-[13px] text-muted-foreground">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                        <span className="truncate">{city}</span>
                      </p>
                    </div>

                    <div className="pt-3 border-t border-border flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-[12.5px] text-muted-foreground tabular-nums">
                        <Users className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>
                          {hasCapacity
                            ? `Up to ${venue.capacity!.toLocaleString("en-IN")}`
                            : "On request"}
                        </span>
                      </span>

                      <span className="text-[14px] font-semibold text-foreground tabular-nums shrink-0">
                        {startingPrice}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </Reveal>
    </section>
  );
}
