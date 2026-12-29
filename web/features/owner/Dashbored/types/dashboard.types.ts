import { LucideIcon } from "lucide-react";

export interface OwnerNavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  exact?: boolean;
  badge?: number | string;
  hasIndicator?: boolean;
  isDividerAfter?: boolean;
}

export interface KPIItem {
  value: number;
  previous?: number;
  changePct?: number | null;
}

export interface DashboardKPIs {
  revenue: KPIItem;
  bookings: KPIItem;
  occupancy: KPIItem;
  pending: {
    value: number;
  };
}

export interface DashboardBookingDoc {
  bookingId: string;
  guestName: string | null;
  guestEmail: string | null;
  guestPhone: string | null;
  venueName: string | null;
  eventType?: string;
  bookingType?: string;
  bookingDate: string;
  startDateTime?: string | null;
  endDateTime?: string | null;
  guestCount?: number;
  amount: number;
  paymentStatus: string;
  createdAt: string;
}

export interface OwnerDashboardSummaryResponse {
  kpis: DashboardKPIs;
  pendingRequests: DashboardBookingDoc[];
  upcoming: DashboardBookingDoc[];
  pendingBookings?: number;
  totalEarnings?: number;
  totalBookings?: number;
  totalVenues?: number;
  recentBookings?: any[];
}

export interface OwnerRevenueMonthPoint {
  month: string; // "YYYY-MM"
  revenue: number;
  bookings: number;
}

export interface OwnerBookingItem {
  _id: string;
  bookingNumber?: string;
  userId?: {
    _id?: string;
    fullName?: string;
    userName?: string;
    email?: string;
    phoneNumber?: string;
  } | null;
  venueId?: {
    _id?: string;
    venueName?: string;
  } | null;
  totalAmount?: number;
  bookingStatus: string;
  paymentStatus: string;
  bookingDate?: string;
  eventDate?: string;
  eventType?: string;
  bookingType?: string;
  guestCount?: number;
  createdAt: string;
}

export interface NotificationDoc {
  _id: string;
  userId: string;
  senderId?: string;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  data?: Record<string, any>;
}

export interface OwnerVenue {
  _id: string;
  venueName: string;
  category?: {
    name: string;
  };
  city?: string;
  status?: "pending" | "approved" | "rejected" | "suspended" | string;
  isActive?: boolean;
  capacity?: number;
  pricePerDay?: number;
  images?: string[];
  rating?: number;
  reviewCount?: number;
}
