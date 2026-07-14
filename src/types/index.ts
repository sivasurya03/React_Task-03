export interface User {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  birthday: string;
  location: string;
  avatar: string;
  cover?: string;
}

export interface Notification {
  id: string;
  user: Pick<User, "id" | "name" | "avatar">;
  message: string;
  time: string;
  read: boolean;
}

export interface Project {
  id: string;
  name: string;
  client: string;
  icon: string;
  color: string;
  description: string;
  progress: number;
  status: "started" | "on-hold" | "completed";
  daysLeft: string;
  members: Pick<User, "id" | "avatar" | "name">[];
}

export type TaskStatus = "todo" | "in-progress" | "completed";

export interface SubTask {
  id: string;
  title: string;
  done: boolean;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  date: string;
  image?: string;
  attachments: number;
  comments: number;
  subtasks: SubTask[];
  assignees: Pick<User, "id" | "avatar" | "name">[];
  labelColor: string;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  date: string;
  price: number;
  status: "Available" | "Disabled";
  image?: string;
  description: string;
  specs: { label: string; value: string }[];
}

export interface Order {
  id: string;
  orderNo: string;
  customer: Pick<User, "id" | "name" | "avatar">;
  amount: number;
  paymentType: "Credit Card" | "PayPal";
  date: string;
  status: "Completed" | "Pending" | "Cancelled";
}

export interface Customer {
  id: string;
  name: string;
  avatar: string;
  email: string;
  phone: string;
  orders: number;
  spent: number;
  location: string;
}

export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  jobTitle: string;
  email: string;
  phone: string;
  avatar: string;
}

export interface Mail {
  id: string;
  from: Pick<User, "id" | "name" | "avatar">;
  subject: string;
  preview: string;
  body: string;
  time: string;
  date: string;
  folder: "inbox" | "sent" | "drafts" | "starred" | "deleted";
  label?: "Personal" | "Work" | "Friends" | "Family" | "Social";
  starred: boolean;
  important: boolean;
  attachments?: { name: string; size: string }[];
}

export interface ChatMessage {
  id: string;
  fromMe: boolean;
  text: string;
  time: string;
}

export interface ChatContact {
  id: string;
  name: string;
  avatar: string;
  online: boolean;
  lastMessage: string;
  lastTime: string;
  unread: number;
  messages: ChatMessage[];
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  category: "Important" | "Meeting" | "Event" | "Work" | "Other";
}

export interface FileItem {
  id: string;
  name: string;
  type: "folder" | "file";
  ext?: string;
  size: string;
  modified: string;
  created: string;
  owner: string;
}

export interface Transaction {
  id: string;
  user: Pick<User, "id" | "name" | "avatar">;
  time: string;
  date: string;
  amount: number;
  type: "Payment" | "Refund";
}

export interface Payment {
  id: string;
  icon: string;
  color: string;
  label: string;
  time: string;
  date: string;
  amount: number;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  color: string;
  updated: string;
}

export interface Post {
  id: string;
  author: Pick<User, "id" | "name" | "avatar">;
  date: string;
  text: string;
  image?: string;
  video?: boolean;
  likes: number;
  comments: { id: string; author: string; avatar: string; text: string; time: string; likes: number }[];
}
