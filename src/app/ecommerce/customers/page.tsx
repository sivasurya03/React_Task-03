"use client";

import { useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { DataTable } from "@/components/shared/data-table";
import { customers } from "@/data/ecommerce";
import { Customer } from "@/types";
import { formatCurrency, initials } from "@/lib/utils";

export default function CustomersPage() {
  const [query, setQuery] = useState("");
  const filtered = customers.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()));

  const columns: ColumnDef<Customer>[] = [
    {
      accessorKey: "name",
      header: "Customer",
      cell: ({ row }) => (
        <div className="flex items-center gap-2.5">
          <Avatar className="h-8 w-8"><AvatarImage src={row.original.avatar} /><AvatarFallback>{initials(row.original.name)}</AvatarFallback></Avatar>
          <span className="font-medium">{row.original.name}</span>
        </div>
      ),
    },
    { accessorKey: "email", header: "Email", cell: ({ row }) => <span className="text-muted-foreground">{row.original.email}</span> },
    { accessorKey: "phone", header: "Phone" },
    { accessorKey: "location", header: "Location" },
    { accessorKey: "orders", header: "Orders" },
    { accessorKey: "spent", header: "Total Spent", cell: ({ row }) => <span className="font-semibold">{formatCurrency(row.original.spent)}</span> },
  ];

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Customers</h1>
      <div className="mb-4 relative max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input className="pl-9" placeholder="Search customers…" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      <DataTable columns={columns} data={filtered} />
    </div>
  );
}
