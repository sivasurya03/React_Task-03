"use client";
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { analyticsAreaData } from "@/lib/constants"


export function AnalyticsAreaChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={analyticsAreaData} margin={{ left: 10, right: 10, top: 10 }}>
        <defs>
          <linearGradient id="aFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#16a34a" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#16a34a" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="bFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#6ee7b7" stopOpacity={0.25} />
            <stop offset="95%" stopColor="#6ee7b7" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey="day" tickLine={false} axisLine={false} interval={0} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} padding={{ left: 15, right: 15 }} />
        <CartesianGrid vertical={true} horizontal={false} stroke="hsl(var(--border))" />

        <Tooltip
          content={({ active, payload }) => {
            if (!active || !payload?.length) return null;
            return (
              <div className="rounded-xl bg-foreground px-3 py-2 text-xs text-background shadow-popover">
                <p className="font-semibold">$1.000</p>
                <p className="opacity-70">22 August, 2019</p>
              </div>
            );
          }}
        />
        <Area type="linear" dataKey="b" stroke="#6ee7b7" strokeWidth={2} fill="url(#bFill)" dot={{ r: 4, strokeWidth: 2, stroke: "#6ee7b7", fill: "#ffffff" }} />
        <Area type="linear" dataKey="a" stroke="#16a34a" strokeWidth={2.5} fill="url(#aFill)" dot={{ r: 4, strokeWidth: 2, stroke: "#16a34a", fill: "#ffffff" }} />
      </AreaChart>
    </ResponsiveContainer>
  );
}