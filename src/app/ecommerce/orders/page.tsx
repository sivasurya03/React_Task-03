"use client";

import { useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { DataTable } from "@/components/shared/data-table";
import { orders } from "@/data/ecommerce";
import { Order } from "@/types";
import { formatCurrency, initials } from "@/lib/utils";

const statusVariant: Record<Order["status"], "default" | "warning" | "destructive"> = {
  Completed: "default",
  Pending: "warning",
  Cancelled: "destructive",
};

export default function OrdersPage() {
  const [query, setQuery] = useState("");
  const filtered = orders.filter((o) => o.customer.name.toLowerCase().includes(query.toLowerCase()) || o.orderNo.includes(query));

  const columns: ColumnDef<Order>[] = [
    {
      accessorKey: "customer",
      header: "Customer",
      cell: ({ row }) => (
        <div className="flex items-center gap-2.5">
          <Avatar className="h-8 w-8"><AvatarImage src={row.original.customer.avatar} /><AvatarFallback>{initials(row.original.customer.name)}</AvatarFallback></Avatar>
          <span className="font-medium">{row.original.customer.name}</span>
        </div>
      ),
    },
    { accessorKey: "orderNo", header: "Order No.", cell: ({ row }) => <span className="text-muted-foreground">{row.original.orderNo}</span> },
    { accessorKey: "amount", header: "Amount", cell: ({ row }) => formatCurrency(row.original.amount) },
    { accessorKey: "paymentType", header: "Payment Type" },
    { accessorKey: "date", header: "Date", cell: ({ row }) => <span className="text-muted-foreground">{row.original.date}</span> },
    { accessorKey: "status", header: "Status", cell: ({ row }) => <Badge variant={statusVariant[row.original.status]}>{row.original.status}</Badge> },
  ];

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Orders</h1>
      <div className="mb-4 relative max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input className="pl-9" placeholder="Search orders…" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      <DataTable columns={columns} data={filtered} />
    </div>
  );
}
