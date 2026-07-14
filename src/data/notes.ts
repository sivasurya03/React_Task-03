import { Note } from "@/types";

export const notes: Note[] = [
  { id: "n1", title: "Design Review Notes", content: "Discuss new color palette and typography scale with the team before Friday.", color: "#fef08a", updated: "2h ago" },
  { id: "n2", title: "Sprint Planning", content: "Prioritize kanban drag & drop, mail composer rich text, and calendar month view.", color: "#bbf7d0", updated: "5h ago" },
  { id: "n3", title: "Client Feedback", content: "Client wants a darker green accent and larger KPI numbers on dashboard.", color: "#bfdbfe", updated: "1d ago" },
  { id: "n4", title: "Personal", content: "Book flight for the UX conference in New York next month.", color: "#fbcfe8", updated: "2d ago" },
  { id: "n5", title: "Ideas", content: "Add a dark mode toggle animation and a command palette (cmd+k).", color: "#fde68a", updated: "3d ago" },
  { id: "n6", title: "Bugs", content: "Fix pagination edge case on Products page when filtering by Disabled.", color: "#fecaca", updated: "4d ago" },
];
