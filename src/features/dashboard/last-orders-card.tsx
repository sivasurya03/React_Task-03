"use client";
import { MoreVertical, Calendar as CalendarIcon } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { orders } from "@/data/ecommerce";
import { formatCurrency, initials } from "@/lib/utils";

export function LastOrdersCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Last Orders</CardTitle>
        <div className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground">
          <CalendarIcon className="h-3.5 w-3.5" /> 19 Aug – 25 Aug
        </div>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <table className="w-full min-w-[520px] text-sm">
          <thead>
            <tr className="text-left text-xs text-muted-foreground">
              <th className="pb-3 font-medium">Customer Name</th>
              <th className="pb-3 font-medium">Order No.</th>
              <th className="pb-3 font-medium">Amount</th>
              <th className="pb-3 font-medium">Payment Type</th>
              <th className="pb-3 font-medium">Date</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {orders.slice(0, 4).map((o) => (
              <tr key={o.id} className="border-t border-border">
                <td className="flex items-center gap-2.5 py-3">
                  <Avatar className="h-8 w-8"><AvatarImage src={o.customer.avatar} /><AvatarFallback>{initials(o.customer.name)}</AvatarFallback></Avatar>
                  {o.customer.name}
                </td>
                <td className="py-3 text-muted-foreground">{o.orderNo}</td>
                <td className="py-3 font-semibold">{formatCurrency(o.amount)}</td>
                <td className="py-3 text-muted-foreground">{o.paymentType}</td>
                <td className="py-3 text-muted-foreground">{o.date}</td>
                <td className="py-3 text-right"><MoreVertical className="ml-auto h-4 w-4 text-muted-foreground" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}
