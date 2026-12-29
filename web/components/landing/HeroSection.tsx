"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { useCategories } from "@/hooks/useCategories";
import { LANDING_IMAGES } from "@/lib/landing-data";
import { DatePickerField } from "@/components/search/DatePickerField";
import { LocationPickerField } from "@/components/search/LocationPickerField";
import { VENUO_EASE } from "./MotionPrimitives";

export function HeroSection() {
  const router = useRouter();
  const { data: categories = [] } = useCategories();

  const [city, setCity] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (city.trim()) params.set("city", city.trim());
    if (date.trim()) params.set("date", date.trim());
    if (guests.trim()) params.set("minCapacity", guests.trim());
    if (category.trim()) params.set("category", category.trim());

    const query = params.toString();
    router.push(query ? `/venues?${query}` : "/venues");
  };

  return (
    <section
      id="top"
      className="w-full bg-background"
      aria-label="Hero and venue search"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-4 sm:pt-5 pb-12 sm:pb-14">
        {/* Compact Photo-led Hero Frame proportioned for laptop viewports */}
        <div className="relative w-full min-h-[290px] sm:min-h-[360px] lg:min-h-[400px] rounded-2xl overflow-hidden bg-foreground flex flex-col justify-end">
          <Image
            src={LANDING_IMAGES.hero}
            alt="Grand Kerala wedding and event hall lit by warm chandeliers and timber balconies"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 95vw, 1280px"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#1c1917]/86 via-[#1c1917]/32 to-[#1c1917]/8"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: VENUO_EASE }}
            className="relative z-10 p-5 sm:p-8 lg:p-10 max-w-xl flex flex-col gap-2"
          >
            <h1 className="font-serif text-[28px] leading-[1.16] sm:text-[38px] lg:text-[42px] lg:leading-[1.12] font-bold tracking-[-0.02em] text-white text-balance">
              Find the right space for your event.
            </h1>
            <p className="text-[14px] sm:text-[15.5px] leading-[1.55] text-white/90 text-pretty">
              Request dates at wedding halls, banquet rooms and event spaces across Kerala, directly from venue owners.
            </p>
          </motion.div>
        </div>

        {/* Sleek Unified Marketplace Search Bar (Airbnb / Peerspace style) */}
        <motion.form
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: 0.06, ease: VENUO_EASE }}
          onSubmit={handleSubmit}
          aria-label="Search event venues"
          className="relative z-20 mx-auto mt-4 lg:-mt-7 lg:max-w-4xl rounded-2xl lg:rounded-full border border-border bg-card p-2 shadow-[0_12px_32px_-16px_rgba(28,25,23,0.22)]"
        >
          <div className="flex flex-col lg:flex-row lg:items-center gap-1 lg:gap-0">
            {/* Location Combobox */}
            <LocationPickerField
              value={city}
              onChange={setCity}
              variant="hero"
              label="Location"
              placeholder="Search city or district"
            />

            <span className="hidden lg:block h-7 w-px bg-border shrink-0" aria-hidden="true" />

            {/* Date Picker (shadcn Popover + Calendar) */}
            <DatePickerField
              value={date}
              onChange={setDate}
              variant="hero"
              label="Date"
              placeholder="Add date"
              align="center"
            />

            <span className="hidden lg:block h-7 w-px bg-border shrink-0" aria-hidden="true" />

            {/* Guests */}
            <label className="lg:w-[130px] shrink-0 px-4 py-2 rounded-xl lg:rounded-full hover:bg-muted/80 transition-colors cursor-pointer">
              <span className="block text-[11px] font-semibold text-foreground leading-none mb-1">
                Guests
              </span>
              <input
                type="number"
                min={1}
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                placeholder="Add guests"
                className="w-full bg-transparent text-[13.5px] text-foreground placeholder:text-muted-foreground tabular-nums focus:outline-none"
              />
            </label>

            <span className="hidden lg:block h-7 w-px bg-border shrink-0" aria-hidden="true" />

            {/* Category */}
            <label className="flex-1 min-w-0 px-4 py-2 rounded-xl lg:rounded-full hover:bg-muted/80 transition-colors cursor-pointer">
              <span className="block text-[11px] font-semibold text-foreground leading-none mb-1">
                Category
              </span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-transparent text-[13.5px] text-foreground focus:outline-none cursor-pointer truncate pr-2"
              >
                <option value="">All spaces</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </label>

            {/* Search CTA */}
            <div className="pt-1 lg:pt-0 lg:pl-1.5 shrink-0">
              <button
                type="submit"
                className="w-full lg:w-auto h-11 lg:h-12 px-6 rounded-xl lg:rounded-full bg-primary hover:bg-coral-700 active:scale-[0.98] text-white text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
                <span>Search</span>
              </button>
            </div>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
