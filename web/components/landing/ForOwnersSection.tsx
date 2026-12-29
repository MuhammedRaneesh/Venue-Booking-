import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Building2, CalendarClock, ClipboardCheck, Wallet } from "lucide-react";
import { LANDING_IMAGES } from "@/lib/landing-data";
import { Reveal } from "./MotionPrimitives";

const OWNER_CAPABILITIES = [
  {
    icon: Building2,
    title: "Showcase your venue clearly",
    description:
      "Add venue photos, guest capacity, amenities, and location details in one structured listing.",
  },
  {
    icon: ClipboardCheck,
    title: "Review complete booking requests",
    description:
      "Approve or reject incoming enquiries after checking guest count, event type, and requested date.",
  },
  {
    icon: CalendarClock,
    title: "Manage hours and pricing",
    description:
      "Set operating hours alongside hourly and full-day pricing to fit how you run your space.",
  },
  {
    icon: Wallet,
    title: "Track bookings and payouts",
    description:
      "Monitor pending requests, upcoming approved events, and net payout totals from the Host Console.",
  },
] as const;

export function ForOwnersSection() {
  return (
    <section
      id="owners"
      className="w-full bg-[#1c1917] text-white py-14 sm:py-16"
      aria-label="For venue owners"
    >
      <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="relative h-[240px] sm:h-[340px] lg:h-[380px] w-full overflow-hidden rounded-2xl border border-white/10 bg-black/20">
              <Image
                src={LANDING_IMAGES.owners}
                alt="Sunlit banquet hall set up with round tables and natural skylight"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <h2 className="font-serif text-[24px] leading-[1.2] sm:text-[28px] lg:text-[30px] font-semibold tracking-tight text-white text-balance">
                Run your venue business from one console.
              </h2>
              <p className="text-[14px] leading-[1.6] text-stone-300 max-w-prose">
                Whether you operate a wedding hall, banquet space, conference center, or open-air lawn, Venuo helps you present your property and handle booking enquiries without scattered messages.
              </p>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 pt-4 border-t border-white/10">
              {OWNER_CAPABILITIES.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title} className="flex flex-col gap-1">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#d93832]/20 text-[#f2a49e]">
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <h3 className="text-[13.5px] font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="text-[13px] leading-[1.55] text-stone-400">
                      {item.description}
                    </p>
                  </li>
                );
              })}
            </ul>

            <div className="pt-1">
              <Link
                href="/onboarding/application"
                className="inline-flex h-10 w-full sm:w-auto items-center justify-center rounded-lg bg-primary px-5 text-[13.5px] font-semibold text-primary-foreground hover:bg-coral-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-[#1c1917]"
              >
                List your venue
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
