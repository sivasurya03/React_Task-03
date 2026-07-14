"use client";

import { PageHeader } from "@/components/shared/page-header";
import { KpiCard } from "@/components/shared/kpi-card";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { AnalyticsAreaChart } from "@/components/charts/analytics-area-chart";
import { DonutChart } from "@/components/charts/donut-chart";
import { StatPill } from "@/components/shared/stat-pill";
import { onlineUsersBreakdown } from "@/lib/constants";
import { DollarSign, BarChart3, Users, Calendar as CalendarIcon, MoreHorizontal, Chrome, Apple, Globe, Search } from "lucide-react";
import { BarChart, Bar, XAxis, ResponsiveContainer, Tooltip } from "recharts";
import { statisticsData } from "@/lib/constants";

function MiniStatCard({ icon: Icon, label, sub, value }: { icon: React.ElementType; label: string; sub: string; value: string }) {
  return (
    <Card className="p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon className="h-5 w-5" />
          <div>
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="text-sm font-semibold">{sub}</p>
          </div>
        </div>
        <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
      </div>
      <div className="rounded-xl bg-muted px-4 py-3 text-lg font-bold">
        {value} <span className="text-xs font-normal text-muted-foreground">/Sessions</span>
      </div>
    </Card>
  );
}

export default function DashboardGrowthPage() {
  return (
    <div>
      <PageHeader title="Overview" showRange />
      <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <KpiCard label="Total Profit" value="$12.500" change="50.8%" icon={DollarSign} />
        <KpiCard label="Total Sales" value="30.800K" change="10.5%" icon={BarChart3} positive={false} />
        <KpiCard label="New Users" value="6.300K" change="24.9%" icon={Users} />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card className="ring-2 ring-primary/40">
          <CardHeader>
            <CardTitle>Statistics</CardTitle>
            <div className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground">
              <CalendarIcon className="h-3.5 w-3.5" /> 19 Aug – 25 Aug
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={statisticsData} margin={{ left: -20, right: 10, top: 10 }}>
                <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                <Tooltip cursor={{ fill: "hsl(var(--muted))" }} />
                <Bar dataKey="income" stackId="a" fill="#16a34a" radius={[0, 0, 4, 4]} maxBarSize={22} />
                <Bar dataKey="expense" stackId="a" fill="#6ee7b7" radius={[0, 0, 0, 0]} maxBarSize={22} />
                <Bar dataKey="income" stackId="a" fill="#fde68a" radius={[4, 4, 0, 0]} maxBarSize={22} />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-2 flex gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-green-600" /> Sales</span>
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-green-300" /> Expenses</span>
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-amber-300" /> Profit</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Analytics</CardTitle>
            <div className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground">
              <CalendarIcon className="h-3.5 w-3.5" /> 19 Aug – 25 Aug
            </div>
          </CardHeader>
          <CardContent>
            <div className="mb-2 flex gap-6">
              <StatPill direction="up" value="$5,850" label="" />
              <StatPill direction="down" value="$1,750" label="" />
            </div>
            <AnalyticsAreaChart />
          </CardContent>
        </Card>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <MiniStatCard icon={Chrome} label="Top Browser" sub="Chrome" value="2500" />
        <MiniStatCard icon={Apple} label="Top Platform" sub="Mac OS" value="2200" />
        <Card className="p-5 row-span-2">
          <div className="mb-2 flex items-center justify-between">
            <CardTitle>Online Users</CardTitle>
            <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
          </div>
          <DonutChart data={onlineUsersBreakdown.map((d) => ({ ...d, value: d.value }))} total="1.883" label="Online" />
          <div className="mt-4 grid grid-cols-3 text-center text-sm">
            <div><p className="font-bold">350</p><p className="text-xs text-muted-foreground">Web</p></div>
            <div><p className="font-bold">895</p><p className="text-xs text-muted-foreground">iOS</p></div>
            <div><p className="font-bold">638</p><p className="text-xs text-muted-foreground">Android</p></div>
          </div>
        </Card>
        <MiniStatCard icon={Globe} label="Top Country" sub="Australia" value="4550" />
        <MiniStatCard icon={Search} label="Top Search Engine" sub="Google" value="3100" />
      </div>
    </div>
  );
}
