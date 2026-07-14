"use client";
import { AreaChart, Area, ResponsiveContainer } from "recharts";
import { balanceAreaData } from "@/lib/constants";

export function BalanceMiniChart() {
  return (
    <ResponsiveContainer width="100%" height={90}>
      <AreaChart data={balanceAreaData}>
        <defs>
          <linearGradient id="balFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff" stopOpacity={0.5} />
            <stop offset="100%" stopColor="#fff" stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area type="monotone" dataKey="v" stroke="#fff" strokeWidth={2} fill="url(#balFill)" dot={false} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
