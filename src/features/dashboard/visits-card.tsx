"use client";
import { ArrowUp, ArrowDown, Minus, Calendar as CalendarIcon } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { VisitsAreaChart } from "@/components/charts/visits-area-chart";

export function VisitsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Visits</CardTitle>
        <div className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground">
          <CalendarIcon className="h-3.5 w-3.5" /> 19 Aug – 25 Aug
        </div>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex flex-wrap gap-6">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary"><ArrowDown className="h-4 w-4" /></span>
            <div><p className="text-sm font-bold leading-none">1.400</p><p className="text-xs text-muted-foreground">Min. Visits</p></div>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary"><Minus className="h-4 w-4" /></span>
            <div><p className="text-sm font-bold leading-none">3.100</p><p className="text-xs text-muted-foreground">Avg. Visits</p></div>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary"><ArrowUp className="h-4 w-4" /></span>
            <div><p className="text-sm font-bold leading-none">9.500</p><p className="text-xs text-muted-foreground">Max. Visits</p></div>
          </div>
        </div>
        <VisitsAreaChart />
      </CardContent>
    </Card>
  );
}
