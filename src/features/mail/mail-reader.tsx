"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Reply, Forward, Trash2, Printer, Bookmark, ChevronLeft, ChevronRight, Download, FileText, Bold, Italic, Underline, Link2, List, Image as ImageIcon, Send, Paperclip } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Mail } from "@/types";
import { initials, cn } from "@/lib/utils";
import { useMailStore } from "@/store/mail-store";
import { EmptyState } from "@/components/shared/empty-state";
import { Mail as MailIcon } from "lucide-react";

export function MailReader({ mail, index, total }: { mail: Mail | undefined; index: number; total: number }) {
  const { toggleStar, moveToTrash } = useMailStore();
  const [replyText, setReplyText] = useState("");
  const [showReply, setShowReply] = useState(false);

  if (!mail) return <EmptyState icon={MailIcon} title="No email selected" description="Choose an email from the list to read it here." />;

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-1 border-b border-border px-4 py-3">
        <Button variant="ghost" size="icon-sm"><Reply className="h-4 w-4" onClick={() => setShowReply(true)} /></Button>
        <span className="mx-2 text-xs text-muted-foreground">{index + 1} of {total}</span>
        <Button variant="ghost" size="icon-sm"><ChevronLeft className="h-4 w-4" /></Button>
        <Button variant="ghost" size="icon-sm"><ChevronRight className="h-4 w-4" /></Button>
        <div className="ml-auto flex items-center gap-1">
          <Button variant="ghost" size="icon-sm" onClick={() => toggleStar(mail.id)}>
            <Bookmark className={cn("h-4 w-4", mail.starred && "fill-current text-primary")} />
          </Button>
          <Button variant="ghost" size="icon-sm" onClick={() => window.print()}><Printer className="h-4 w-4" /></Button>
          <Button variant="ghost" size="icon-sm" onClick={() => { moveToTrash(mail.id); toast.success("Moved to trash"); }}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="mb-4 flex items-start gap-3">
          <Avatar className="h-11 w-11"><AvatarImage src={mail.from.avatar} /><AvatarFallback>{initials(mail.from.name)}</AvatarFallback></Avatar>
          <div>
            <p className="text-sm font-semibold">{mail.from.name}</p>
            <p className="text-sm text-primary">{mail.from.name.toLowerCase().replace(" ", "_")}@mail.com</p>
          </div>
          <span className="ml-auto text-xs text-muted-foreground">{mail.date} — {mail.time}</span>
        </div>
        <h2 className="mb-4 text-xl font-bold">{mail.subject}</h2>
        <div className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">{mail.body}</div>

        {mail.attachments && (
          <div className="mt-6 flex flex-wrap gap-3">
            {mail.attachments.map((a) => (
              <div key={a.name} className="flex items-center gap-3 rounded-xl border border-border p-3">
                <FileText className="h-8 w-8 text-primary" />
                <div className="text-sm">
                  <p className="font-medium">{a.name}</p>
                  <p className="text-xs text-muted-foreground">{a.size}</p>
                </div>
                <Download className="ml-2 h-4 w-4 cursor-pointer text-muted-foreground hover:text-foreground" onClick={() => toast.success(`Downloading ${a.name}`)} />
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="border-t border-border p-4">
        <div className="mb-2 flex items-center gap-1 rounded-t-lg border border-b-0 border-input p-2 text-muted-foreground">
          <Bold className="h-4 w-4" /><Italic className="h-4 w-4" /><Underline className="h-4 w-4" />
          <Link2 className="h-4 w-4" /><List className="h-4 w-4" /><ImageIcon className="h-4 w-4" />
        </div>
        <textarea
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
          placeholder="Type something"
          className="h-24 w-full resize-none rounded-b-lg border border-input p-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <div className="mt-2 flex items-center gap-2">
          <Button
            onClick={() => {
              if (!replyText.trim()) return toast.error("Write a message first");
              toast.success("Reply sent");
              setReplyText("");
            }}
          >
            <Send className="h-4 w-4" /> Send
          </Button>
          <Button variant="outline" size="icon"><Paperclip className="h-4 w-4" /></Button>
          <Button variant="ghost" size="sm"><Forward className="h-4 w-4" /> Forward</Button>
        </div>
      </div>
    </div>
  );
}
