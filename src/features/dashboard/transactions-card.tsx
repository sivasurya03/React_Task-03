"use client";
import { MoreHorizontal } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { transactions } from "@/data/finance";
import { formatCurrency, initials, cn } from "@/lib/utils";

export function TransactionsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Transactions</CardTitle>
        <button className="text-muted-foreground hover:text-foreground"><MoreHorizontal className="h-4 w-4" /></button>
      </CardHeader>
      <CardContent className="space-y-4">
        {transactions.map((t) => (
          <div key={t.id} className="flex items-center gap-3">
            <Avatar><AvatarImage src={t.user.avatar} /><AvatarFallback>{initials(t.user.name)}</AvatarFallback></Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{t.user.name}</p>
              <p className="text-xs text-muted-foreground">{t.time} — {t.date}</p>
            </div>
            <div className={cn("text-right text-sm font-bold", t.amount > 0 ? "text-primary" : "text-destructive")}>
              {t.amount > 0 ? "+" : "-"}{formatCurrency(Math.abs(t.amount))}
              <p className="text-xs font-normal text-muted-foreground">{t.type}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
