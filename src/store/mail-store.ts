import { create } from "zustand";
import { Mail } from "@/types";
import { mails as seedMails } from "@/data/mail";

interface MailState {
  mails: Mail[];
  selectedId: string | null;
  select: (id: string) => void;
  toggleStar: (id: string) => void;
  moveToTrash: (id: string) => void;
  send: (mail: Mail) => void;
}

export const useMailStore = create<MailState>((set) => ({
  mails: seedMails,
  selectedId: seedMails[0]?.id ?? null,
  select: (id) => set({ selectedId: id }),
  toggleStar: (id) => set((s) => ({ mails: s.mails.map((m) => (m.id === id ? { ...m, starred: !m.starred } : m)) })),
  moveToTrash: (id) => set((s) => ({ mails: s.mails.map((m) => (m.id === id ? { ...m, folder: "deleted" } : m)) })),
  send: (mail) => set((s) => ({ mails: [mail, ...s.mails] })),
}));
