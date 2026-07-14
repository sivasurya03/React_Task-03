import { Mail } from "@/types";
import { users } from "./users";

const subjects = [
  { s: "Creative Director Resume", p: "The Arts play a large role in the expression of inner thoughts and beauty in my life…" },
  { s: "Meeting with friends", p: "Hello, Mark! I am writing to introduce you to David Boyd…" },
  { s: "UX Conference in New York", p: "We use the Arts as a means of touching that part of us that we cannot reach with…" },
  { s: "Muzli's weekly design #236", p: "The arts allow us to be as specific or as abstract as we please. It helps us become…" },
  { s: "Weekly project report", p: "From dance and music to abstract art our concept of life is shown through the various…" },
  { s: "Order Status #24197118", p: "The arts teach us how to communicate through creative expression…" },
  { s: "Welcome to Dribbble!", p: "The Arts play a large role in the expression of inner thoughts and beauty in my life…" },
];

const bodyText = `Hello!

I am writing to introduce you to David Boyd. I know you've been looking hard for a candidate for that Creative Director position and I believe David Boyd fits the position.

David Boyd and I worked together at Apple company, where they were the senior Creative Director. They did a terrific job there. David Boyd was responsible for completely restructuring both the public-facing and internal websites. They'd be a great fit at Google company.

I've attached David Boyd resume and portfolio for your review.

Thanks for any help you can give.

Best regards`;

export const mails: Mail[] = Array.from({ length: 22 }).map((_, i) => {
  const s = subjects[i % subjects.length];
  const labels = ["Personal", "Work", "Friends", "Family", "Social"] as const;
  const folders = ["inbox", "inbox", "inbox", "inbox", "sent", "drafts", "starred"] as const;
  return {
    id: `m${i + 1}`,
    from: users[i % users.length],
    subject: s.s,
    preview: s.p,
    body: bodyText,
    time: `${10 - (i % 10)}:${(45 - i * 3 + 60) % 60}`.padStart(5, "0"),
    date: "May 27, 2020",
    folder: folders[i % folders.length],
    label: labels[i % labels.length],
    starred: i % 4 === 0,
    important: i % 5 === 0,
    attachments: i % 3 === 0 ? [{ name: "Resume.pdf", size: "570 KB" }, { name: "Portfolio.zip", size: "250 MB" }] : undefined,
  };
});
