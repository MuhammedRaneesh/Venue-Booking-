import React from "react";
import {
  Building2,
  Calendar,
  Check,
  Clock,
  CreditCard,
  FileCheck2,
  MapPin,
  Search,
  Tag,
  Users,
  Wallet,
} from "lucide-react";
import {
  BOOKING_RULES,
  calculateBookingTotal,
} from "@/lib/booking-constants";

export type GuestPreviewKind = "find" | "request" | "review" | "pay";
export type OwnerPreviewKind = "apply" | "admin-review" | "publish" | "manage";

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function GuestStepPreview({ kind }: { kind: GuestPreviewKind }) {
  if (kind === "find") {
    return (
      <div
        aria-hidden="true"
        className="rounded-xl border border-border bg-card p-4 shadow-[0_1px_2px_rgba(28,25,23,0.04)]"
      >
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-lg border border-border bg-muted/50 px-3 py-2">
            <span className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
              <MapPin className="h-3 w-3 text-primary" />
              City
            </span>
            <span className="mt-1 block text-[13px] font-medium text-foreground">
              Kochi
            </span>
          </div>
          <div className="rounded-lg border border-border bg-muted/50 px-3 py-2">
            <span className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
              <Calendar className="h-3 w-3 text-primary" />
              Date
            </span>
            <span className="mt-1 block text-[13px] font-medium text-foreground">
              Event date
            </span>
          </div>
          <div className="rounded-lg border border-border bg-muted/50 px-3 py-2">
            <span className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
              <Users className="h-3 w-3 text-primary" />
              Guests
            </span>
            <span className="mt-1 block text-[13px] font-medium text-foreground">
              Guest count
            </span>
          </div>
          <div className="rounded-lg border border-border bg-muted/50 px-3 py-2">
            <span className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
              <Tag className="h-3 w-3 text-primary" />
              Category
            </span>
            <span className="mt-1 block text-[13px] font-medium text-foreground">
              Wedding Hall
            </span>
          </div>
        </div>
        <div className="mt-2.5 flex items-center justify-center gap-2 h-9 rounded-lg bg-foreground text-background text-[12.5px] font-medium">
          <Search className="h-3.5 w-3.5" />
          <span>Search venues</span>
        </div>
      </div>
    );
  }

  if (kind === "request") {
    return (
      <div
        aria-hidden="true"
        className="rounded-xl border border-border bg-card p-4 shadow-[0_1px_2px_rgba(28,25,23,0.04)]"
      >
        <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-border/80">
          <span className="text-[13px] font-semibold text-foreground">
            Booking request
          </span>
          <span className="inline-flex items-center rounded-full bg-muted border border-border px-2.5 py-0.5 text-[11px] font-medium text-foreground">
            No payment yet
          </span>
        </div>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-[12.5px]">
          <div>
            <dt className="text-[11px] text-muted-foreground">Date</dt>
            <dd className="font-medium text-foreground mt-0.5">Selected date</dd>
          </div>
          <div>
            <dt className="text-[11px] text-muted-foreground">Time slot</dt>
            <dd className="font-medium text-foreground mt-0.5">Hourly or full day</dd>
          </div>
          <div>
            <dt className="text-[11px] text-muted-foreground">Guest count</dt>
            <dd className="font-medium text-foreground mt-0.5">Expected guests</dd>
          </div>
          <div>
            <dt className="text-[11px] text-muted-foreground">Event type</dt>
            <dd className="font-medium text-foreground mt-0.5">Reception / Meet</dd>
          </div>
        </dl>
      </div>
    );
  }

  if (kind === "review") {
    return (
      <div
        aria-hidden="true"
        className="rounded-xl border border-border bg-card p-4 shadow-[0_1px_2px_rgba(28,25,23,0.04)]"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-warning-soft text-warning">
              <Clock className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <span className="block text-[13px] font-semibold text-foreground leading-tight">
                Waiting for approval
              </span>
              <span className="block text-[11.5px] text-muted-foreground mt-0.5">
                Sent to the venue owner
              </span>
            </div>
          </div>
          <span className="shrink-0 rounded-full bg-warning-soft px-2.5 py-0.5 text-[11px] font-semibold text-warning">
            pending
          </span>
        </div>
        <div className="mt-3 pt-3 border-t border-border/80 flex items-center justify-between text-[12px] text-muted-foreground">
          <span>Payment status</span>
          <span className="font-medium text-foreground">unpaid</span>
        </div>
      </div>
    );
  }

  const example = calculateBookingTotal(BOOKING_RULES.exampleVenueAmount);

  return (
    <div
      aria-hidden="true"
      className="rounded-xl border border-coral-200 bg-card p-4 shadow-[0_1px_2px_rgba(28,25,23,0.04)]"
    >
      <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-border/80">
        <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-foreground">
          <CreditCard className="h-4 w-4 text-primary" />
          Online payment
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-success-soft px-2.5 py-0.5 text-[11px] font-semibold text-success">
          <Check className="h-3 w-3 stroke-[2.5]" />
          approved
        </span>
      </div>
      <div className="space-y-1.5 text-[12.5px] tabular-nums">
        <div className="flex items-center justify-between text-muted-foreground">
          <span>Venue</span>
          <span>{formatInr(example.venueAmount)}</span>
        </div>
        <div className="flex items-center justify-between text-muted-foreground">
          <span>Platform fee ({BOOKING_RULES.platformFeePercent}%)</span>
          <span>{formatInr(example.platformFee)}</span>
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-border/80 font-semibold text-foreground">
          <span>Total payable</span>
          <span>{formatInr(example.totalAmount)}</span>
        </div>
      </div>
      <p className="mt-3 text-[11.5px] text-muted-foreground">
        Pay online through Razorpay
      </p>
    </div>
  );
}

export function OwnerStepPreview({ kind }: { kind: OwnerPreviewKind }) {
  if (kind === "apply") {
    return (
      <div
        aria-hidden="true"
        className="rounded-xl border border-border bg-card p-4 shadow-[0_1px_2px_rgba(28,25,23,0.04)]"
      >
        <div className="flex items-center gap-2.5 pb-3 mb-3 border-b border-border/80">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground">
            <FileCheck2 className="h-4 w-4" />
          </span>
          <div>
            <span className="block text-[13px] font-semibold text-foreground leading-tight">
              Host onboarding
            </span>
            <span className="block text-[11.5px] text-muted-foreground mt-0.5">
              Business &amp; venue details
            </span>
          </div>
        </div>
        <div className="space-y-2 text-[12px] text-muted-foreground">
          <div className="flex items-center justify-between rounded-md bg-muted/60 px-2.5 py-1.5">
            <span>Contact details</span>
            <span className="text-foreground font-medium">Required</span>
          </div>
          <div className="flex items-center justify-between rounded-md bg-muted/60 px-2.5 py-1.5">
            <span>Property information</span>
            <span className="text-foreground font-medium">Required</span>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "admin-review") {
    return (
      <div
        aria-hidden="true"
        className="rounded-xl border border-border bg-card p-4 shadow-[0_1px_2px_rgba(28,25,23,0.04)]"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-warning-soft text-warning">
              <Clock className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <span className="block text-[13px] font-semibold text-foreground leading-tight">
                Admin review
              </span>
              <span className="block text-[11.5px] text-muted-foreground mt-0.5">
                Checked before going live
              </span>
            </div>
          </div>
          <span className="shrink-0 rounded-full bg-warning-soft px-2.5 py-0.5 text-[11px] font-semibold text-warning">
            pending
          </span>
        </div>
      </div>
    );
  }

  if (kind === "publish") {
    return (
      <div
        aria-hidden="true"
        className="rounded-xl border border-coral-200 bg-card p-4 shadow-[0_1px_2px_rgba(28,25,23,0.04)]"
      >
        <div className="flex items-center gap-2.5 pb-3 mb-3 border-b border-border/80">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-coral-50 text-primary">
            <Building2 className="h-4 w-4" />
          </span>
          <div>
            <span className="block text-[13px] font-semibold text-foreground leading-tight">
              Venue listing
            </span>
            <span className="block text-[11.5px] text-muted-foreground mt-0.5">
              Photos, capacity &amp; rates
            </span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 text-[12px]">
          <div className="rounded-md bg-muted/60 px-2.5 py-1.5 text-foreground font-medium">
            Hourly rate
          </div>
          <div className="rounded-md bg-muted/60 px-2.5 py-1.5 text-foreground font-medium">
            Full-day rate
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="rounded-xl border border-coral-200 bg-card p-4 shadow-[0_1px_2px_rgba(28,25,23,0.04)]"
    >
      <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-border/80">
        <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-foreground">
          <Wallet className="h-4 w-4 text-primary" />
          Host console
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-success-soft px-2.5 py-0.5 text-[11px] font-semibold text-success">
          <Check className="h-3 w-3 stroke-[2.5]" />
          approved
        </span>
      </div>
      <div className="space-y-1.5 text-[12.5px] text-muted-foreground">
        <div className="flex items-center justify-between">
          <span>Booking requests</span>
          <span className="font-medium text-foreground">Approve or reject</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Payout tracking</span>
          <span className="font-medium text-foreground">Updated on payment</span>
        </div>
      </div>
    </div>
  );
}
