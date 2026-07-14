"use client";
import { MoreHorizontal } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { DonutChart } from "@/components/charts/donut-chart";
import { socialBreakdown } from "@/lib/constants";

export function FollowersDonutCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Followers</CardTitle>
        <button className="text-muted-foreground hover:text-foreground"><MoreHorizontal className="h-4 w-4" /></button>
      </CardHeader>
      <CardContent>
        <DonutChart data={socialBreakdown} total="21.800" label="Total" />
        <div className="mt-6 grid grid-cols-2 gap-y-3">
          {socialBreakdown.map((s) => (
            <div key={s.name} className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: s.color }} />
              <span className="text-sm text-muted-foreground">{s.name}</span>
              <span className="ml-auto text-sm font-semibold">{(s.value / 1000).toFixed(1)}k</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
