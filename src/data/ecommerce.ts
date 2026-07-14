import { Product, Order, Customer } from "@/types";
import { users } from "./users";

const categories = ["Notebook", "Watch", "Phone", "Tablet", "Headphones"];
const names = [
  "MacBook Pro 15 Retina Touch Bar MV902",
  "Apple Watch Series 5 Edition GPS + Cellular",
  "Apple iPhone 11 Pro Max 256GB Space Gray",
  "Apple iPhone 11 64GB Purple",
  "iPad Pro 12.9-inch 256GB",
  "AirPods Pro with Wireless Case",
];

export const products: Product[] = Array.from({ length: 40 }).map((_, i) => {
  const name = names[i % names.length];
  return {
    id: `pr${i + 1}`,
    name,
    sku: `#79${(1000 + i).toString().slice(-4)}`,
    category: categories[i % categories.length],
    date: "12.09.20",
    price: [2500, 699, 999, 1099, 1299][i % 5],
    status: i % 6 === 0 ? "Disabled" : "Available",
    description:
      "A new dual-camera system captures more of what you see and love. The fastest chip ever in a smartphone and all-day battery life let you do more and charge less.",
    specs: [
      { label: "Display", value: "6.1-inch" },
      { label: "Chip", value: "A13 Bionic chip" },
      { label: "Camera", value: "Dual 12MP Ultra Wide" },
      { label: "OS", value: "iOS 13" },
      { label: "Capacity", value: "64GB" },
    ],
  };
});

export const orders: Order[] = Array.from({ length: 24 }).map((_, i) => ({
  id: `o${i + 1}`,
  orderNo: `#79${(800 + i).toString()}`,
  customer: users[i % users.length],
  amount: [2500, 1500, 5600, 2850, 990][i % 5],
  paymentType: i % 2 === 0 ? "Credit Card" : "PayPal",
  date: "12.09.2019",
  status: (["Completed", "Pending", "Cancelled"] as const)[i % 3],
}));

export const customers: Customer[] = users.map((u, i) => ({
  id: u.id,
  name: u.name,
  avatar: u.avatar,
  email: u.email,
  phone: u.phone,
  orders: 4 + i,
  spent: 1200 + i * 340,
  location: u.location,
}));
