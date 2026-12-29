import { apiClient } from "@/lib/api";
import {
  OwnerDashboardSummaryResponse,
  OwnerRevenueMonthPoint,
  OwnerBookingItem,
  NotificationDoc,
  OwnerVenue,
} from "../types/dashboard.types";

export const ownerDashboardService = {
  getSummary: async (venueId?: string): Promise<OwnerDashboardSummaryResponse> => {
    const params = venueId ? { venueId } : {};
    const response = await apiClient.get<{
      success: boolean;
      data: OwnerDashboardSummaryResponse;
    }>("/owner/dashboard/summary", { params });

    const data = response.data.data;
    if (data) {
      data.pendingBookings = data.kpis?.pending?.value ?? 0;
      data.totalEarnings = data.kpis?.revenue?.value ?? 0;
      data.totalBookings = data.kpis?.bookings?.value ?? 0;
      data.recentBookings = (data.pendingRequests ?? []).concat(data.upcoming ?? []);
    }
    return data;
  },

  getRevenue: async (
    range: "6m" | "12m" = "6m",
    venueId?: string
  ): Promise<OwnerRevenueMonthPoint[]> => {
    const params: Record<string, string> = { range };
    if (venueId) params.venueId = venueId;

    const response = await apiClient.get<{
      success: boolean;
      data: OwnerRevenueMonthPoint[];
    }>("/owner/dashboard/revenue", { params });

    return response.data.data ?? [];
  },

  getBookings: async (
    limit: number = 10,
    page: number = 1
  ): Promise<{ bookings: OwnerBookingItem[]; totalCount: number }> => {
    const response = await apiClient.get<{
      success: boolean;
      booking: OwnerBookingItem[];
      totalcount: number;
    }>("/owner/booking", {
      params: { limit, page },
    });

    return {
      bookings: response.data.booking ?? [],
      totalCount: response.data.totalcount ?? 0,
    };
  },

  getVenues: async (): Promise<{ venues: OwnerVenue[]; totalCount: number }> => {
    const response = await apiClient.get<{
      success: boolean;
      venue: OwnerVenue[];
      totalCount: number;
    }>("/owner/venues");

    return {
      venues: response.data.venue ?? [],
      totalCount: response.data.totalCount ?? 0,
    };
  },

  updateBookingStatus: async (
    bookingId: string,
    bookingStatus: "approved" | "rejected"
  ): Promise<{ success: boolean; message: string }> => {
    const response = await apiClient.patch<{
      success: boolean;
      message: string;
    }>("/owner/booking/status", {
      bookingId,
      bookingStatus,
    });

    return response.data;
  },

  getNotifications: async (): Promise<NotificationDoc[]> => {
    const response = await apiClient.get<{
      success: boolean;
      data: NotificationDoc[];
    }>("/notification");

    return response.data.data ?? [];
  },

  markAllNotificationsRead: async (): Promise<void> => {
    await apiClient.patch("/notification/read-all");
  },
};
