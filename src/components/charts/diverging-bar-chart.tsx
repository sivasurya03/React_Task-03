"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { divergingStatsData } from "@/lib/constants";

export function DivergingBarChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart
        data={divergingStatsData}
        layout="vertical"
        margin={{ left: 0, right: 10, top: 10 }}
        barCategoryGap="0%"
        barGap={-22}
      >
        <CartesianGrid
          horizontal={false}
          stroke="hsl(var(--border))"
        />

        <XAxis
          type="number"
          domain={[-400, 400]}
          allowDataOverflow
          tickFormatter={(v) => v.toString()}
          tickLine={false}
          axisLine={false}
          tick={{
            fontSize: 12,
            fill: "hsl(var(--muted-foreground))",
          }}
        />

        <YAxis
          dataKey="day"
          type="category"
          tickLine={false}
          axisLine={false}
          tick={{
            fontSize: 12,
            fill: "hsl(var(--muted-foreground))",
          }}
          width={30}
        />

        <Tooltip
          content={({ active, payload, label }) => {
            if (!active || !payload?.length) return null;

            return (
              <div className="rounded-xl bg-white px-3 py-2 text-xs shadow-lg border">
                <p>
                  ● {Math.abs(Number(payload[0]?.value))} &nbsp;&nbsp;
                  ● {Math.abs(Number(payload[1]?.value))}
                </p>
                <p className="text-gray-500">
                  Aug {label}, 2019
                </p>
              </div>
            );
          }}
        />

        <Bar
          dataKey="income"
          fill="#22a745"
          radius={[0, 12, 12, 0]}
          barSize={22}
        />

        <Bar
          dataKey="expense"
          fill="#59d3c0"
          radius={[0, 12, 12, 0]}
          barSize={22}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}