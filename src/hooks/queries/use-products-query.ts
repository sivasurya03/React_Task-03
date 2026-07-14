"use client";
import { useQuery } from "@tanstack/react-query";
import { products } from "@/data/ecommerce";
import { Product } from "@/types";

// Example of TanStack Query wired against a mock "API" (simulated latency).
// Swap the queryFn body for a real fetch() call against your backend.
async function fetchProducts(): Promise<Product[]> {
  await new Promise((r) => setTimeout(r, 250));
  return products;
}

export function useProductsQuery() {
  return useQuery({ queryKey: ["products"], queryFn: fetchProducts });
}
