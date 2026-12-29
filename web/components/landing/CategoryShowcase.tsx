"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Layers } from "lucide-react";
import { useCategories } from "@/hooks/useCategories";
import { AccordionGallery } from "@/components/ui/AccordionGallery";
import { Reveal } from "./MotionPrimitives";

export function CategoryShowcase() {
  const { data: apiCategories = [], isLoading, isError, refetch } = useCategories();

  const categories = apiCategories.slice(0, 6);

  const galleryItems = useMemo(
    () =>
      categories.map((category) => ({
        image: category.image,
        label: category.name,
        description: category.description,
        link: `/venues?category=${encodeURIComponent(category.name)}`,
        alt: `${category.name} event venues`,
      })),
    [categories]
  );

  return (
    <section
      id="categories"
      className="w-full bg-muted border-y border-border py-12 sm:py-14"
      aria-label="Browse by space"
    >
      <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div className="max-w-lg">
            <h2 className="font-serif text-[24px] leading-[1.2] sm:text-[28px] lg:text-[30px] font-semibold tracking-tight text-foreground text-balance">
              Browse by space
            </h2>
            <p className="mt-1.5 text-[14px] leading-[1.55] text-muted-foreground text-pretty">
              <span className="hidden md:inline">
                Hover, focus, or click a space type to expand its preview and explore matching venues.
              </span>
              <span className="md:hidden">
                Tap a space type to explore matching venues.
              </span>
            </p>
          </div>

          <Link
            href="/venues"
            className="text-[13.5px] font-medium text-primary hover:text-coral-700 transition-colors inline-flex items-center gap-1 w-fit shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
          >
            <span>Explore all venues</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Loading state */}
        {isLoading && (
          <>
            <div className="grid grid-cols-2 gap-3 md:hidden" aria-busy="true">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="aspect-[4/3] rounded-2xl bg-card border border-border animate-pulse"
                />
              ))}
            </div>
            <div className="hidden md:flex gap-2.5 h-[390px]" aria-busy="true">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className={`rounded-2xl bg-card border border-border animate-pulse ${
                    idx === 2 ? "flex-[4]" : "flex-1"
                  }`}
                />
              ))}
            </div>
          </>
        )}

        {/* Error state */}
        {!isLoading && isError && (
          <div className="rounded-2xl border border-border bg-card p-8 sm:p-10 text-center max-w-lg mx-auto">
            <p className="text-sm font-medium text-foreground">
              Categories could not be loaded right now.
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-3 text-sm font-semibold text-primary hover:text-coral-700 underline underline-offset-4 cursor-pointer"
            >
              Try again
            </button>
          </div>
        )}

        {/* Empty state */}
        {!isLoading && !isError && galleryItems.length === 0 && (
          <div className="rounded-2xl border border-border bg-card p-8 sm:p-12 text-center max-w-lg mx-auto">
            <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-coral-100 text-primary">
              <Layers className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="font-serif text-xl font-semibold text-foreground">
              No venue categories published yet
            </h3>
            <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
              Add active categories from the Admin Console to display them here with Cloudinary imagery.
            </p>
            <Link
              href="/venues"
              className="mt-5 inline-flex h-10 items-center justify-center rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-coral-700 transition-colors"
            >
              Browse venues
            </Link>
          </div>
        )}

        {/* Live Data: 2-column grid on mobile, GSAP AccordionGallery on desktop */}
        {!isLoading && !isError && galleryItems.length > 0 && (
          <>
            <div className="grid grid-cols-2 gap-3 md:hidden">
              {galleryItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.link}
                  className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#1c1917] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-muted"
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="50vw"
                    className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#1c1917]/85 via-[#1c1917]/25 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute inset-x-3 bottom-3 font-serif text-[16px] leading-tight font-semibold text-white">
                    {item.label}
                  </span>
                </Link>
              ))}
            </div>

            <div className="hidden md:block">
              <AccordionGallery
                items={galleryItems}
                defaultIndex={Math.min(2, galleryItems.length - 1)}
                expandRatio={0.48}
                trigger="hover"
                overlayColor="#1c1917"
                accentColor="#d93832"
                textColor="#ffffff"
                grayscale={false}
                tilt={4}
                parallax={0.4}
                height={390}
                gap={10}
                radius={14}
              />
            </div>
          </>
        )}
      </Reveal>
    </section>
  );
}
