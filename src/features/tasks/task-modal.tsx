"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogBody, DialogFooter } from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Task } from "@/types";
import { useTaskStore } from "@/store/task-store";
import { initials } from "@/lib/utils";
import { Plus, Trash2 } from "lucide-react";

export function TaskModal({ task, open, onOpenChange }: { task: Task | null; open: boolean; onOpenChange: (o: boolean) => void }) {
  const { toggleSubtask, deleteTask, updateTask } = useTaskStore();
  const [newSub, setNewSub] = useState("");
  const [comment, setComment] = useState("");

  if (!task) return null;

  const addSubtask = () => {
    if (!newSub.trim()) return;
    updateTask(task.id, { subtasks: [...task.subtasks, { id: `sub-${Date.now()}`, title: newSub, done: false }] });
    setNewSub("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader><DialogTitle>{task.title}</DialogTitle></DialogHeader>
        <DialogBody>
          <p className="text-sm text-muted-foreground">{task.description}</p>

          <div className="flex -space-x-2">
            {task.assignees.map((a) => (
              <Avatar key={a.id} className="h-8 w-8 border-2 border-card"><AvatarImage src={a.avatar} /><AvatarFallback>{initials(a.name)}</AvatarFallback></Avatar>
            ))}
          </div>

          <div>
            <p className="mb-2 text-sm font-semibold">Subtasks</p>
            <div className="space-y-2">
              {task.subtasks.map((s) => (
                <label key={s.id} className="flex items-center gap-2 text-sm">
                  <Checkbox checked={s.done} onCheckedChange={() => toggleSubtask(task.id, s.id)} />
                  <span className={s.done ? "text-muted-foreground line-through" : ""}>{s.title}</span>
                </label>
              ))}
            </div>
            <div className="mt-2 flex gap-2">
              <Input value={newSub} onChange={(e) => setNewSub(e.target.value)} placeholder="Add subtask…" onKeyDown={(e) => e.key === "Enter" && addSubtask()} />
              <Button size="icon" variant="outline" onClick={addSubtask}><Plus className="h-4 w-4" /></Button>
            </div>
          </div>

          <div>
            <p className="mb-2 text-sm font-semibold">Add Comment</p>
            <Textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Write a comment…" />
            <Button
              size="sm"
              className="mt-2"
              onClick={() => { if (comment.trim()) { toast.success("Comment added"); setComment(""); } }}
            >
              Comment
            </Button>
          </div>
        </DialogBody>
        <DialogFooter>
          <Button variant="destructive" className="mr-auto" onClick={() => { deleteTask(task.id); toast.success("Task deleted"); onOpenChange(false); }}>
            <Trash2 className="h-4 w-4" /> Delete
          </Button>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
