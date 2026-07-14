import { create } from "zustand";
import { Product } from "@/types";

interface CartLine {
  product: Product;
  qty: number;
}

interface CartState {
  lines: CartLine[];
  wishlist: string[];
  add: (product: Product, qty?: number) => void;
  toggleWishlist: (id: string) => void;
}

export const useCartStore = create<CartState>((set) => ({
  lines: [],
  wishlist: [],
  add: (product, qty = 1) =>
    set((s) => {
      const existing = s.lines.find((l) => l.product.id === product.id);
      if (existing) {
        return { lines: s.lines.map((l) => (l.product.id === product.id ? { ...l, qty: l.qty + qty } : l)) };
      }
      return { lines: [...s.lines, { product, qty }] };
    }),
  toggleWishlist: (id) =>
    set((s) => ({ wishlist: s.wishlist.includes(id) ? s.wishlist.filter((w) => w !== id) : [...s.wishlist, id] })),
}));
