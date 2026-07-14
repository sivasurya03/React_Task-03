"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogBody, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useMailStore } from "@/store/mail-store";
import { currentUser } from "@/data/users";

export function MailComposer({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const send = useMailStore((s) => s.send);
  const [to, setTo] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");

  const handleSend = () => {
    if (!to || !subject) return toast.error("Recipient and subject are required");
    send({
      id: `mail-${Date.now()}`,
      from: currentUser,
      subject,
      preview: body.slice(0, 80),
      body,
      time: "now",
      date: "Today",
      folder: "sent",
      starred: false,
      important: false,
    });
    toast.success("Message sent");
    setTo(""); setSubject(""); setBody("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader><DialogTitle>New Message</DialogTitle></DialogHeader>
        <DialogBody>
          <Input placeholder="To" value={to} onChange={(e) => setTo(e.target.value)} />
          <Input placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
          <Textarea placeholder="Write your message…" className="min-h-[160px]" value={body} onChange={(e) => setBody(e.target.value)} />
        </DialogBody>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Discard</Button>
          <Button onClick={handleSend}>Send</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
