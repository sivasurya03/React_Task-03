import { create } from "zustand";
import { ChatContact, ChatMessage } from "@/types";
import { chatContacts as seed } from "@/data/chat";

interface ChatState {
  contacts: ChatContact[];
  activeId: string;
  setActive: (id: string) => void;
  sendMessage: (contactId: string, text: string) => void;
}

export const useChatStore = create<ChatState>((set) => ({
  contacts: seed,
  activeId: seed[0]?.id ?? "",
  setActive: (id) => set({ activeId: id }),
  sendMessage: (contactId, text) =>
    set((s) => ({
      contacts: s.contacts.map((c) =>
        c.id === contactId
          ? {
              ...c,
              lastMessage: text,
              lastTime: "now",
              messages: [
                ...c.messages,
                { id: `msg-${Date.now()}`, fromMe: true, text, time: "now" } as ChatMessage,
              ],
            }
          : c
      ),
    })),
}));
