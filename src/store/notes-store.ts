import { create } from "zustand";
import { Note } from "@/types";
import { notes as seed } from "@/data/notes";

interface NotesState {
  notes: Note[];
  addNote: (n: Note) => void;
  updateNote: (id: string, patch: Partial<Note>) => void;
  deleteNote: (id: string) => void;
}

export const useNotesStore = create<NotesState>((set) => ({
  notes: seed,
  addNote: (n) => set((s) => ({ notes: [n, ...s.notes] })),
  updateNote: (id, patch) => set((s) => ({ notes: s.notes.map((n) => (n.id === id ? { ...n, ...patch } : n)) })),
  deleteNote: (id) => set((s) => ({ notes: s.notes.filter((n) => n.id !== id) })),
}));
