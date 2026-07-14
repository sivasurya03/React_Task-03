"use client";

import { useState } from "react";
import { Plus, MoreVertical } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useContactStore } from "@/store/contact-store";
import { initials } from "@/lib/utils";
import { AddContactModal } from "@/features/contacts/add-contact-modal";

export function ContactsWidget() {
  const contacts = useContactStore((s) => s.contacts);
  const [open, setOpen] = useState(false);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Contacts</CardTitle>
        <button onClick={() => setOpen(true)} className="rounded-lg border border-border p-1.5 hover:bg-muted">
          <Plus className="h-4 w-4" />
        </button>
      </CardHeader>
      <CardContent className="space-y-4">
        {contacts.slice(0, 6).map((c) => (
          <div key={c.id} className="flex items-center gap-3">
            <Avatar><AvatarImage src={c.avatar} /><AvatarFallback>{initials(`${c.firstName} ${c.lastName}`)}</AvatarFallback></Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{c.firstName} {c.lastName}</p>
              <p className="truncate text-xs text-muted-foreground">{c.jobTitle}</p>
            </div>
            <MoreVertical className="h-4 w-4 text-muted-foreground" />
          </div>
        ))}
      </CardContent>
      <AddContactModal open={open} onOpenChange={setOpen} />
    </Card>
  );
}
