import { PageHeader } from "@/components/shared/page-header";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { StatisticsBarChart } from "@/components/charts/statistics-bar-chart";
import { BalanceMiniChart } from "@/components/charts/balance-mini-chart";
import { MyCardsWidget } from "@/features/finance/my-cards-widget";
import { ContactsWidget } from "@/features/finance/contacts-widget";
import { TransactionsCard } from "@/features/dashboard/transactions-card";
import { payments } from "@/data/finance";
import { formatCurrency } from "@/lib/utils";
import { MoreHorizontal, Calendar as CalendarIcon } from "lucide-react";

export default function FinanceDashboardPage() {
  return (
    <div>
      <PageHeader title="Overview" showRange />
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_320px]">
        <div className="min-w-0 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Card className="bg-gradient-to-br from-primary-600 to-primary-700 p-5 text-white">
              <p className="text-sm opacity-80">Income</p>
              <p className="text-2xl font-bold">$5.750</p>
              <div className="mt-2 h-1.5 w-full rounded-full bg-white/25"><div className="h-full w-3/4 rounded-full bg-white" /></div>
            </Card>
            <Card className="bg-primary-100 p-5 text-primary-900">
              <p className="text-sm opacity-70">Spent</p>
              <p className="text-2xl font-bold">$2.400</p>
              <div className="mt-2 h-1.5 w-full rounded-full bg-primary-300/40"><div className="h-full w-1/3 rounded-full bg-primary-700" /></div>
            </Card>
            <Card className="p-5">
              <p className="text-sm text-muted-foreground">Total Bonus</p>
              <p className="text-2xl font-bold">5.100K</p>
              <p className="text-xs font-semibold text-primary">↑ 24.9%</p>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Balance</CardTitle>
              <div className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground">
                <CalendarIcon className="h-3.5 w-3.5" /> 19 Aug – 25 Aug
              </div>
            </CardHeader>
            <CardContent>
              <div className="mb-4 flex gap-8 text-sm">
                <div><p className="text-muted-foreground">Income</p><p className="font-bold text-primary">↑ 24.500</p></div>
                <div><p className="text-muted-foreground">Spending</p><p className="font-bold text-destructive">↓ 9.400</p></div>
              </div>
              <StatisticsBarChart />
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <TransactionsCard />
            <Card>
              <CardHeader>
                <CardTitle>Payments</CardTitle>
                <button className="text-muted-foreground hover:text-foreground"><MoreHorizontal className="h-4 w-4" /></button>
              </CardHeader>
              <CardContent className="space-y-4">
                {payments.map((p) => (
                  <div key={p.id} className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full text-lg" style={{ background: `${p.color}22` }}>{p.icon}</span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold">{p.label}</p>
                      <p className="text-xs text-muted-foreground">{p.time} — {p.date}</p>
                    </div>
                    <p className="text-sm font-bold text-destructive">{formatCurrency(p.amount)}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="space-y-4">
          <MyCardsWidget />
          <ContactsWidget />
          <Card className="overflow-hidden bg-gradient-to-br from-primary-700 to-primary-900 p-5 text-white">
            <p className="text-sm opacity-80">Balance</p>
            <p className="text-3xl font-bold">$27,500.00</p>
            <BalanceMiniChart />
          </Card>
        </div>
      </div>
    </div>
  );
}
