import { create } from "zustand";
import { Contact } from "@/types";
import { users } from "@/data/users";

const seed: Contact[] = users.map((u) => {
  const [firstName, ...rest] = u.name.split(" ");
  return { id: u.id, firstName, lastName: rest.join(" "), jobTitle: u.role, email: u.email, phone: u.phone, avatar: u.avatar };
});

interface ContactState {
  contacts: Contact[];
  addContact: (c: Contact) => void;
  updateContact: (id: string, patch: Partial<Contact>) => void;
  deleteContact: (id: string) => void;
}

export const useContactStore = create<ContactState>((set) => ({
  contacts: seed,
  addContact: (c) => set((s) => ({ contacts: [c, ...s.contacts] })),
  updateContact: (id, patch) => set((s) => ({ contacts: s.contacts.map((c) => (c.id === id ? { ...c, ...patch } : c)) })),
  deleteContact: (id) => set((s) => ({ contacts: s.contacts.filter((c) => c.id !== id) })),
}));
