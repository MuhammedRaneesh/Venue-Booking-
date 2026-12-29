"use client";

import React from "react";
import Link from "next/link";
import { Calendar } from "lucide-react";
import { DashboardBookingDoc } from "../types/dashboard.types";

interface OwnerComingUpProps {
  events?: DashboardBookingDoc[];
  isLoading?: boolean;
}

export function OwnerComingUp({ events = [], isLoading }: OwnerComingUpProps) {
  const formatEventDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) {
        return { day: "--", mon: "---" };
      }
      const day = d.toLocaleDateString("en-US", { day: "2-digit" });
      const mon = d.toLocaleDateString("en-US", { month: "short" }).toUpperCase();
      return { day, mon };
    } catch {
      return { day: "--", mon: "---" };
    }
  };

  return (
    <div className="bg-white border border-[#ECE7E0] rounded-xl sm:rounded-2xl p-4 sm:p-5 flex flex-col justify-between shadow-xs">
      <div>
        <div className="flex items-baseline justify-between gap-2">
          <div>
            <h2 className="text-[16px] font-bold text-[#1D1B19] tracking-tight">
              Coming up
            </h2>
            <p className="text-[12.5px] text-[#6B655D] mt-0.5 font-normal">
              Approved events from today onwards
            </p>
          </div>
          <Link
            href="/owner/calendar"
            className="text-[12px] font-semibold text-[#C8372D] hover:underline"
          >
            Calendar
          </Link>
        </div>

        {isLoading ? (
          <div className="py-12 text-center text-[#9B958D] text-xs animate-pulse">
            Loading upcoming events...
          </div>
        ) : events.length > 0 ? (
          <div className="mt-3 divide-y divide-[#F1EDE7]">
            {events.map((item) => {
              const { day, mon } = formatEventDate(item.bookingDate);
              const eventTitle = `${item.eventType || "Event"} · ${
                item.guestName || "Guest"
              }`;
              const eventSub = `${item.venueName || "Venue"}${
                item.guestCount ? ` · ${item.guestCount} guests` : ""
              }`;

              return (
                <div
                  key={item.bookingId}
                  className="py-2.5 first:pt-1 last:pb-0 flex items-center gap-3 group"
                >
                  {/* Date Box */}
                  <div className="shrink-0 w-11 h-12 rounded-lg bg-[#FDEDEA] flex flex-col items-center justify-center transition-transform group-hover:scale-[1.02]">
                    <span className="text-[16px] font-bold leading-none text-[#1D1B19]">
                      {day}
                    </span>
                    <span className="text-[10px] font-bold tracking-[0.05em] text-[#A12A22] mt-0.5">
                      {mon}
                    </span>
                  </div>

                  {/* Title & Sub */}
                  <div className="min-w-0 flex-1">
                    <div className="text-[13.5px] font-semibold text-[#1D1B19] truncate group-hover:text-[#C8372D] transition-colors leading-tight">
                      {eventTitle}
                    </div>
                    <div className="text-[11.5px] text-[#6B655D] truncate mt-0.5">
                      {eventSub}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-10 text-center text-[#6B655D] text-xs space-y-1.5">
            <Calendar className="w-6 h-6 text-[#B0A79E] mx-auto opacity-50" />
            <p className="font-medium text-[#1D1B19]">No upcoming events</p>
            <p className="text-[11px] text-[#7A7169]">
              Approved reservations will show here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
