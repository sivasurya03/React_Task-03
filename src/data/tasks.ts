import { Task } from "@/types";
import { users } from "./users";

const m = (...idx: number[]) => idx.map((i) => users[i]);

export const initialTasks: Task[] = [
  { id: "t1", title: "Brand Logo Design", description: "Make a redesign of the logo in corporate colors.", status: "todo", date: "Jun 17", attachments: 2, comments: 5, subtasks: [], assignees: m(0, 1), labelColor: "#facc15" },
  { id: "t2", title: "New Header Image", description: "Design the new hero image for the homepage.", status: "todo", date: "Jun 17", image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=800&q=80", attachments: 1, comments: 3, subtasks: [], assignees: m(2), labelColor: "#4ade80" },
  { id: "t3", title: "Wireframe for App", description: "Make a wireframe for an app for a pre-presentation.", status: "todo", date: "Jun 17", attachments: 0, comments: 1, subtasks: [], assignees: m(0, 3), labelColor: "#4ade80" },
  { id: "t4", title: "Updating Modules", description: "Step-by-step update of modules.", status: "in-progress", date: "Jun 17", attachments: 2, comments: 5, subtasks: [
    { id: "s1", title: "Audit modules", done: true },
    { id: "s2", title: "Patch dependencies", done: true },
    { id: "s3", title: "Run tests", done: false },
    { id: "s4", title: "Deploy", done: false },
  ], assignees: m(1, 4), labelColor: "#38bdf8" },
  { id: "t5", title: "Template Progress", description: "Designing cool UI design templates.", status: "in-progress", date: "Jun 17", attachments: 2, comments: 5, subtasks: [
    { id: "s5", title: "Inbox Template", done: true },
    { id: "s6", title: "Chat Template", done: true },
    { id: "s7", title: "Tasks Template", done: true },
    { id: "s8", title: "Projects Template", done: false },
  ], assignees: m(2, 5), labelColor: "#38bdf8" },
  { id: "t6", title: "Refresh Photo Slider", description: "Update slider imagery for the landing page.", status: "completed", date: "Jun 17", attachments: 3, comments: 2, subtasks: [], assignees: m(0, 3), labelColor: "#4ade80" },
  { id: "t7", title: "Server Startup", description: "Running the server in test mode and configuring.", status: "completed", date: "Jun 17", attachments: 0, comments: 17, subtasks: [], assignees: m(1, 4), labelColor: "#4ade80" },
  { id: "t8", title: "New Background", description: "Create a new background illustration.", status: "completed", date: "Jun 17", attachments: 1, comments: 2, subtasks: [], assignees: m(2), labelColor: "#4ade80" },
];
