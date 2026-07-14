"use client";
import { LineChart, Line, ResponsiveContainer } from "recharts";

export function KpiLine({ data, dataKey, color }: { data: Record<string, unknown>[]; dataKey: string; color: string }) {
  return (
    <ResponsiveContainer width={90} height={36}>
      <LineChart data={data}>
        <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}
