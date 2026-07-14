import { ChatContact } from "@/types";
import { users } from "./users";

export const chatContacts: ChatContact[] = users.slice(0, 9).map((u, i) => ({
  id: u.id,
  name: u.name,
  avatar: u.avatar,
  online: i % 3 !== 0,
  lastMessage: i === 0 ? "Quam consectetur est suspendise facilisis in viverra laoreet…" : "Sollicitudin don posuere pharetra.",
  lastTime: `${9 - (i % 5)}:4${i}am`,
  unread: i === 1 ? 8 : i === 5 ? 4 : 0,
  messages: [
    { id: "c1", fromMe: false, text: "Lorem ipsum dolor sit ame?", time: "09:45am" },
    { id: "c2", fromMe: true, text: "Consectetur adipiscing elit. Turpis risus commodo sed viverra. 🙂", time: "09:47am" },
    { id: "c3", fromMe: false, text: "Sollicitudin don posuere pharetra.", time: "09:48am" },
    { id: "c4", fromMe: true, text: "Laoreet in elementum nisl, ultrices.", time: "09:47am" },
    { id: "c5", fromMe: false, text: "Posuere scelerisque elit duis in. Sapien proin lectus tincidunt.", time: "09:45am" },
    { id: "c6", fromMe: true, text: "Eget cursus bibenum amet donec.", time: "09:47am" },
    { id: "c7", fromMe: false, text: "Tellus accumsan, est arcu purus lacus amet. 🤓", time: "09:48am" },
    { id: "c8", fromMe: true, text: "Quam consectetur est suspendise facilisis in viverra laoreet…", time: "09:47am" },
  ],
}));
