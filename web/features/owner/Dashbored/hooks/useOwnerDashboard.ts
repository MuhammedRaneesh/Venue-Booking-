"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { ownerDashboardService } from "../services/ownerDashboard.service";

export const OWNER_KEYS = {
  all: ["owner"] as const,
  summary: (venueId?: string) => [...OWNER_KEYS.all, "summary", venueId ?? "all"] as const,
  revenue: (range: "6m" | "12m", venueId?: string) =>
    [...OWNER_KEYS.all, "revenue", range, venueId ?? "all"] as const,
  bookings: (limit: number) => [...OWNER_KEYS.all, "bookings", limit] as const,
  venues: () => [...OWNER_KEYS.all, "venues"] as const,
  notifications: () => ["notifications"] as const,
};

export function useOwnerDashboardSummary(venueId?: string) {
  return useQuery({
    queryKey: OWNER_KEYS.summary(venueId),
    queryFn: () => ownerDashboardService.getSummary(venueId),
    staleTime: 30 * 1000,
  });
}

export function useOwnerRevenueSeries(range: "6m" | "12m" = "6m", venueId?: string) {
  return useQuery({
    queryKey: OWNER_KEYS.revenue(range, venueId),
    queryFn: () => ownerDashboardService.getRevenue(range, venueId),
    staleTime: 60 * 1000,
  });
}

export function useOwnerBookings(limit: number = 5) {
  return useQuery({
    queryKey: OWNER_KEYS.bookings(limit),
    queryFn: () => ownerDashboardService.getBookings(limit),
    staleTime: 30 * 1000,
  });
}

export function useOwnerVenues() {
  return useQuery({
    queryKey: OWNER_KEYS.venues(),
    queryFn: () => ownerDashboardService.getVenues(),
    staleTime: 5 * 60 * 1000,
  });
}

export function useOwnerNotifications() {
  return useQuery({
    queryKey: OWNER_KEYS.notifications(),
    queryFn: () => ownerDashboardService.getNotifications(),
    staleTime: 30 * 1000,
  });
}

export function useUpdateBookingStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      bookingId,
      bookingStatus,
    }: {
      bookingId: string;
      bookingStatus: "approved" | "rejected";
    }) => ownerDashboardService.updateBookingStatus(bookingId, bookingStatus),
    onSuccess: (_, variables) => {
      toast.success(
        `Booking ${
          variables.bookingStatus === "approved" ? "approved" : "rejected"
        } successfully!`
      );
      queryClient.invalidateQueries({ queryKey: OWNER_KEYS.all });
    },
    onError: (err: any) => {
      const msg = err?.response?.data?.message || "Failed to update booking status";
      toast.error(msg);
    },
  });
}

export function useMarkAllNotificationsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => ownerDashboardService.markAllNotificationsRead(),
    onSuccess: () => {
      toast.success("All notifications marked as read");
      queryClient.invalidateQueries({ queryKey: OWNER_KEYS.notifications() });
    },
    onError: (err: any) => {
      const msg = err?.response?.data?.message || "Failed to mark notifications as read";
      toast.error(msg);
    },
  });
}
