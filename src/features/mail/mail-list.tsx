"use client";
import { Star, Paperclip } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Mail } from "@/types";
import { cn, initials } from "@/lib/utils";
import { useMailStore } from "@/store/mail-store";

export function MailList({ mails }: { mails: Mail[] }) {
  const { selectedId, select, toggleStar } = useMailStore();

  if (!mails.length) {
    return <div className="p-8 text-center text-sm text-muted-foreground">No emails here.</div>;
  }

  return (
    <div className="divide-y divide-border">
      {mails.map((m) => (
        <button
          key={m.id}
          onClick={() => select(m.id)}
          className={cn(
            "flex w-full items-start gap-3 px-4 py-3.5 text-left transition-colors hover:bg-muted/50",
            selectedId === m.id && "bg-primary/5"
          )}
        >
          <Avatar className="h-9 w-9 shrink-0"><AvatarImage src={m.from.avatar} /><AvatarFallback>{initials(m.from.name)}</AvatarFallback></Avatar>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <p className="truncate text-sm font-semibold">{m.from.name}</p>
              <span className="shrink-0 text-xs text-muted-foreground">{m.time}</span>
            </div>
            <p className="truncate text-sm font-medium">{m.subject}</p>
            <p className="truncate text-xs text-muted-foreground">{m.preview}</p>
          </div>
          <div className="flex shrink-0 flex-col items-center gap-1.5 pt-0.5">
            {m.attachments && <Paperclip className="h-3.5 w-3.5 text-muted-foreground" />}
            <Star
              onClick={(e) => { e.stopPropagation(); toggleStar(m.id); }}
              className={cn("h-4 w-4 text-muted-foreground hover:text-amber-400", m.starred && "fill-amber-400 text-amber-400")}
            />
          </div>
        </button>
      ))}
    </div>
  );
}
