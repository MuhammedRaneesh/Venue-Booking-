"use client";

import React from "react";
import Link from "next/link";
import { Check, X, ChevronRight, Loader2 } from "lucide-react";
import { DashboardBookingDoc } from "../types/dashboard.types";
import { useUpdateBookingStatus } from "../hooks/useOwnerDashboard";

interface OwnerActionRequiredProps {
  requests?: DashboardBookingDoc[];
  isLoading?: boolean;
}

const TINTS = ["#F4E3D7", "#E3EDE6", "#E4E8F2", "#FDF0CF", "#FDEDEA"];

export function OwnerActionRequired({
  requests = [],
  isLoading,
}: OwnerActionRequiredProps) {
  const updateStatusMutation = useUpdateBookingStatus();

  const handleApprove = (bookingId: string) => {
    updateStatusMutation.mutate({ bookingId, bookingStatus: "approved" });
  };

  const handleReject = (bookingId: string) => {
    updateStatusMutation.mutate({ bookingId, bookingStatus: "rejected" });
  };

  const formatDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return dateStr;
      return d.toLocaleDateString("en-US", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="bg-white border border-[#ECE7E0] rounded-xl sm:rounded-2xl p-4 sm:p-5 shadow-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 pb-2">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-[16px] font-bold text-[#1D1B19] tracking-tight">
              Needs your action
            </h2>
            {requests.length > 0 && (
              <span className="px-2 py-0.5 rounded-full text-[10.5px] font-bold bg-[#FDF0CF] text-[#7A4E00]">
                {requests.length} pending
              </span>
            )}
          </div>
          <p className="text-[12.5px] text-[#6B655D] mt-0.5 font-normal">
            Oldest request first. Approve to let the guest pay.
          </p>
        </div>

        <Link
          href="/owner/bookings"
          className="text-[12.5px] font-semibold text-[#C8372D] hover:underline inline-flex items-center gap-1 group self-start sm:self-auto"
        >
          <span>View all bookings</span>
          <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>

      {/* Requests List */}
      <div className="divide-y divide-[#F1EDE7] mt-2">
        {isLoading ? (
          <div className="py-8 text-center text-xs text-[#9B958D] animate-pulse">
            Loading pending requests...
          </div>
        ) : requests.length > 0 ? (
          requests.map((r, i) => {
            const initial = (r.guestName || "G").trim().charAt(0).toUpperCase();
            const tint = TINTS[i % TINTS.length];
            const isPendingThis =
              updateStatusMutation.isPending &&
              updateStatusMutation.variables?.bookingId === r.bookingId;

            const metaParts = [
              r.eventType,
              r.guestCount ? `${r.guestCount} guests` : null,
              r.bookingType ? (r.bookingType === "full_day" ? "Full day" : "Hourly") : null,
            ].filter(Boolean);

            return (
              <div
                key={r.bookingId}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
              >
                {/* Guest Info */}
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    style={{ backgroundColor: tint }}
                    className="w-9 h-9 rounded-full text-[#5B2A14] font-bold text-[13.5px] flex items-center justify-center shrink-0 border border-black/5"
                  >
                    {initial}
                  </div>

                  <div className="min-w-0 space-y-0.5">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                      <span className="text-[14px] font-semibold text-[#1D1B19]">
                        {r.guestName || "Guest"}
                      </span>
                      <span className="text-[13px] font-bold text-[#1D1B19]">
                        ₹{(r.amount ?? 0).toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div className="text-[12px] text-[#6B655D]">
                      {r.venueName || "Venue"} · {formatDate(r.bookingDate)}
                    </div>
                    {metaParts.length > 0 && (
                      <div className="text-[11.5px] text-[#6B655D]/90">
                        {metaParts.join(" · ")}
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                  <button
                    type="button"
                    disabled={updateStatusMutation.isPending}
                    onClick={() => handleReject(r.bookingId)}
                    className="h-8 px-3.5 rounded-full border border-[#D9D2C8] bg-white text-[#A12A22] text-[12px] font-semibold hover:bg-[#FBE6E3]/40 active:scale-[0.98] transition-all inline-flex items-center gap-1 disabled:opacity-50"
                  >
                    {isPendingThis && updateStatusMutation.variables?.bookingStatus === "rejected" ? (
                      <Loader2 className="w-3 h-3 animate-spin" />
                    ) : (
                      <X className="w-3 h-3" />
                    )}
                    <span>Reject</span>
                  </button>

                  <button
                    type="button"
                    disabled={updateStatusMutation.isPending}
                    onClick={() => handleApprove(r.bookingId)}
                    className="h-8 px-4 rounded-full border-0 bg-[#1E6B44] text-white text-[12px] font-semibold hover:bg-[#165033] shadow-xs active:scale-[0.98] transition-all inline-flex items-center gap-1 disabled:opacity-50"
                  >
                    {isPendingThis && updateStatusMutation.variables?.bookingStatus === "approved" ? (
                      <Loader2 className="w-3 h-3 animate-spin" />
                    ) : (
                      <Check className="w-3 h-3" />
                    )}
                    <span>Approve</span>
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="py-8 text-center space-y-1.5">
            <div className="w-8 h-8 rounded-full bg-[#E5F3EA] text-[#1E6B44] flex items-center justify-center mx-auto">
              <Check className="w-4 h-4" />
            </div>
            <p className="text-[13.5px] font-semibold text-[#1D1B19]">
              All caught up!
            </p>
            <p className="text-[12px] text-[#6B655D]">
              There are no pending booking requests waiting for your action.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
