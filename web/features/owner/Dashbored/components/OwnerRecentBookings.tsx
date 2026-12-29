"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { OwnerBookingItem } from "../types/dashboard.types";

interface OwnerRecentBookingsProps {
  bookings?: OwnerBookingItem[];
  isLoading?: boolean;
}

export function OwnerRecentBookings({
  bookings = [],
  isLoading,
}: OwnerRecentBookingsProps) {
  const getStatusBadge = (status?: string) => {
    switch (status?.toLowerCase()) {
      case "approved":
        return "bg-[#E6EEFA] text-[#1E549A]";
      case "completed":
        return "bg-[#E5F3EA] text-[#1E6B44]";
      case "cancelled":
      case "rejected":
        return "bg-[#FBE6E3] text-[#A12A22]";
      case "pending":
      default:
        return "bg-[#FDF0CF] text-[#7A4E00]";
    }
  };

  const getPaymentBadge = (pay?: string) => {
    switch (pay?.toLowerCase()) {
      case "fully_paid":
      case "paid":
        return "bg-[#E5F3EA] text-[#1E6B44]";
      case "partially_paid":
        return "bg-[#FDF0CF] text-[#7A4E00]";
      case "refunded":
        return "bg-[#EEEAE4] text-[#4F4A44]";
      case "unpaid":
      default:
        return "bg-[#EEEAE4] text-[#4F4A44]";
    }
  };

  const formatPaymentLabel = (pay?: string) => {
    switch (pay?.toLowerCase()) {
      case "fully_paid":
      case "paid":
        return "Fully paid";
      case "partially_paid":
        return "Partially paid";
      case "refunded":
        return "Refunded";
      case "unpaid":
      default:
        return "Unpaid";
    }
  };

  const formatEventDate = (dateStr?: string) => {
    if (!dateStr) return "Upcoming";
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return dateStr;
      return d.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="bg-white border border-[#ECE7E0] rounded-xl sm:rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col justify-between">
      <div>
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 pb-3 border-b border-[#ECE7E0]">
          <div>
            <h2 className="text-[16px] font-bold text-[#1D1B19] tracking-tight">
              Recent bookings
            </h2>
            <p className="text-[12.5px] text-[#6B655D] mt-0.5 font-normal">
              Latest reservation requests for your spaces
            </p>
          </div>
          <Link
            href="/owner/bookings"
            className="text-[12.5px] font-semibold text-[#C8372D] hover:underline inline-flex items-center gap-1 group self-start sm:self-auto"
          >
            <span>View all</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* Table */}
        <div className="overflow-x-auto -mx-4 sm:-mx-5 px-4 sm:px-5 mt-1">
          <table className="w-full border-collapse min-w-[540px] text-left">
            <thead>
              <tr className="border-b border-[#ECE7E0]">
                <th className="py-2.5 px-2.5 text-[11px] font-semibold text-[#6B655D] tracking-wide uppercase">
                  Guest
                </th>
                <th className="py-2.5 px-2.5 text-[11px] font-semibold text-[#6B655D] tracking-wide uppercase">
                  Venue
                </th>
                <th className="py-2.5 px-2.5 text-[11px] font-semibold text-[#6B655D] tracking-wide uppercase">
                  Event date
                </th>
                <th className="py-2.5 px-2.5 text-[11px] font-semibold text-[#6B655D] tracking-wide uppercase">
                  Status
                </th>
                <th className="py-2.5 px-2.5 text-[11px] font-semibold text-[#6B655D] tracking-wide uppercase">
                  Payment
                </th>
                <th className="py-2.5 px-2.5 text-[11px] font-semibold text-[#6B655D] tracking-wide uppercase text-right">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1EDE7]">
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-[#9B958D] text-xs animate-pulse">
                    Loading bookings...
                  </td>
                </tr>
              ) : bookings.length > 0 ? (
                bookings.map((b) => {
                  const guestName =
                    b.userId?.fullName || b.userId?.userName || (b.userId?.email ? b.userId.email.split("@")[0] : "Guest");
                  const venueName = b.venueId?.venueName || "Venue";
                  const eventType = b.eventType || (b.bookingType === "full_day" ? "Full day" : "Hourly");
                  const eventDate = formatEventDate(b.eventDate || b.bookingDate || b.createdAt);
                  const statusFormatted =
                    b.bookingStatus ? b.bookingStatus.charAt(0).toUpperCase() + b.bookingStatus.slice(1) : "Pending";

                  return (
                    <tr key={b._id} className="hover:bg-[#FAF8F5]/60 transition-colors">
                      {/* Guest */}
                      <td className="py-2.5 px-2.5">
                        <div className="font-semibold text-[13.5px] text-[#1D1B19]">
                          {guestName}
                        </div>
                        <div className="text-[11px] text-[#6B655D]">{eventType}</div>
                      </td>

                      {/* Venue */}
                      <td className="py-2.5 px-2.5 text-[12.5px] text-[#3A3631]">
                        {venueName}
                      </td>

                      {/* Event Date */}
                      <td className="py-2.5 px-2.5 text-[12.5px] text-[#3A3631] whitespace-nowrap">
                        {eventDate}
                      </td>

                      {/* Status */}
                      <td className="py-2.5 px-2.5">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${getStatusBadge(
                            b.bookingStatus
                          )}`}
                        >
                          {statusFormatted}
                        </span>
                      </td>

                      {/* Payment */}
                      <td className="py-2.5 px-2.5">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${getPaymentBadge(
                            b.paymentStatus
                          )}`}
                        >
                          {formatPaymentLabel(b.paymentStatus)}
                        </span>
                      </td>

                      {/* Amount */}
                      <td className="py-2.5 px-2.5 text-right font-bold text-[13px] text-[#1D1B19] whitespace-nowrap">
                        ₹{(b.totalAmount ?? 0).toLocaleString("en-IN")}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-[#6B655D] text-xs">
                    No bookings found yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
