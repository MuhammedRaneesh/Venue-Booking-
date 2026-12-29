"use client";

import React from "react";
import { useCurrentUser } from "@/features/auth/hooks/useAuth";
import {
  useOwnerDashboardSummary,
  useOwnerBookings,
  useOwnerNotifications,
} from "../hooks/useOwnerDashboard";
import { OwnerWelcomeBanner } from "./OwnerWelcomeBanner";
import { OwnerStatCards } from "./OwnerStatCards";
import { OwnerRevenueChart } from "./OwnerRevenueChart";
import { OwnerComingUp } from "./OwnerComingUp";
import { OwnerActionRequired } from "./OwnerActionRequired";
import { OwnerRecentBookings } from "./OwnerRecentBookings";
import { OwnerRecentActivity } from "./OwnerRecentActivity";

export function OwnerDashboardView() {
  const { data: authData } = useCurrentUser();
  const { data: summary, isLoading: isSummaryLoading } = useOwnerDashboardSummary();
  const { data: bookingsData, isLoading: isBookingsLoading } = useOwnerBookings(5);
  const { data: notifications = [], isLoading: isNotificationsLoading } = useOwnerNotifications();

  const user = authData?.user;
  const hostName =
    user?.fullName ||
    user?.userName ||
    (user?.email ? user.email.split("@")[0] : "Host");

  return (
    <div className="space-y-4 sm:space-y-5 pb-8 animate-in fade-in duration-200">
      {/* 1. Header & Welcome Banner */}
      <OwnerWelcomeBanner hostName={hostName} />

      {/* 2. Top KPI Stat Cards */}
      <OwnerStatCards kpis={summary?.kpis} isLoading={isSummaryLoading} />

      {/* 3. Upper Row: Revenue Graph (Left) & Coming Up (Right) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
        <div className="lg:col-span-7 xl:col-span-8 flex flex-col">
          <OwnerRevenueChart />
        </div>
        <div className="lg:col-span-5 xl:col-span-4 flex flex-col">
          <OwnerComingUp
            events={summary?.upcoming}
            isLoading={isSummaryLoading}
          />
        </div>
      </section>

      {/* 4. Downside Row: Needs Your Action */}
      <section>
        <OwnerActionRequired
          requests={summary?.pendingRequests}
          isLoading={isSummaryLoading}
        />
      </section>

      {/* 5. Lower Row: Recent Bookings (Left) & Recent Activity (Right) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
        <div className="lg:col-span-7 xl:col-span-8 flex flex-col">
          <OwnerRecentBookings
            bookings={bookingsData?.bookings}
            isLoading={isBookingsLoading}
          />
        </div>
        <div className="lg:col-span-5 xl:col-span-4 flex flex-col">
          <OwnerRecentActivity
            notifications={notifications}
            isLoading={isNotificationsLoading}
          />
        </div>
      </section>
    </div>
  );
}
