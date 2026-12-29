"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, ArrowDown, CreditCard, Ticket, CalendarCheck, Clock } from "lucide-react";
import { DashboardKPIs } from "../types/dashboard.types";

interface OwnerStatCardsProps {
  kpis?: DashboardKPIs;
  isLoading?: boolean;
}

export function OwnerStatCards({ kpis }: OwnerStatCardsProps) {
  const revenue = kpis?.revenue?.value ?? 0;
  const prevRevenue = kpis?.revenue?.previous ?? 0;
  const revChange = kpis?.revenue?.changePct;

  const bookings = kpis?.bookings?.value ?? 0;
  const prevBookings = kpis?.bookings?.previous ?? 0;
  const bkChange = kpis?.bookings?.changePct;

  const occupancy = kpis?.occupancy?.value ?? 0;
  const prevOccupancy = kpis?.occupancy?.previous ?? 0;
  const occChange = kpis?.occupancy?.changePct;

  const pendingCount = kpis?.pending?.value ?? 0;

  const renderDelta = (changePct: number | null | undefined, previousText: string) => {
    if (changePct === null || changePct === undefined) {
      return <span className="text-[11.5px] text-[#7A7169]">vs {previousText} last month</span>;
    }
    const isPositive = changePct >= 0;
    return (
      <div className="flex flex-wrap items-center gap-1.5 text-[11.5px] text-[#7A7169]">
        <span
          className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full font-bold text-[10.5px] leading-tight ${
            isPositive
              ? "bg-[#E5F3EA] text-[#1E6B44]"
              : "bg-[#FBE6E3] text-[#A12A22]"
          }`}
        >
          {isPositive ? (
            <ArrowUp className="w-2.5 h-2.5 stroke-[3]" />
          ) : (
            <ArrowDown className="w-2.5 h-2.5 stroke-[3]" />
          )}
          {Math.abs(changePct).toFixed(1)}%
        </span>
        <span className="truncate">vs {previousText} last mo</span>
      </div>
    );
  };

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
      {/* 1. Revenue this month */}
      <Link
        href="/owner/earnings"
        className="bg-white border border-[#ECE7E0] hover:border-[#D9D2C8] rounded-xl sm:rounded-2xl p-4 sm:p-4.5 flex flex-col justify-between gap-2.5 shadow-xs transition-all hover:-translate-y-0.5 group"
      >
        <div className="flex items-center justify-between">
          <span className="text-[13px] text-[#6B655D] font-medium">
            Revenue this month
          </span>
          <span className="w-8 h-8 rounded-lg bg-[#E5F3EA] text-[#1E6B44] flex items-center justify-center shrink-0">
            <CreditCard className="w-4 h-4" />
          </span>
        </div>

        <div className="text-xl sm:text-2xl font-bold text-[#1D1B19] tracking-tight">
          ₹{revenue.toLocaleString("en-IN")}
        </div>

        <div>{renderDelta(revChange, `₹${prevRevenue.toLocaleString("en-IN")}`)}</div>
      </Link>

      {/* 2. Bookings this month */}
      <Link
        href="/owner/bookings"
        className="bg-white border border-[#ECE7E0] hover:border-[#D9D2C8] rounded-xl sm:rounded-2xl p-4 sm:p-4.5 flex flex-col justify-between gap-2.5 shadow-xs transition-all hover:-translate-y-0.5 group"
      >
        <div className="flex items-center justify-between">
          <span className="text-[13px] text-[#6B655D] font-medium">
            Bookings this month
          </span>
          <span className="w-8 h-8 rounded-lg bg-[#FBE6E3] text-[#A12A22] flex items-center justify-center shrink-0">
            <Ticket className="w-4 h-4" />
          </span>
        </div>

        <div className="text-xl sm:text-2xl font-bold text-[#1D1B19] tracking-tight">
          {bookings}
        </div>

        <div>{renderDelta(bkChange, `${prevBookings}`)}</div>
      </Link>

      {/* 3. Occupancy */}
      <Link
        href="/owner/calendar"
        className="bg-white border border-[#ECE7E0] hover:border-[#D9D2C8] rounded-xl sm:rounded-2xl p-4 sm:p-4.5 flex flex-col justify-between gap-2.5 shadow-xs transition-all hover:-translate-y-0.5 group"
      >
        <div className="flex items-center justify-between">
          <span className="text-[13px] text-[#6B655D] font-medium">
            Occupancy
          </span>
          <span className="w-8 h-8 rounded-lg bg-[#E6EEFA] text-[#1E549A] flex items-center justify-center shrink-0">
            <CalendarCheck className="w-4 h-4" />
          </span>
        </div>

        <div className="text-xl sm:text-2xl font-bold text-[#1D1B19] tracking-tight">
          {occupancy.toFixed(1)}%
        </div>

        <div>{renderDelta(occChange, `${prevOccupancy.toFixed(1)}%`)}</div>
      </Link>

      {/* 4. Pending requests */}
      <Link
        href="/owner/bookings"
        className="bg-white border border-[#E8B4AE] hover:border-[#C8372D] rounded-xl sm:rounded-2xl p-4 sm:p-4.5 flex flex-col justify-between gap-2.5 shadow-xs transition-all hover:-translate-y-0.5 group"
      >
        <div className="flex items-center justify-between">
          <span className="text-[13px] text-[#6B655D] font-medium">
            Pending requests
          </span>
          <span className="w-8 h-8 rounded-lg bg-[#FDF0CF] text-[#7A4E00] flex items-center justify-center shrink-0">
            <Clock className="w-4 h-4" />
          </span>
        </div>

        <div className="text-xl sm:text-2xl font-bold text-[#1D1B19] tracking-tight">
          {pendingCount}
        </div>

        <div className="text-[12px] text-[#A12A22] font-semibold flex items-center gap-1">
          {pendingCount > 0 ? "Awaiting your reply" : "No pending requests"}
        </div>
      </Link>
    </section>
  );
}
