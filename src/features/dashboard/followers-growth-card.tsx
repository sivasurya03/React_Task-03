"use client";
import { Calendar as CalendarIcon } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { FollowersBarChart } from "@/components/charts/followers-bar-chart";
import { StatPill } from "@/components/shared/stat-pill";

export function FollowersGrowthCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Followers Growth</CardTitle>
        <div className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground">
          <CalendarIcon className="h-3.5 w-3.5" /> 19 Aug – 25 Aug
        </div>
      </CardHeader>
      <CardContent>
        <div className="mb-2 flex gap-8">
          <StatPill direction="up" value="21.800" label="Current Week" />
          <StatPill direction="down" value="19.400" label="Last Week" />
        </div>
        <FollowersBarChart />
      </CardContent>
    </Card>
  );
}
