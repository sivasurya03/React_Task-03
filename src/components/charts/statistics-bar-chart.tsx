"use client";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { statisticsData } from "@/lib/constants";

export function StatisticsBarChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={statisticsData} margin={{ left: -20, right: 10, top: 10 }}>
        <CartesianGrid vertical={false} stroke="hsl(var(--border))" />
        <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
        <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
        <Tooltip
          cursor={{ fill: "hsl(var(--muted))" }}
          content={({ active, payload, label }) => {
            if (!active || !payload?.length) return null;
            return (
              <div className="rounded-xl bg-foreground px-3 py-2 text-xs text-background shadow-popover">
                <p><span className="text-primary-300">●</span> {payload[0].payload.income}   <span>●</span> {payload[0].payload.expense}</p>
                <p className="opacity-70">23 August, 2020 · {label}</p>
              </div>
            );
          }}
        />
        <Bar dataKey="income" stackId="a" fill="#16a34a" radius={[0, 0, 8, 8]} maxBarSize={12} />
        <Bar dataKey="expense" stackId="a" fill="#6ee7b7" radius={[8, 8, 0, 0]} maxBarSize={12} />
      </BarChart>
    </ResponsiveContainer>
  );
} 