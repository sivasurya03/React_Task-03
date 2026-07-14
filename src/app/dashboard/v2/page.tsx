"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DonutChart } from "@/components/charts/donut-chart";
import { DashboardRightPanel } from "@/features/dashboard/right-panel";
import { useTaskStore } from "@/store/task-store";
import { Checkbox } from "@/components/ui/checkbox";
import { MoreHorizontal, Download, Plus } from "lucide-react";
import { toast } from "sonner";
import { BarChart, Bar, XAxis, ResponsiveContainer, Cell } from "recharts";

const weekly = [
  { d: "M", v: 220 }, { d: "T", v: 260 }, { d: "W", v: 240 }, { d: "T", v: 340 }, { d: "F", v: 250 }, { d: "S", v: 230 }, { d: "S", v: 210 },
];

export default function DashboardV2Page() {
  const { tasks } = useTaskStore();

  return (
    <div className="flex flex-col gap-6 xl:flex-row">
      <div className="min-w-0 flex-1">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-bold">Overview</h1>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={() => toast.success("Exported")}><Download className="h-4 w-4" /></Button>
            <Button onClick={() => toast.success("Task added")}><Plus className="h-4 w-4" /> Add Task</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-4 sm:col-span-1">
            <Card className="p-5"><p className="text-2xl font-bold">780</p><p className="text-sm text-muted-foreground">Total Tasks</p></Card>
            <Card className="p-5"><p className="text-2xl font-bold">540</p><p className="text-sm text-muted-foreground">New Tasks</p></Card>
          </div>
          <Card className="p-5">
            <CardTitle className="mb-3">Projects</CardTitle>
            <DonutChart total="" label="" data={[
              { name: "Ongoing", value: 420, color: "#16a34a" },
              { name: "Hold", value: 210, color: "#fde68a" },
              { name: "Done", value: 200, color: "#6ee7b7" },
            ]} />
            <div className="mt-3 flex justify-around text-center text-xs">
              <div><p className="font-bold">420</p><p className="text-muted-foreground">Ongoing</p></div>
              <div><p className="font-bold">210</p><p className="text-muted-foreground">Hold</p></div>
              <div><p className="font-bold">200</p><p className="text-muted-foreground">Done</p></div>
            </div>
          </Card>
          <Card className="p-5 sm:col-span-2 lg:col-span-2">
            <div className="mb-3 flex items-center justify-between">
              <CardTitle>Statistics</CardTitle>
              <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
            </div>
            <ResponsiveContainer width="100%" height={140}>
              <BarChart data={weekly}>
                <XAxis dataKey="d" tickLine={false} axisLine={false} tick={{ fontSize: 11 }} />
                <Bar dataKey="v" radius={[6, 6, 6, 6]} maxBarSize={18}>
                  {weekly.map((w, i) => <Cell key={i} fill={i === 3 ? "#0f4831" : "#16a34a"} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <p className="mt-2 text-sm text-muted-foreground">Completed Project <span className="float-right font-semibold text-foreground">874</span></p>
          </Card>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader><CardTitle>Active Tasks</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {tasks.slice(0, 4).map((t) => (
                <div key={t.id} className="flex items-center gap-3 border-l-4 pl-3" style={{ borderColor: t.labelColor }}>
                  <Checkbox defaultChecked={t.status === "completed"} />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-muted-foreground">Regina Cooper</p>
                    <p className="truncate text-sm">Sending {t.title} for revision to Kristin Edwards</p>
                  </div>
                  <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Total Projects</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {[
                { name: "Product Design", value: 87 },
                { name: "Graphic Design", value: 65 },
                { name: "iOS Apps", value: 100 },
                { name: "Android Apps", value: 24 },
              ].map((p) => (
                <div key={p.name}>
                  <div className="mb-1 flex justify-between text-sm"><span>{p.name}</span><span className="font-semibold">{p.value}</span></div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{ width: `${p.value}%` }} /></div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
      <DashboardRightPanel />
    </div>
  );
}
