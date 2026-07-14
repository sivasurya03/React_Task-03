import { create } from "zustand";
import { Notification } from "@/types";
import { users } from "@/data/users";

const seed: Notification[] = [
  { id: "n1", user: users[2], message: "sent you a new project update", time: "1 min ago", read: false },
  { id: "n2", user: users[3], message: "commented on your task", time: "5 min ago", read: false },
  { id: "n3", user: users[1], message: "liked your post", time: "3 hour ago", read: false },
  { id: "n4", user: users[4], message: "assigned you a new task", time: "15 hour ago", read: true },
  { id: "n5", user: users[5], message: "shared a file with you", time: "Yesterday", read: true },
  { id: "n6", user: users[11], message: "mentioned you in a comment", time: "Yesterday", read: true },
];

interface NotificationState {
  notifications: Notification[];
  markRead: (id: string) => void;
  markAllRead: () => void;
  dismiss: (id: string) => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  notifications: seed,
  markRead: (id) => set((s) => ({ notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)) })),
  markAllRead: () => set((s) => ({ notifications: s.notifications.map((n) => ({ ...n, read: true })) })),
  dismiss: (id) => set((s) => ({ notifications: s.notifications.filter((n) => n.id !== id) })),
}));
