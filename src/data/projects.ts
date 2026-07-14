import { Project } from "@/types";
import { users } from "./users";

const m = (...idx: number[]) => idx.map((i) => users[i]);

export const projects: Project[] = [
  { id: "p1", name: "App Development", client: "Dropbox, Inc.", icon: "📦", color: "#0061FF", description: "Create a mobile application on iOS and Android devices.", progress: 50, status: "started", daysLeft: "1 week left", members: m(0, 1, 2) },
  { id: "p2", name: "Website Redesign", client: "GitLab Inc.", icon: "🦊", color: "#FC6D26", description: "It is necessary to develop a website redesign in a corporate style.", progress: 75, status: "started", daysLeft: "1 week left", members: m(1, 2, 3) },
  { id: "p3", name: "Landing Page", client: "Bitbucket, Inc.", icon: "🪣", color: "#2684FF", description: "It is necessary to create a landing together with the development of design.", progress: 100, status: "completed", daysLeft: "Completed", members: m(0, 3) },
  { id: "p4", name: "Parser Development", client: "Driveway, Inc.", icon: "🐍", color: "#3776AB", description: "It is necessary to develop a ticket site parser in python.", progress: 50, status: "started", daysLeft: "5 days left", members: m(2, 4, 5) },
  { id: "p5", name: "App Development", client: "Slack Technologies, Inc.", icon: "💬", color: "#4A154B", description: "Create a mobile application on iOS and Android devices.", progress: 50, status: "started", daysLeft: "5 days left", members: m(1, 3) },
  { id: "p6", name: "App Development", client: "Google, Inc.", icon: "🔥", color: "#EA4335", description: "Create a mobile application on iOS and Android devices.", progress: 25, status: "started", daysLeft: "1 week left", members: m(0, 2) },
  { id: "p7", name: "Admin Dashboard", client: "ArtTemplate, Inc.", icon: "🅰️", color: "#DD0031", description: "Necessary to create Admin Dashboard on Angular 8.", progress: 30, status: "started", daysLeft: "2 weeks left", members: m(3, 5) },
  { id: "p8", name: "Web App on Vue.js", client: "ArtTemplate, Inc.", icon: "🟢", color: "#42B883", description: "It is necessary to develop a web app on the framework Vue.js", progress: 100, status: "completed", daysLeft: "Completed", members: m(1, 4) },
  { id: "p9", name: "App Development", client: "Facebook, Inc.", icon: "📘", color: "#1877F2", description: "Create a mobile application on iOS and Android devices.", progress: 50, status: "on-hold", daysLeft: "On hold", members: m(0, 1, 5) },
];
