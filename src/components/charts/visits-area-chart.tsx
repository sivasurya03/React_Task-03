"use client";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { visitsData } from "@/lib/constants";

export function VisitsAreaChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={visitsData} margin={{ left: -20, right: 10, top: 10 }}>
        <defs>
          <linearGradient id="visitsFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#22a86a" stopOpacity={0.25} />
            <stop offset="95%" stopColor="#22a86a" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="hsl(var(--border))" />
        <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
        <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} tickFormatter={(v) => (v >= 1000 ? `${v / 1000}K` : v)} />
        <Tooltip
          content={({ active, payload, label }) => {
            if (!active || !payload?.length) return null;
            return (
              <div className="rounded-xl bg-foreground px-3 py-2 text-xs text-background shadow-popover">
                <p className="font-semibold">Visitors: {payload[0].value?.toLocaleString()}</p>
                <p className="opacity-70">21 August, 2019 · {label}</p>
              </div>
            );
          }}
        />
        <Area type="monotone" dataKey="visitors" stroke="#22a86a" strokeWidth={2.5} fill="url(#visitsFill)" dot={{ r: 3, fill: "#22a86a", strokeWidth: 0 }} activeDot={{ r: 5 }} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
