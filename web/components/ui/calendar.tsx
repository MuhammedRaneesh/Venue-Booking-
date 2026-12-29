"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker } from "react-day-picker";
import { cn } from "@/lib/utils";

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-3 select-none", className)}
      classNames={{
        root: "w-fit",
        months: "relative flex flex-col sm:flex-row gap-4",
        month: "flex flex-col gap-3",
        month_caption:
          "flex h-9 items-center justify-center px-8 relative",
        caption_label:
          "text-[14px] font-semibold tracking-[-0.01em] text-foreground",
        nav: "absolute inset-x-0 top-0 flex h-9 items-center justify-between px-0.5 pointer-events-none",
        button_previous:
          "pointer-events-auto inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-foreground hover:bg-muted hover:border-input transition-colors cursor-pointer disabled:opacity-35 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        button_next:
          "pointer-events-auto inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-foreground hover:bg-muted hover:border-input transition-colors cursor-pointer disabled:opacity-35 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        month_grid: "w-full border-collapse",
        weekdays: "grid grid-cols-7 mb-1",
        weekday:
          "flex h-8 w-9 items-center justify-center text-[11px] font-medium text-muted-foreground uppercase tracking-[0.02em]",
        weeks: "flex flex-col gap-1",
        week: "grid grid-cols-7",
        day: "relative flex h-9 w-9 items-center justify-center p-0 text-center text-[13px]",
        day_button: cn(
          "inline-flex h-9 w-9 items-center justify-center rounded-full text-[13px] font-medium text-foreground tabular-nums",
          "transition-colors hover:bg-muted hover:text-foreground cursor-pointer",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-card",
          "aria-selected:bg-primary aria-selected:text-primary-foreground aria-selected:hover:bg-coral-700 aria-selected:hover:text-primary-foreground"
        ),
        selected:
          "[&>button]:bg-primary [&>button]:text-primary-foreground [&>button]:hover:bg-coral-700 [&>button]:hover:text-primary-foreground",
        today:
          "[&>button]:font-semibold [&>button]:ring-1 [&>button]:ring-inset [&>button]:ring-foreground/25 aria-selected:[&>button]:ring-0",
        outside: "[&>button]:text-muted-foreground/45 [&>button]:hover:text-muted-foreground",
        disabled:
          "[&>button]:text-muted-foreground/35 [&>button]:line-through [&>button]:pointer-events-none [&>button]:cursor-not-allowed",
        hidden: "invisible",
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation, className: iconClassName, ...iconProps }) =>
          orientation === "left" ? (
            <ChevronLeft className={cn("h-4 w-4", iconClassName)} {...iconProps} />
          ) : (
            <ChevronRight className={cn("h-4 w-4", iconClassName)} {...iconProps} />
          ),
      }}
      {...props}
    />
  );
}
Calendar.displayName = "Calendar";

export { Calendar };
