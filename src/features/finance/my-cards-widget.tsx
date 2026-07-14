"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useFinanceStore } from "@/store/finance-store";
import { formatCurrency, cn } from "@/lib/utils";
import { AddCardModal } from "./add-card-modal";

export function MyCardsWidget() {
  const { cards, activeCardIndex, setActiveCard } = useFinanceStore();
  const [open, setOpen] = useState(false);
  const card = cards[activeCardIndex];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Cards</CardTitle>
        <button onClick={() => setOpen(true)} className="rounded-lg border border-border p-1.5 hover:bg-muted">
          <Plus className="h-4 w-4" />
        </button>
      </CardHeader>
      <CardContent>
        <div
          className={cn(
            "relative overflow-hidden rounded-2xl p-5 text-white shadow-md",
            card.color === "green" ? "bg-gradient-to-br from-primary-600 to-primary-800" : "bg-gradient-to-br from-slate-800 to-slate-950"
          )}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs opacity-80">Current Balance</p>
              <p className="text-2xl font-bold">{formatCurrency(card.balance)}</p>
            </div>
            <span className="text-lg font-black italic tracking-tight">VISA</span>
          </div>
          <div className="mt-8 flex items-end justify-between text-sm">
            <div>
              <p>{card.holder}</p>
              <p className="tracking-widest opacity-90">•••• •••• {card.number.slice(-4)}</p>
            </div>
            <p>{card.month}/{card.year}</p>
          </div>
        </div>
        {cards.length > 1 && (
          <div className="mt-3 flex justify-center gap-1.5">
            {cards.map((c, i) => (
              <button
                key={c.id}
                onClick={() => setActiveCard(i)}
                className={cn("h-1.5 rounded-full transition-all", i === activeCardIndex ? "w-5 bg-primary" : "w-1.5 bg-muted")}
              />
            ))}
          </div>
        )}
      </CardContent>
      <AddCardModal open={open} onOpenChange={setOpen} />
    </Card>
  );
}
