/**
 * Frontend mirror of backend booking rules & status enums.
 * Source of truth in backend:
 * - Platform fee (8%): backend/src/modules/Admin/admin.service.ts (COMMISSION_RATE = 0.08)
 *   and backend/src/modules/booking/booking.service.ts (Math.round(venueAmount * 0.08))
 * - Minimum hourly duration (1 hour): backend/src/modules/booking/booking.service.ts (hours < 1)
 * - Cancellation window (5 days): backend/src/modules/booking/booking.service.ts (daysUntilEvent < 5)
 * - Booking statuses: backend/src/modules/booking/booking.model.ts (BookingStatus)
 *
 * Note: Web and backend do not share a runtime package, so backend booking logic is left
 * unchanged and values are kept centralised here to avoid magic numbers in UI components.
 */

export const BOOKING_RULES = {
  platformFeeRate: 0.08,
  platformFeePercent: 8,
  minHourlyHours: 1,
  cancellationWindowDays: 5,
  exampleVenueAmount: 10000,
} as const;

export function calculateBookingTotal(venueAmount: number) {
  const platformFee = Math.round(venueAmount * BOOKING_RULES.platformFeeRate);
  return {
    venueAmount,
    platformFee,
    totalAmount: venueAmount + platformFee,
  };
}

export const BOOKING_STATUSES = [
  {
    name: "pending",
    description:
      "Request sent to the owner with your event details. No payment is charged yet.",
    dotClass: "bg-warning",
  },
  {
    name: "approved",
    description:
      "The owner accepted your request. Online payment via Razorpay is unlocked.",
    dotClass: "bg-primary",
  },
  {
    name: "rejected",
    description:
      "The owner declined the request because the date or requirements could not be accommodated.",
    dotClass: "bg-muted-foreground",
  },
  {
    name: "cancelled",
    description:
      "Cancelled by the guest (up to 5 days before the event), owner, or admin.",
    dotClass: "bg-destructive",
  },
  {
    name: "completed",
    description: "The event has finished and the booking record is closed.",
    dotClass: "bg-success",
  },
  {
    name: "expired",
    description: "The booking request lapsed without completion.",
    dotClass: "bg-border",
  },
] as const;

export type BookingStatusName = (typeof BOOKING_STATUSES)[number]["name"];
