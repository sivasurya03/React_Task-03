"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Search, Plus, Mail, Phone, Trash2, Pencil } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useContactStore } from "@/store/contact-store";
import { initials } from "@/lib/utils";
import { AddContactModal } from "@/features/contacts/add-contact-modal";
import { EmptyState } from "@/components/shared/empty-state";
import { Contact as ContactIcon } from "lucide-react";

export default function ContactsPage() {
  const { contacts, deleteContact } = useContactStore();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState(contacts[0]?.id);

  const filtered = contacts.filter((c) => `${c.firstName} ${c.lastName}`.toLowerCase().includes(query.toLowerCase()));
  const active = contacts.find((c) => c.id === activeId) ?? contacts[0];

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Contacts</h1>
        <Button onClick={() => setOpen(true)}><Plus className="h-4 w-4" /> Add Contact</Button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <Card className="p-0">
          <div className="border-b border-border p-4">
            <div className="relative max-w-sm">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input className="pl-9" placeholder="Search contacts…" value={query} onChange={(e) => setQuery(e.target.value)} />
            </div>
          </div>
          {filtered.length ? (
            <div className="divide-y divide-border">
              {filtered.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActiveId(c.id)}
                  className={`flex w-full items-center gap-3 px-4 py-3.5 text-left hover:bg-muted/50 ${activeId === c.id ? "bg-primary/5" : ""}`}
                >
                  <Avatar><AvatarImage src={c.avatar} /><AvatarFallback>{initials(`${c.firstName} ${c.lastName}`)}</AvatarFallback></Avatar>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{c.firstName} {c.lastName}</p>
                    <p className="truncate text-xs text-muted-foreground">{c.jobTitle}</p>
                  </div>
                  <Trash2
                    className="h-4 w-4 text-muted-foreground hover:text-destructive"
                    onClick={(e) => { e.stopPropagation(); deleteContact(c.id); toast.success("Contact deleted"); }}
                  />
                </button>
              ))}
            </div>
          ) : (
            <EmptyState icon={ContactIcon} title="No contacts found" />
          )}
        </Card>

        {active && (
          <Card className="h-fit p-6 text-center">
            <Avatar className="mx-auto mb-4 h-24 w-24"><AvatarImage src={active.avatar} /><AvatarFallback>{initials(`${active.firstName} ${active.lastName}`)}</AvatarFallback></Avatar>
            <p className="text-lg font-bold">{active.firstName} {active.lastName}</p>
            <p className="mb-5 text-sm text-muted-foreground">{active.jobTitle}</p>
            <div className="space-y-3 text-left text-sm">
              <p className="flex items-center gap-2 text-muted-foreground"><Mail className="h-4 w-4" /> {active.email}</p>
              <p className="flex items-center gap-2 text-muted-foreground"><Phone className="h-4 w-4" /> {active.phone}</p>
            </div>
            <div className="mt-6 flex gap-2">
              <Button variant="outline" className="flex-1" onClick={() => toast.info("Edit form (demo)")}><Pencil className="h-4 w-4" /> Edit</Button>
              <Button variant="destructive" className="flex-1" onClick={() => { deleteContact(active.id); toast.success("Contact deleted"); }}><Trash2 className="h-4 w-4" /> Delete</Button>
            </div>
          </Card>
        )}
      </div>

      <AddContactModal open={open} onOpenChange={setOpen} />
    </div>
  );
}
