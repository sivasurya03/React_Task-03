"use client";

import { useMemo, useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { toast } from "sonner";
import { Search, Download, Plus, MoreVertical, Pencil, Trash2, Eye } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogBody, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { DataTable } from "@/components/shared/data-table";
import { products as seed } from "@/data/ecommerce";
import { Product } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { ProductModal } from "@/features/ecommerce/product-modal";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>(seed);
  const [tab, setTab] = useState("all");
  const [query, setQuery] = useState("");
  const [selection, setSelection] = useState({});
  const [viewing, setViewing] = useState<Product | null>(null);
  const [viewOpen, setViewOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const filtered = useMemo(() => {
    let list = products;
    if (tab === "available") list = list.filter((p) => p.status === "Available");
    if (tab === "disabled") list = list.filter((p) => p.status === "Disabled");
    if (query) list = list.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));
    return list;
  }, [products, tab, query]);

  const toggleStatus = (id: string) => {
    setProducts((ps) => ps.map((p) => (p.id === id ? { ...p, status: p.status === "Available" ? "Disabled" : "Available" } : p)));
  };

  const deleteProduct = (id: string) => {
    setProducts((ps) => ps.filter((p) => p.id !== id));
    toast.success("Product deleted");
  };

  const columns: ColumnDef<Product>[] = [
    {
      id: "select",
      header: ({ table }) => <Checkbox checked={table.getIsAllPageRowsSelected()} onCheckedChange={(v) => table.toggleAllPageRowsSelected(!!v)} />,
      cell: ({ row }) => <Checkbox checked={row.getIsSelected()} onCheckedChange={(v) => row.toggleSelected(!!v)} />,
    },
    { accessorKey: "name", header: "Product Name", cell: ({ row }) => <span className="font-medium">{row.original.name}</span> },
    { accessorKey: "sku", header: "Product No.", cell: ({ row }) => <span className="text-muted-foreground">{row.original.sku}</span> },
    { accessorKey: "category", header: "Category" },
    { accessorKey: "date", header: "Date", cell: ({ row }) => <span className="text-muted-foreground">{row.original.date}</span> },
    { accessorKey: "price", header: "Price", cell: ({ row }) => formatCurrency(row.original.price) },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => (
        <button onClick={() => toggleStatus(row.original.id)}>
          <Badge variant={row.original.status === "Available" ? "default" : "outline"}>{row.original.status}</Badge>
        </button>
      ),
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild><button className="rounded p-1 hover:bg-muted"><MoreVertical className="h-4 w-4" /></button></DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => { setViewing(row.original); setViewOpen(true); }}><Eye className="h-4 w-4" /> View</DropdownMenuItem>
            <DropdownMenuItem onClick={() => toast.info("Edit form (demo)")}><Pencil className="h-4 w-4" /> Edit</DropdownMenuItem>
            <DropdownMenuItem onClick={() => deleteProduct(row.original.id)} className="text-destructive focus:bg-destructive/10"><Trash2 className="h-4 w-4" /> Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  const addProduct = () => {
    if (!name || !price) return toast.error("Name and price are required");
    setProducts((ps) => [
      { id: `p-${Date.now()}`, name, sku: `#${Math.floor(Math.random() * 900000)}`, category: "Notebook", date: "Today", price: Number(price), status: "Available", description: "New product.", specs: [] },
      ...ps,
    ]);
    toast.success("Product created");
    setName(""); setPrice(""); setAddOpen(false);
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Products</h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => toast.success("Products exported")}><Download className="h-4 w-4" /> Export</Button>
          <Button onClick={() => setAddOpen(true)}><Plus className="h-4 w-4" /> Add</Button>
        </div>
      </div>

      <Tabs value={tab} onValueChange={setTab} className="mb-4">
        <TabsList>
          <TabsTrigger value="all">All <span className="ml-1 rounded-full bg-muted px-1.5 text-xs">{products.length}</span></TabsTrigger>
          <TabsTrigger value="available">Available <span className="ml-1 rounded-full bg-muted px-1.5 text-xs">{products.filter((p) => p.status === "Available").length}</span></TabsTrigger>
          <TabsTrigger value="disabled">Disabled <span className="ml-1 rounded-full bg-muted px-1.5 text-xs">{products.filter((p) => p.status === "Disabled").length}</span></TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="mb-4 relative max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input className="pl-9" placeholder="Search products…" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>

      <DataTable columns={columns} data={filtered} enableRowSelection rowSelection={selection} onRowSelectionChange={setSelection} />

      <ProductModal product={viewing} open={viewOpen} onOpenChange={setViewOpen} />

      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Add Product</DialogTitle></DialogHeader>
          <DialogBody>
            <div className="space-y-1.5"><Label>Product Name</Label><Input value={name} onChange={(e) => setName(e.target.value)} /></div>
            <div className="space-y-1.5"><Label>Price</Label><Input type="number" value={price} onChange={(e) => setPrice(e.target.value)} /></div>
          </DialogBody>
          <DialogFooter><Button onClick={addProduct} className="w-full">Create Product</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
