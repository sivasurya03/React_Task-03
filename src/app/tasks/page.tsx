"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  DndContext, DragOverlay, PointerSensor, useSensor, useSensors, closestCorners, DragEndEvent, DragStartEvent,
} from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { useDroppable } from "@dnd-kit/core";
import { Plus, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogBody, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useTaskStore } from "@/store/task-store";
import { Task, TaskStatus } from "@/types";
import { TaskCard } from "@/features/tasks/task-card";
import { TaskModal } from "@/features/tasks/task-modal";
import { cn } from "@/lib/utils";

const columns: { id: TaskStatus; label: string; dot: string }[] = [
  { id: "todo", label: "TODO", dot: "bg-amber-400" },
  { id: "in-progress", label: "IN PROGRESS", dot: "bg-sky-400" },
  { id: "completed", label: "COMPLETED", dot: "bg-primary" },
];

function Column({ id, label, dot, tasks, onSelect }: { id: TaskStatus; label: string; dot: string; tasks: Task[]; onSelect: (t: Task) => void }) {
  const { setNodeRef, isOver } = useDroppable({ id });
  return (
    <div className="flex w-[320px] shrink-0 flex-col gap-3 sm:w-auto">
      <div className="flex items-center gap-2">
        <span className={cn("h-2 w-2 rounded-full", dot)} />
        <p className="text-sm font-bold">{label}</p>
        <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-semibold">{tasks.length}</span>
        <MoreHorizontal className="ml-auto h-4 w-4 text-muted-foreground" />
      </div>
      <div ref={setNodeRef} className={cn("flex min-h-[120px] flex-col gap-3 rounded-xl p-1 transition-colors", isOver && "bg-primary/5")}>
        <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.map((t) => <TaskCard key={t.id} task={t} onClick={() => onSelect(t)} />)}
        </SortableContext>
      </div>
    </div>
  );
}

export default function TasksBoardPage() {
  const { tasks, moveTask, addTask } = useTaskStore();
  const [active, setActive] = useState<Task | null>(null);
  const [selected, setSelected] = useState<Task | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [addColumn, setAddColumn] = useState<TaskStatus>("todo");
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  const handleDragStart = (e: DragStartEvent) => {
    const t = tasks.find((t) => t.id === e.active.id);
    setActive(t ?? null);
  };

  const handleDragEnd = (e: DragEndEvent) => {
    setActive(null);
    const { active, over } = e;
    if (!over) return;
    const overId = over.id as string;
    const targetStatus = (columns.find((c) => c.id === overId)?.id ?? tasks.find((t) => t.id === overId)?.status) as TaskStatus | undefined;
    if (targetStatus) moveTask(active.id as string, targetStatus);
  };

  const openAdd = (col: TaskStatus) => { setAddColumn(col); setAddOpen(true); };

  const submitAdd = () => {
    if (!title.trim()) return toast.error("Title is required");
    addTask({
      id: `task-${Date.now()}`, title, description: desc, status: addColumn, date: "Today",
      attachments: 0, comments: 0, subtasks: [], assignees: [], labelColor: "#22a86a",
    });
    toast.success("Task created");
    setTitle(""); setDesc(""); setAddOpen(false);
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Design Plan</h1>
        <Button onClick={() => openAdd("todo")}><Plus className="h-4 w-4" /> Add Task</Button>
      </div>

      <DndContext sensors={sensors} collisionDetection={closestCorners} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <div className="flex gap-5 overflow-x-auto pb-4">
          {columns.map((col) => (
            <Column
              key={col.id}
              id={col.id}
              label={col.label}
              dot={col.dot}
              tasks={tasks.filter((t) => t.status === col.id)}
              onSelect={(t) => { setSelected(t); setDetailOpen(true); }}
            />
          ))}
        </div>
        <DragOverlay>{active && <TaskCard task={active} onClick={() => {}} />}</DragOverlay>
      </DndContext>

      <TaskModal task={selected} open={detailOpen} onOpenChange={setDetailOpen} />

      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Add Task</DialogTitle></DialogHeader>
          <DialogBody>
            <Input placeholder="Task title" value={title} onChange={(e) => setTitle(e.target.value)} />
            <Textarea placeholder="Description" value={desc} onChange={(e) => setDesc(e.target.value)} />
          </DialogBody>
          <DialogFooter><Button onClick={submitAdd} className="w-full">Create Task</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
