import React from "react";
import Image from "next/image";
import Link from "next/link";
import { OCCASION_ITEMS } from "@/lib/landing-data";
import { Reveal } from "./MotionPrimitives";

export function OccasionsSection() {
  return (
    <section
      className="w-full bg-background py-12 sm:py-14"
      aria-label="Browse by occasion"
    >
      <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-lg mb-7">
          <h2 className="font-serif text-[24px] leading-[1.2] sm:text-[28px] lg:text-[30px] font-semibold tracking-tight text-foreground text-balance">
            Browse by occasion
          </h2>
          <p className="mt-1.5 text-[14px] leading-[1.55] text-muted-foreground text-pretty">
            Start from the event you are planning and jump straight to matching venue types.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {OCCASION_ITEMS.map((item) => (
            <Link
              key={item.id}
              href={`/venues?category=${encodeURIComponent(item.category)}`}
              className="group relative flex flex-col justify-end min-h-[190px] sm:min-h-[210px] rounded-2xl overflow-hidden bg-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#1c1917]/86 via-[#1c1917]/30 to-transparent"
                aria-hidden="true"
              />
              <div className="relative z-10 p-5">
                <h3 className="font-serif text-[18px] sm:text-[19px] font-semibold text-white leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1 text-[13px] text-white/85 leading-relaxed line-clamp-2">
                  {item.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
