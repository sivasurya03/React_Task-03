"use client";
import { ArrowUp, ArrowDown, LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function KpiCard({
  label, value, change, icon: Icon, positive = true,
}: {
  label: string;
  value: string;
  change?: string;
  icon?: LucideIcon;
  positive?: boolean;
}) {
  return (
    <Card className="flex items-center justify-between gap-4 p-5">
      <div className="min-w-0">
        <p className="truncate text-sm text-muted-foreground">{label}</p>
        <div className="flex items-baseline gap-2">
          <p className="text-2xl font-bold">{value}</p>
          {change && (
            <span className={cn("flex items-center text-xs font-semibold", positive ? "text-primary" : "text-destructive")}>
              {positive ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
              {change}
            </span>
          )}
        </div>
      </div>
      {Icon && (
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Icon className="h-6 w-6" />
        </div>
      )}
    </Card>
  );
}