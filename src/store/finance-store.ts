import { create } from "zustand";

export interface CardItem {
  id: string;
  holder: string;
  number: string;
  month: string;
  year: string;
  balance: number;
  color: "green" | "dark";
}

interface FinanceState {
  cards: CardItem[];
  activeCardIndex: number;
  setActiveCard: (i: number) => void;
  addCard: (c: CardItem) => void;
}

export const useFinanceStore = create<FinanceState>((set) => ({
  cards: [
    { id: "card1", holder: "Felecia Brown", number: "5880 5087 3288 8854", month: "12", year: "19", balance: 80700, color: "green" },
    { id: "card2", holder: "Felecia Brown", number: "4321 1234 5678 9012", month: "08", year: "24", balance: 32400, color: "dark" },
  ],
  activeCardIndex: 0,
  setActiveCard: (i) => set({ activeCardIndex: i }),
  addCard: (c) => set((s) => ({ cards: [...s.cards, c] })),
}));
