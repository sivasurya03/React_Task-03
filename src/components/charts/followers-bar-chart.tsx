"use client";
import { BarChart, Bar, XAxis, CartesianGrid, ResponsiveContainer, Cell, LabelList } from "recharts";
import { followersGrowthData } from "@/lib/constants";

export function FollowersBarChart() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={followersGrowthData} margin={{ top: 30, left: -20, right: 10 }}>
        <CartesianGrid vertical={false} stroke="hsl(var(--border))" />
        <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
        <Bar dataKey="value" radius={[6, 6, 6, 6]} maxBarSize={28}>
          {followersGrowthData.map((d, i) => (
            <Cell key={i} fill={d.faded ? "#bbf7d0" : "#16a34a"} />
          ))}
          <LabelList
            dataKey="value"
            position="top"
            content={(props) => {
              const { x, y, width, index } = props as { x: number; y: number; width: number; index: number };
              const d = followersGrowthData[index];
              if (!d.star) return null;
              return (
                <g transform={`translate(${Number(x) + Number(width) / 2 - 22}, ${Number(y) - 32})`}>
                  <rect width="44" height="22" rx="6" fill="hsl(var(--foreground))" />
                  <text x="22" y="15" textAnchor="middle" fontSize="10" fill="hsl(var(--background))">{d.value}</text>
                </g>
              );
            }}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
