"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Inbox, Star, Pencil, Send, Bookmark, Trash2, Plus } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MailComposer } from "@/features/mail/mail-composer";
import { useMailStore } from "@/store/mail-store";

const folders = [
  { label: "Inbox", href: "/mail/inbox", icon: Inbox },
  { label: "Marked", href: "/mail/starred", icon: Star },
  { label: "Drafts", href: "/mail/drafts", icon: Pencil },
  { label: "Sent", href: "/mail/sent", icon: Send },
  { label: "Important", href: "/mail/important", icon: Bookmark },
  { label: "Deleted", href: "/mail/deleted", icon: Trash2 },
];

const labels = [
  { name: "Personal", color: "#22c55e" },
  { name: "Work", color: "#38bdf8" },
  { name: "Friends", color: "#22c55e" },
  { name: "Family", color: "#facc15" },
  { name: "Social", color: "#22c55e" },
];

export default function MailLayout({ children }: { children: React.ReactNode }) {
  const [composerOpen, setComposerOpen] = useState(false);
  const pathname = usePathname();
  const mails = useMailStore((s) => s.mails);

  const counts: Record<string, number> = {
    "/mail/inbox": mails.filter((m) => m.folder === "inbox").length,
    "/mail/important": mails.filter((m) => m.important).length,
  };

  return (
    <div>
      <Card className="grid grid-cols-1 overflow-hidden lg:grid-cols-[220px_1fr]" style={{ minHeight: "calc(100vh - 140px)" }}>
        <div className="border-b border-border p-4 lg:border-b-0 lg:border-r">
          <Button className="mb-4 w-full" onClick={() => setComposerOpen(true)}><Plus className="h-4 w-4" /> New Message</Button>
          <nav className="space-y-1">
            {folders.map((f) => (
              <Link
                key={f.href}
                href={f.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  pathname === f.href ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"
                )}
              >
                <f.icon className="h-4 w-4" />
                <span className="flex-1">{f.label}</span>
                {counts[f.href] ? <span className="rounded-full bg-primary/15 px-2 py-0.5 text-xs font-semibold text-primary">{counts[f.href]}</span> : null}
              </Link>
            ))}
          </nav>
          <p className="mb-2 mt-6 text-xs font-semibold uppercase text-muted-foreground">Labels</p>
          <div className="space-y-1">
            {labels.map((l) => (
              <div key={l.name} className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm text-muted-foreground hover:bg-muted">
                <span className="h-2 w-2 rounded-full" style={{ background: l.color }} /> {l.name}
              </div>
            ))}
          </div>
        </div>
        <div className="min-w-0">{children}</div>
      </Card>
      <MailComposer open={composerOpen} onOpenChange={setComposerOpen} />
    </div>
  );
}
