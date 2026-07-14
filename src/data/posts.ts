import { Post } from "@/types";
import { users } from "./users";

export const posts: Post[] = [
  {
    id: "post1",
    author: users[4],
    date: "Jan 17, 2020",
    text: "Above all, think of life as a prototype. We can conduct experiments, make discoveries, and change our perspectives. We can look for opportunities to turn processes into projects that have tangible outcomes.",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&q=80",
    likes: 50,
    comments: [
      { id: "cm1", author: "Judith Black", avatar: users[3].avatar, text: "Very interesting and informative article. I learned a lot of new and interesting.", time: "1 day ago", likes: 5 },
      { id: "cm2", author: "Nathan Fox", avatar: users[6].avatar, text: "I agree, a very interesting article. Thank you very much!", time: "5 min ago", likes: 0 },
      { id: "cm3", author: "Calvin Flores", avatar: users[5].avatar, text: "Thanks for the good article. Looking forward to new ones.", time: "2 day ago", likes: 3 },
    ],
  },
  {
    id: "post2",
    author: users[4],
    date: "Jan 15, 2020",
    text: "Creativity is to discover a question that has never been asked. If one brings up an idiosyncratic question, the answer he gives will necessarily be unique as well.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80",
    video: true,
    likes: 50,
    comments: [
      { id: "cm4", author: "Regina Cooper", avatar: users[2].avatar, text: "Very interesting and informative. I learned a lot of new and interesting things.", time: "5 day ago", likes: 5 },
      { id: "cm5", author: "Ronald Robertson", avatar: users[1].avatar, text: "Hello! I agree, a very interesting. Thank you very much!", time: "5 day ago", likes: 3 },
    ],
  },
];
