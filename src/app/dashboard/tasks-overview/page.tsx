"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DonutChart } from "@/components/charts/donut-chart";
import { StatisticsBarChart } from "@/components/charts/statistics-bar-chart";
import { DashboardRightPanel } from "@/features/dashboard/right-panel";
import { useTaskStore } from "@/store/task-store";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Checkbox } from "@/components/ui/checkbox";
import { initials, cn } from "@/lib/utils";
import { Calendar as CalendarIcon, Download, Plus, MoreHorizontal, Zap } from "lucide-react";
import { toast } from "sonner";

const hours = Array.from({ length: 24 }).map((_, i) => `${i === 0 ? 12 : i > 12 ? i - 12 : i}${i < 12 ? "AM" : "PM"}`);
const days = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"];
const busy = new Set(["TU-2AM", "TU-9AM", "TH-8AM", "FR-2AM", "FR-9AM"]);

export default function DashboardTasksOverviewPage() {
  const { tasks } = useTaskStore();
  const [range, setRange] = useState<"Day" | "Week" | "Month">("Day");
  const total = tasks.length;
  const newTasks = tasks.filter((t) => t.status === "todo").length;
  const inProgress = tasks.filter((t) => t.status === "in-progress").length;
  const done = tasks.filter((t) => t.status === "completed").length;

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

        <div className="mb-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: "Total Tasks", value: total },
            { label: "New Tasks", value: newTasks * 17 },
            { label: "In Progress", value: inProgress * 60 },
            { label: "Done Tasks", value: done * 45 },
          ].map((s) => (
            <Card key={s.label} className="p-5">
              <p className="text-2xl font-bold">{s.value}</p>
              <p className="text-sm text-muted-foreground">{s.label}</p>
            </Card>
          ))}
        </div>

        <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Statistics</CardTitle>
              <div className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground">
                <CalendarIcon className="h-3.5 w-3.5" /> 19 Aug – 25 Aug
              </div>
            </CardHeader>
            <CardContent><StatisticsBarChart /></CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Projects</CardTitle></CardHeader>
            <CardContent>
              <DonutChart total="830" label="Projects" data={[
                { name: "Ongoing", value: 420, color: "#16a34a" },
                { name: "Hold", value: 210, color: "#fde68a" },
                { name: "Done", value: 200, color: "#6ee7b7" },
              ]} />
              <div className="mt-4 flex justify-around text-center text-sm">
                <div><p className="font-bold">420</p><p className="text-xs text-muted-foreground">Ongoing</p></div>
                <div><p className="font-bold">210</p><p className="text-xs text-muted-foreground">Hold</p></div>
                <div><p className="font-bold">200</p><p className="text-xs text-muted-foreground">Done</p></div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Active Tasks</CardTitle>
              <div className="flex overflow-hidden rounded-lg border border-border text-xs">
                {(["Day", "Week", "Month"] as const).map((r) => (
                  <button key={r} onClick={() => setRange(r)} className={cn("px-3 py-1.5 font-medium", range === r ? "bg-primary text-primary-foreground" : "hover:bg-muted")}>
                    {r}
                  </button>
                ))}
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {tasks.slice(0, 4).map((t) => (
                <div key={t.id} className="flex items-center gap-3 border-l-4 pl-3" style={{ borderColor: t.labelColor }}>
                  <Checkbox defaultChecked={t.status === "completed"} />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-muted-foreground">Regina Cooper</p>
                    <p className="truncate text-sm">Sending {t.title} for revision to Leslie Miles</p>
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

        <Card>
          <CardHeader>
            <CardTitle>Posting Tasks</CardTitle>
            <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <div className="mb-3 text-xs text-muted-foreground">Immediate tasks: Wednesday at 10AM / Wednesday at 4PM</div>
            <div className="min-w-[900px]">
              <div className="grid grid-cols-[40px_repeat(24,1fr)] gap-1 pb-1 text-[10px] text-muted-foreground">
                <span />
                {hours.map((h) => <span key={h} className="text-center">{h}</span>)}
              </div>
              {days.map((d) => (
                <div key={d} className="grid grid-cols-[40px_repeat(24,1fr)] gap-1 py-0.5">
                  <span className="text-xs text-muted-foreground">{d}</span>
                  {hours.map((h, i) => {
                    const key = `${d}-${h}`;
                    const active = busy.has(key);
                    return (
                      <div
                        key={i}
                        title={active ? "2 tasks" : ""}
                        className={cn("flex h-6 items-center justify-center rounded", active ? "bg-primary/80" : "bg-muted")}
                      >
                        {active && <Zap className="h-3 w-3 text-white" />}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
      <DashboardRightPanel />
    </div>
  );
}
