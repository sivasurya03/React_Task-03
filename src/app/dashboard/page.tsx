"use client";

import { PageHeader } from "@/components/shared/page-header";
import { KpiCard } from "@/components/shared/kpi-card";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { StatisticsBarChart } from "@/components/charts/statistics-bar-chart";
import { AnalyticsAreaChart } from "@/components/charts/analytics-area-chart";
import { DonutChart } from "@/components/charts/donut-chart";
import { DivergingBarChart } from "@/components/charts/diverging-bar-chart";
import { StatPill } from "@/components/shared/stat-pill";
import { LastOrdersCard } from "@/features/dashboard/last-orders-card";
import { TransactionsCard } from "@/features/dashboard/transactions-card";

import {
  DollarSign,
  BarChart3,
  UserPlus,
  Calendar as CalendarIcon,
  MoreHorizontal,
} from "lucide-react";

export default function DashboardOnePage() {
  return (
    <div>
      <PageHeader title="Overview" showRange />

      <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <KpiCard
          label="Total Income"
          value="$8.500"
          change="50.8%"
          icon={DollarSign}
        />

        <KpiCard
          label="Total Sales"
          value="3.500K"
          change="10.5%"
          icon={BarChart3}
          positive={false}
        />

        <KpiCard
          label="New Clients"
          value="2.500K"
          change="24.9%"
          icon={UserPlus}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Statistics</CardTitle>

            <div className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground">
              <CalendarIcon className="h-3.5 w-3.5" />
              19 Aug – 25 Aug
            </div>
          </CardHeader>

          <CardContent>
            <StatisticsBarChart />

            <div className="mt-2 flex items-center justify-end gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-green-600" />
                Income
              </span>

              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-green-300" />
                Expense
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Analytics</CardTitle>

            <div className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground">
              <CalendarIcon className="h-3.5 w-3.5" />
              19 Aug – 25 Aug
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

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-[1fr_1.8fr]">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Sales</CardTitle>

            <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
          </CardHeader>

          <CardContent>
            <DonutChart
              total="3.500"
              label="Total"
              data={[
                {
                  name: "Current",
                  value: 2500,
                  color: "#16a34a",
                },
                {
                  name: "Rest",
                  value: 1000,
                  color: "#bbf7d0",
                },
              ]}
            />

            <div className="mt-6 space-y-3 text-sm">
              <div className="flex items-center justify-between border-t border-border pt-3">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <span className="h-2.5 w-2.5 rounded-full bg-green-600" />
                  Current Week
                </span>

                <span className="font-semibold">
                  2.500 <span className="text-green-600">↑ 8.8%</span>
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <span className="h-2.5 w-2.5 rounded-full bg-green-200" />
                  Last Week
                </span>

                <span className="font-semibold">
                  1.000 <span className="text-red-500">↓ 5.8%</span>
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="grid grid-cols-3 items-center">
            <CardTitle>Statistics</CardTitle>

            <div className="flex justify-center gap-8 text-xs text-muted-foreground">
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-green-600" />
                Income
              </span>

              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-green-300" />
                Expense
              </span>
            </div>

            <div className="flex justify-end">
              <div className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground">
                <CalendarIcon className="h-3.5 w-3.5" />
                19 Aug – 25 Aug
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <DivergingBarChart />
          </CardContent>
        </Card>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <LastOrdersCard />
        </div>

        <TransactionsCard />
      </div>
    </div>
  );
}