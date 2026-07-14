"use client";

import { useState, useRef, useEffect } from "react";
import { Search, Paperclip, Smile, Send, MoreHorizontal, Camera, X, Plus } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useChatStore } from "@/store/chat-store";
import { cn, initials } from "@/lib/utils";

const EMOJIS = ["😀", "😂", "🙂", "😍", "🤓", "👍", "🎉", "🔥", "❤️", "🙏"];

export default function ChatPage() {
  const { contacts, activeId, setActive, sendMessage } = useChatStore();
  const [query, setQuery] = useState("");
  const [text, setText] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const active = contacts.find((c) => c.id === activeId) ?? contacts[0];
  const filtered = contacts.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [active?.messages.length, activeId]);

  const handleSend = () => {
    if (!text.trim()) return;
    sendMessage(active.id, text);
    setText("");
    setTyping(true);
    setTimeout(() => setTyping(false), 1800);
  };

  return (
    <Card className="grid grid-cols-1 overflow-hidden lg:grid-cols-[300px_1fr_88px]" style={{ height: "calc(100vh - 104px)" }}>
      {/* Conversation list */}
      <div className="flex flex-col border-b border-border lg:border-b-0 lg:border-r">
        <div className="border-b border-border p-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input className="pl-9" placeholder="Search chats…" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {filtered.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={cn("flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-muted/50", c.id === activeId && "bg-primary/5")}
            >
              <div className="relative shrink-0">
                <Avatar><AvatarImage src={c.avatar} /><AvatarFallback>{initials(c.name)}</AvatarFallback></Avatar>
                {c.online && <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-card bg-primary" />}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex justify-between"><p className="truncate text-sm font-semibold">{c.name}</p><span className="shrink-0 text-xs text-muted-foreground">{c.lastTime}</span></div>
                <p className="truncate text-xs text-muted-foreground">{c.lastMessage}</p>
              </div>
              {c.unread > 0 && <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">{c.unread}</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Conversation */}
      <div className="flex min-w-0 flex-col">
        <div className="flex items-center gap-3 border-b border-border p-4">
          <MoreHorizontal className="h-5 w-5 text-muted-foreground" />
          <p className="flex-1 text-center text-sm font-semibold sm:text-left">{active?.name}</p>
          <Camera className="hidden h-5 w-5 text-muted-foreground sm:block" />
        </div>
        <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-4">
          {active?.messages.map((m) => (
            <div key={m.id} className={cn("flex items-end gap-2", m.fromMe && "flex-row-reverse")}>
              <Avatar className="h-7 w-7"><AvatarImage src={m.fromMe ? undefined : active.avatar} /><AvatarFallback>{initials(m.fromMe ? "Me" : active.name)}</AvatarFallback></Avatar>
              <div className={cn("max-w-[75%] rounded-2xl px-4 py-2.5 text-sm", m.fromMe ? "rounded-br-sm bg-primary text-primary-foreground" : "rounded-bl-sm bg-muted")}>
                {m.text}
                <p className={cn("mt-1 text-[10px] opacity-70", m.fromMe ? "text-right" : "")}>{m.time}</p>
              </div>
            </div>
          ))}
          {typing && <p className="text-xs italic text-muted-foreground">{active?.name} is typing…</p>}
        </div>
        <div className="relative border-t border-border p-3">
          {showEmoji && (
            <div className="absolute bottom-16 left-3 flex gap-1 rounded-xl border border-border bg-popover p-2 shadow-popover">
              {EMOJIS.map((e) => (
                <button key={e} className="rounded p-1 text-lg hover:bg-muted" onClick={() => { setText((t) => t + e); setShowEmoji(false); }}>{e}</button>
              ))}
            </div>
          )}
          <div className="flex items-center gap-2">
            <Paperclip className="h-5 w-5 shrink-0 cursor-pointer text-muted-foreground hover:text-foreground" />
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Type a message"
              className="flex-1 rounded-full border border-input bg-muted px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <Smile className="h-5 w-5 shrink-0 cursor-pointer text-muted-foreground hover:text-foreground" onClick={() => setShowEmoji((s) => !s)} />
            <button onClick={handleSend} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Contacts rail */}
      <div className="hidden flex-col items-center gap-3 overflow-y-auto border-l border-border p-3 lg:flex">
        {contacts.map((c) => (
          <button key={c.id} onClick={() => setActive(c.id)} className="relative">
            <Avatar className={cn("h-10 w-10 ring-2 ring-transparent", c.id === activeId && "ring-primary")}>
              <AvatarImage src={c.avatar} /><AvatarFallback>{initials(c.name)}</AvatarFallback>
            </Avatar>
            {c.unread > 0 && <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[9px] font-bold text-white">{c.unread}</span>}
          </button>
        ))}
        <button className="flex h-10 w-10 items-center justify-center rounded-full border border-dashed border-border text-muted-foreground hover:bg-muted">
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </Card>
  );
}
