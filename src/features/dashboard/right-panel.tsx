"use client";
import { Settings, ChevronLeft, ChevronRight } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { currentUser } from "@/data/users";
import { initials } from "@/lib/utils";
import { useState } from "react";

const activity = [
  { day: "12 September", items: [
    { time: "08:30", user: "Regina Cooper", text: "Added new project #443" },
    { time: "15:00", user: "Kristin Edwards", text: "Updated project #488" },
    { time: "17:20", user: "Regina Cooper", text: "Closed project #129" },
  ]},
  { day: "11 September", items: [
    { time: "14:00", user: "Jorge Robertson", text: "Completed project #389" },
    { time: "15:20", user: "Regina Cooper", text: "Closed project #401" },
  ]},
];

export function DashboardRightPanel() {
  const [month, setMonth] = useState("September 2020");
  return (
    <div className="w-full space-y-6 xl:w-[300px] xl:shrink-0">
      <div className="flex items-center gap-3">
        <Avatar className="h-11 w-11"><AvatarImage src={currentUser.avatar} /><AvatarFallback>{initials(currentUser.name)}</AvatarFallback></Avatar>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">ArtTemplate</p>
          <p className="truncate text-xs text-muted-foreground">{currentUser.email}</p>
        </div>
        <button className="rounded-lg p-2 text-muted-foreground hover:bg-muted"><Settings className="h-4 w-4" /></button>
      </div>

      <div className="rounded-2xl border border-border p-4">
        <div className="mb-3 flex items-center justify-between">
          <button onClick={() => setMonth("August 2020")} className="rounded p-1 hover:bg-muted"><ChevronLeft className="h-4 w-4" /></button>
          <p className="text-sm font-semibold">{month}</p>
          <button onClick={() => setMonth("October 2020")} className="rounded p-1 hover:bg-muted"><ChevronRight className="h-4 w-4" /></button>
        </div>
        <div className="grid grid-cols-7 gap-y-1 text-center text-xs">
          {["MO", "TU", "WE", "TH", "FR", "SA", "SU"].map((d) => <span key={d} className="text-muted-foreground">{d}</span>)}
          {Array.from({ length: 30 }).map((_, i) => (
            <span
              key={i}
              className={`rounded-full py-1 ${i + 1 === 12 ? "bg-primary text-primary-foreground" : "hover:bg-muted cursor-pointer"}`}
            >
              {i + 1}
            </span>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-3 text-base font-bold">Recent Activity</p>
        <div className="space-y-4">
          {activity.map((group) => (
            <div key={group.day}>
              <p className="mb-2 text-xs font-semibold text-muted-foreground">{group.day}</p>
              <div className="space-y-3 border-l border-border pl-3">
                {group.items.map((it, i) => (
                  <div key={i} className="text-xs">
                    <span className="font-semibold text-primary">{it.time}</span>
                    <p><span className="font-medium">{it.user}</span> {it.text}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
