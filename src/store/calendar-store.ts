import { create } from "zustand";
import { CalendarEvent } from "@/types";
import { calendarEvents } from "@/data/calendar";

interface CalendarState {
  events: CalendarEvent[];
  addEvent: (e: CalendarEvent) => void;
  updateEvent: (id: string, patch: Partial<CalendarEvent>) => void;
  deleteEvent: (id: string) => void;
}

export const useCalendarStore = create<CalendarState>((set) => ({
  events: calendarEvents,
  addEvent: (e) => set((s) => ({ events: [...s.events, e] })),
  updateEvent: (id, patch) => set((s) => ({ events: s.events.map((ev) => (ev.id === id ? { ...ev, ...patch } : ev)) })),
  deleteEvent: (id) => set((s) => ({ events: s.events.filter((ev) => ev.id !== id) })),
}));
