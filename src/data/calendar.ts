import { CalendarEvent } from "@/types";

export const calendarEvents: CalendarEvent[] = [
  { id: "e1", title: "Call Back Priscilla", date: "2020-09-01", time: "10:00", category: "Event" },
  { id: "e2", title: "Meeting with Judith", date: "2020-09-09", time: "10:00", category: "Meeting" },
  { id: "e3", title: "Meeting with Team", date: "2020-09-09", time: "10:00", category: "Meeting" },
  { id: "e4", title: 'Project "Rocket"', date: "2020-09-14", time: "10:00", category: "Work" },
  { id: "e5", title: "Design Review", date: "2020-09-14", time: "13:00", category: "Work" },
  { id: "e6", title: "Presentation", date: "2020-09-23", time: "10:00", category: "Important" },
  { id: "e7", title: "Presentation Rehearsal", date: "2020-09-23", time: "10:00", category: "Important" },
  { id: "e8", title: "Client Call", date: "2020-09-18", time: "11:00", category: "Other" },
];

export const categoryColor: Record<CalendarEvent["category"], string> = {
  Important: "#ef4444",
  Meeting: "#38bdf8",
  Event: "#4ade80",
  Work: "#facc15",
  Other: "#22a86a",
};
