"use client";

import React, { useState, useMemo } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts";
import { useOwnerRevenueSeries } from "../hooks/useOwnerDashboard";
import { OwnerRevenueMonthPoint } from "../types/dashboard.types";

interface OwnerRevenueChartProps {
  venueId?: string;
}

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatMonthLabel(key: string): string {
  if (!key) return "";
  const parts = key.split("-");
  if (parts.length === 2) {
    const monthIdx = parseInt(parts[1], 10) - 1;
    if (monthIdx >= 0 && monthIdx < 12) {
      return MONTH_NAMES[monthIdx];
    }
  }
  return key;
}

export function OwnerRevenueChart({ venueId }: OwnerRevenueChartProps) {
  const [range, setRange] = useState<"6m" | "12m">("6m");
  const { data: rawSeries = [], isLoading } = useOwnerRevenueSeries(range, venueId);

  const chartData = useMemo(() => {
    return rawSeries.map((item: OwnerRevenueMonthPoint) => {
      const label = formatMonthLabel(item.month);
      const revInThousands = Number((item.revenue / 1000).toFixed(1));
      return {
        key: item.month,
        month: label,
        revenue: revInThousands,
        exactRevenue: item.revenue,
        bookings: item.bookings,
      };
    });
  }, [rawSeries]);

  const { totalPayout, totalBookings } = useMemo(() => {
    const sum = chartData.reduce((acc, curr) => acc + curr.exactRevenue, 0);
    const bookings = chartData.reduce((acc, curr) => acc + curr.bookings, 0);
    return {
      totalPayout: `₹${Math.round(sum).toLocaleString("en-IN")}`,
      totalBookings: `${bookings} paid ${bookings === 1 ? "booking" : "bookings"}`,
    };
  }, [chartData]);

  return (
    <div className="bg-white border border-[#ECE7E0] rounded-xl sm:rounded-2xl p-4 sm:p-5 flex flex-col justify-between shadow-xs transition-shadow">
      {/* Header and Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-[16px] font-bold text-[#1D1B19] tracking-tight">
            Revenue
          </h2>
          <p className="text-[12.5px] text-[#6B655D] mt-0.5 font-normal">
            <span className="font-semibold text-[#1D1B19]">{totalPayout}</span> net payout · {totalBookings}
          </p>
        </div>

        <div className="inline-flex items-center p-0.5 rounded-full bg-[#FAF8F5] border border-[#ECE7E0] self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setRange("6m")}
            className={`px-3 py-1 rounded-full text-[12px] font-semibold transition-all ${
              range === "6m"
                ? "bg-[#1D1B19] text-white shadow-xs"
                : "text-[#6B655D] hover:text-[#1D1B19]"
            }`}
          >
            Last 6 months
          </button>
          <button
            type="button"
            onClick={() => setRange("12m")}
            className={`px-3 py-1 rounded-full text-[12px] font-semibold transition-all ${
              range === "12m"
                ? "bg-[#1D1B19] text-white shadow-xs"
                : "text-[#6B655D] hover:text-[#1D1B19]"
            }`}
          >
            Last 12 months
          </button>
        </div>
      </div>

      {/* Recharts Bar Graph */}
      <div className="w-full mt-4 h-[210px]">
        {isLoading ? (
          <div className="w-full h-full flex items-center justify-center text-xs text-[#9B958D] animate-pulse">
            Loading revenue data...
          </div>
        ) : chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 12, right: 6, left: -22, bottom: 0 }}
            >
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#6B655D", fontSize: 11.5, fontWeight: 500 }}
                dy={6}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#9B958D", fontSize: 10 }}
                tickFormatter={(v) => `₹${v}k`}
                dx={-2}
              />
              <Tooltip
                cursor={{ fill: "rgba(240, 201, 196, 0.2)", radius: 6 }}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const item = payload[0].payload;
                    return (
                      <div className="bg-[#1D1B19] text-white px-3 py-2 rounded-lg shadow-md border border-[#3A3631] text-[11px] space-y-0.5">
                        <p className="font-semibold text-white/80">{item.month} ({item.key})</p>
                        <p className="text-[13px] font-bold text-white">
                          ₹{Math.round(item.exactRevenue).toLocaleString("en-IN")}
                        </p>
                        <p className="text-[10px] text-white/60">
                          {item.bookings} paid {item.bookings === 1 ? "booking" : "bookings"}
                        </p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar dataKey="revenue" radius={[6, 6, 2, 2]} maxBarSize={36}>
                {chartData.map((entry, index) => {
                  const isLatest = index === chartData.length - 1;
                  return (
                    <Cell
                      key={`cell-${entry.key}`}
                      fill={isLatest ? "#C8372D" : "#F0C9C4"}
                      className="hover:opacity-90 transition-opacity"
                    />
                  );
                })}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs text-[#6B655D]">
            No revenue recorded for this period yet.
          </div>
        )}
      </div>
    </div>
  );
}
