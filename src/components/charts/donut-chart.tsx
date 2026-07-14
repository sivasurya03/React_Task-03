"use client";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

interface Slice { name: string; value: number; color: string }

export function DonutChart({ data, total, label }: { data: Slice[]; total: string; label: string }) {
  return (
    <div className="relative mx-auto h-[190px] w-[190px]">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" innerRadius={68} outerRadius={90} paddingAngle={3} cornerRadius={8} startAngle={90} endAngle={-270}>
            {data.map((d, i) => (
              <Cell key={i} fill={d.color} stroke="none" />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold">{total}</span>
        <span className="text-xs text-muted-foreground">{label}</span>
      </div>
    </div>
  );
}
