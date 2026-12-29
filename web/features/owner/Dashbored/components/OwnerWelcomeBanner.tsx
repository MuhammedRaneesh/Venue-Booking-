"use client";

import React from "react";
import Link from "next/link";
import { Calendar, Plus } from "lucide-react";

interface OwnerWelcomeBannerProps {
  hostName: string;
}

export function OwnerWelcomeBanner({ hostName }: OwnerWelcomeBannerProps) {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  const greeting = getGreeting();

  return (
    <section className="bg-white border border-[#ECE7E0] rounded-xl sm:rounded-2xl px-5 py-4 sm:px-6 sm:py-4.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 shadow-xs">
      <div className="min-w-0">
        <h1 className="font-serif text-xl sm:text-2xl font-bold text-[#1D1B19] tracking-tight leading-snug">
          {greeting}, {hostName}
        </h1>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
        <Link
          href="/owner/calendar"
          className="inline-flex items-center gap-1.5 h-9 px-3.5 sm:px-4 rounded-full border border-[#D9D2C8] bg-white text-[#1D1B19] text-[13px] font-semibold hover:bg-[#FAF8F5] transition-all active:scale-[0.98]"
        >
          <Calendar className="w-3.5 h-3.5 text-[#1D1B19]" />
          <span>View calendar</span>
        </Link>

        <Link
          href="/onboarding/application"
          className="inline-flex items-center gap-1.5 h-9 px-4 sm:px-5 rounded-full bg-[#C8372D] hover:bg-[#B32F26] text-white text-[13px] font-semibold shadow-xs transition-all active:scale-[0.98]"
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>Add New Venue</span>
        </Link>
      </div>
    </section>
  );
}
