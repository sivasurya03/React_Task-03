"use client";
import { useState } from "react";
import { toast } from "sonner";
import { Minus, Plus, Heart, ImageIcon } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Product } from "@/types";
import { formatCurrency, cn } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";

export function ProductModal({ product, open, onOpenChange }: { product: Product | null; open: boolean; onOpenChange: (o: boolean) => void }) {
  const [qty, setQty] = useState(1);
  const { add, toggleWishlist, wishlist } = useCartStore();
  if (!product) return null;
  const wished = wishlist.includes(product.id);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl p-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div>
            <div className="flex aspect-square items-center justify-center rounded-2xl bg-muted">
              <ImageIcon className="h-16 w-16 text-muted-foreground/40" />
            </div>
            <div className="mt-3 grid grid-cols-4 gap-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex aspect-square items-center justify-center rounded-xl bg-muted">
                  <ImageIcon className="h-6 w-6 text-muted-foreground/40" />
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-xl font-bold">{product.name}</h2>
            <p className="mb-4 text-sm text-muted-foreground">SKU: {product.sku}</p>
            <p className="mb-5 text-sm leading-relaxed text-muted-foreground">{product.description}</p>

            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="mb-1 text-xs font-semibold uppercase text-muted-foreground">Quantity</p>
                <div className="flex items-center gap-3 rounded-lg border border-input px-2 py-1.5">
                  <button onClick={() => setQty((q) => Math.max(1, q - 1))}><Minus className="h-4 w-4" /></button>
                  <span className="w-6 text-center">{qty}</span>
                  <button onClick={() => setQty((q) => q + 1)}><Plus className="h-4 w-4" /></button>
                </div>
              </div>
              <p className="text-2xl font-bold">{formatCurrency(product.price)}</p>
            </div>

            <div className="mb-6 flex gap-3">
              <Button className="flex-1" onClick={() => { add(product, qty); toast.success("Added to cart"); }}>Add to Cart</Button>
              <Button variant="outline" size="icon" onClick={() => toggleWishlist(product.id)}>
                <Heart className={cn("h-4 w-4", wished && "fill-destructive text-destructive")} />
              </Button>
            </div>

            <p className="mb-3 text-sm font-semibold">Specifications</p>
            <div className="space-y-2.5 text-sm">
              {product.specs.map((s) => (
                <div key={s.label} className="flex justify-between border-b border-border pb-2.5">
                  <span className="text-muted-foreground">{s.label}</span><span className="font-medium">{s.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-4"><Badge variant={product.status === "Available" ? "default" : "outline"}>{product.status}</Badge></div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
