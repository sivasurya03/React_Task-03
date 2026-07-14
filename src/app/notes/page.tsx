"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Plus, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogBody, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useNotesStore } from "@/store/notes-store";

const colors = ["#fef08a", "#bbf7d0", "#bfdbfe", "#fbcfe8", "#fde68a", "#fecaca"];

export default function NotesPage() {
  const { notes, addNote, deleteNote } = useNotesStore();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const save = () => {
    if (!title.trim()) return toast.error("Title is required");
    addNote({ id: `note-${Date.now()}`, title, content, color: colors[notes.length % colors.length], updated: "Just now" });
    toast.success("Note created");
    setTitle(""); setContent(""); setOpen(false);
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Notes</h1>
        <Button onClick={() => setOpen(true)}><Plus className="h-4 w-4" /> New Note</Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {notes.map((n) => (
          <Card key={n.id} className="relative overflow-hidden p-5" style={{ backgroundColor: `${n.color}55` }}>
            <button onClick={() => { deleteNote(n.id); toast.success("Note deleted"); }} className="absolute right-4 top-4 text-muted-foreground hover:text-destructive">
              <Trash2 className="h-4 w-4" />
            </button>
            <p className="mb-2 pr-6 font-bold">{n.title}</p>
            <p className="mb-4 text-sm text-muted-foreground">{n.content}</p>
            <p className="text-xs text-muted-foreground">{n.updated}</p>
          </Card>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>New Note</DialogTitle></DialogHeader>
          <DialogBody>
            <Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
            <Textarea placeholder="Write your note…" className="min-h-[120px]" value={content} onChange={(e) => setContent(e.target.value)} />
          </DialogBody>
          <DialogFooter><Button onClick={save} className="w-full">Save Note</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
