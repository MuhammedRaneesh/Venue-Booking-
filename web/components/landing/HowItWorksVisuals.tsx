import React from "react";
import Image from "next/image";
import { Calendar, Check, MapPin, Search, SlidersHorizontal, Users } from "lucide-react";

export type StepVisualKey = "discover" | "compare" | "enquiry" | "celebrate";

export function StepVisual({ kind }: { kind: StepVisualKey }) {
  if (kind === "discover") {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-card">
        <Image
          src="/images/venues/venue-1.jpg"
          alt="Spacious architectural event hall atrium"
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1c1917]/65 via-[#1c1917]/15 to-transparent"
          aria-hidden="true"
        />

        {/* Minimal discovery search UI preview */}
        <div
          aria-hidden="true"
          className="absolute inset-x-3 bottom-3 rounded-lg bg-card/95 backdrop-blur-sm border border-border/80 p-2 shadow-sm"
        >
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Search className="h-3.5 w-3.5" />
            </span>
            <div className="min-w-0 flex-1 grid grid-cols-2 gap-1.5">
              <span className="flex items-center gap-1 rounded bg-muted px-1.5 py-1 text-[10px] font-medium text-foreground truncate">
                <MapPin className="h-2.5 w-2.5 text-primary shrink-0" />
                Location
              </span>
              <span className="flex items-center gap-1 rounded bg-muted px-1.5 py-1 text-[10px] font-medium text-muted-foreground truncate">
                <Users className="h-2.5 w-2.5 shrink-0" />
                Guests
              </span>
            </div>
          </div>
          <div className="mt-1.5 flex items-center gap-1">
            <span className="rounded bg-coral-50 px-1.5 py-0.5 text-[9.5px] font-medium text-primary">
              Wedding Hall
            </span>
            <span className="rounded bg-muted px-1.5 py-0.5 text-[9.5px] font-medium text-muted-foreground">
              Banquet
            </span>
            <span className="rounded bg-muted px-1.5 py-0.5 text-[9.5px] font-medium text-muted-foreground">
              Outdoor
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "compare") {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-card p-2.5 flex flex-col gap-2">
        <div className="relative flex-1 min-h-0 w-full overflow-hidden rounded-lg bg-muted">
          <Image
            src="/images/venues/venue-3.jpg"
            alt="Timber-beamed banquet hall lit with chandeliers"
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          <span
            aria-hidden="true"
            className="absolute top-2 right-2 inline-flex items-center gap-1 rounded-md bg-card/95 px-2 py-0.5 text-[9.5px] font-semibold text-foreground shadow-xs"
          >
            <SlidersHorizontal className="h-2.5 w-2.5 text-primary" />
            Compare
          </span>
        </div>

        {/* Structured comparison detail rows (no fabricated prices/ratings) */}
        <div aria-hidden="true" className="grid grid-cols-3 gap-1.5 shrink-0">
          <div className="rounded-md border border-border/80 bg-muted/60 px-2 py-1.5">
            <span className="block text-[9px] text-muted-foreground">Capacity</span>
            <span className="mt-1 block h-1.5 w-4/5 rounded-full bg-foreground/20" />
          </div>
          <div className="rounded-md border border-border/80 bg-muted/60 px-2 py-1.5">
            <span className="block text-[9px] text-muted-foreground">Facilities</span>
            <span className="mt-1 block h-1.5 w-full rounded-full bg-foreground/20" />
          </div>
          <div className="rounded-md border border-coral-200 bg-coral-50/70 px-2 py-1.5">
            <span className="block text-[9px] font-medium text-primary">Pricing</span>
            <span className="mt-1 block h-1.5 w-3/4 rounded-full bg-primary/45" />
          </div>
        </div>
      </div>
    );
  }

  if (kind === "enquiry") {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-card p-3 flex flex-col justify-between">
        {/* Mini enquiry header */}
        <div className="flex items-center gap-2 pb-2 border-b border-border/80">
          <div className="relative h-8 w-10 shrink-0 overflow-hidden rounded-md bg-muted">
            <Image
              src="/images/auth-modern.jpg"
              alt="Modern banquet hall dining tables"
              fill
              sizes="48px"
              className="object-cover object-center"
            />
          </div>
          <div aria-hidden="true" className="min-w-0 flex-1">
            <span className="block text-[10.5px] font-semibold text-foreground leading-tight">
              Booking enquiry
            </span>
            <span className="block text-[9.5px] text-muted-foreground leading-tight">
              Sent directly to owner
            </span>
          </div>
        </div>

        {/* Form preview */}
        <div aria-hidden="true" className="space-y-1.5 py-1.5">
          <div className="flex items-center gap-2 rounded-md border border-border bg-muted/50 px-2 py-1.5">
            <Calendar className="h-3 w-3 text-primary shrink-0" />
            <span className="text-[10px] text-foreground font-medium">Event date</span>
            <span className="ml-auto h-1.5 w-10 rounded-full bg-foreground/15" />
          </div>
          <div className="flex items-center gap-2 rounded-md border border-border bg-muted/50 px-2 py-1.5">
            <Users className="h-3 w-3 text-muted-foreground shrink-0" />
            <span className="text-[10px] text-muted-foreground">Guest count</span>
            <span className="ml-auto h-1.5 w-7 rounded-full bg-foreground/15" />
          </div>
        </div>

        {/* Submit bar */}
        <div
          aria-hidden="true"
          className="h-7 w-full rounded-md bg-primary text-primary-foreground text-[10px] font-semibold flex items-center justify-center tracking-[-0.01em]"
        >
          Send enquiry
        </div>
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-card">
      <Image
        src="/images/venues/venue-4.png"
        alt="Arched courtyard terrace arranged with candles and dining tables at sunset"
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#1c1917]/70 via-[#1c1917]/15 to-transparent"
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        className="absolute left-3 right-3 bottom-3 flex items-center gap-2 rounded-lg bg-card/95 backdrop-blur-sm border border-border/80 px-2.5 py-2 shadow-sm"
      >
        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success-soft text-success">
          <Check className="h-3 w-3 stroke-[2.5]" />
        </span>
        <div className="min-w-0">
          <span className="block text-[10.5px] font-semibold text-foreground leading-tight">
            Details finalised
          </span>
          <span className="block text-[9.5px] text-muted-foreground leading-tight">
            Ready for your celebration
          </span>
        </div>
      </div>
    </div>
  );
}
