import { Transaction, Payment } from "@/types";
import { users } from "./users";

export const transactions: Transaction[] = [
  { id: "tx1", user: users[6], time: "08:00 AM", date: "19 August", amount: 1400, type: "Payment" },
  { id: "tx2", user: users[7], time: "09:45 AM", date: "19 August", amount: -850, type: "Refund" },
  { id: "tx3", user: users[3], time: "10:15 AM", date: "20 August", amount: 2050, type: "Payment" },
  { id: "tx4", user: users[8], time: "10:50 AM", date: "23 August", amount: 650, type: "Payment" },
  { id: "tx5", user: users[9], time: "12:45 AM", date: "25 August", amount: 900, type: "Payment" },
];

export const payments: Payment[] = [
  { id: "pm1", icon: "🛍️", color: "#4ade80", label: "Shopping", time: "08:00 AM", date: "19 August", amount: -1400 },
  { id: "pm2", icon: "✈️", color: "#a78bfa", label: "Travel", time: "09:45 AM", date: "21 August", amount: -850 },
  { id: "pm3", icon: "🛒", color: "#facc15", label: "Food", time: "10:15 AM", date: "24 August", amount: -2150 },
  { id: "pm4", icon: "💊", color: "#f87171", label: "Medicine", time: "10:50 AM", date: "24 August", amount: -650 },
  { id: "pm5", icon: "🏋️", color: "#4ade80", label: "Sport", time: "12:45 AM", date: "28 August", amount: -900 },
];
