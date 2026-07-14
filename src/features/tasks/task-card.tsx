"use client";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Paperclip, MessageSquare } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Task } from "@/types";
import { cn, initials } from "@/lib/utils";

export function TaskCard({ task, onClick }: { task: Task; onClick: () => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task.id });
  const style = { transform: CSS.Transform.toString(transform), transition };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <Card
        onClick={onClick}
        className={cn("cursor-grab space-y-3 p-4 transition-shadow hover:shadow-popover active:cursor-grabbing", isDragging && "opacity-50")}
      >
        <div className="flex gap-1.5">
          <span className="h-1 w-6 rounded-full" style={{ background: task.labelColor }} />
          <span className="h-1 w-6 rounded-full bg-muted" />
        </div>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{task.date}</span>
        </div>
        <p className="text-sm font-semibold">{task.title}</p>
        {task.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={task.image} alt="" className="h-32 w-full rounded-lg object-cover" />
        ) : (
          <p className="line-clamp-2 text-xs text-muted-foreground">{task.description}</p>
        )}
        {task.subtasks.length > 0 && (
          <div>
            <div className="mb-1 flex justify-between text-xs text-muted-foreground">
              <span>SUB-TASKS: {task.subtasks.length}</span>
              <span>{Math.round((task.subtasks.filter((s) => s.done).length / task.subtasks.length) * 100)}%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-primary" style={{ width: `${(task.subtasks.filter((s) => s.done).length / task.subtasks.length) * 100}%` }} />
            </div>
          </div>
        )}
        <div className="flex items-center justify-between pt-1">
          <div className="flex gap-3 text-xs text-muted-foreground">
            {task.attachments > 0 && <span className="flex items-center gap-1"><Paperclip className="h-3.5 w-3.5" /> {task.attachments}</span>}
            <span className="flex items-center gap-1"><MessageSquare className="h-3.5 w-3.5" /> {task.comments}</span>
          </div>
          <div className="flex -space-x-2">
            {task.assignees.map((a) => (
              <Avatar key={a.id} className="h-6 w-6 border-2 border-card"><AvatarImage src={a.avatar} /><AvatarFallback className="text-[9px]">{initials(a.name)}</AvatarFallback></Avatar>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
