"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogBody, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { useCalendarStore } from "@/store/calendar-store";
import { categoryColor } from "@/data/calendar";
import { CalendarEvent } from "@/types";

interface Props {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  event?: CalendarEvent | null;
  defaultDate?: string;
}

export function EventModal({ open, onOpenChange, event, defaultDate }: Props) {
  const { addEvent, updateEvent, deleteEvent } = useCalendarStore();
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("10:00");
  const [category, setCategory] = useState<CalendarEvent["category"]>("Event");

  useEffect(() => {
    if (event) {
      setTitle(event.title); setDate(event.date); setTime(event.time); setCategory(event.category);
    } else {
      setTitle(""); setDate(defaultDate ?? ""); setTime("10:00"); setCategory("Event");
    }
  }, [event, defaultDate, open]);

  const handleSave = () => {
    if (!title || !date) return toast.error("Title and date are required");
    if (event) {
      updateEvent(event.id, { title, date, time, category });
      toast.success("Event updated");
    } else {
      addEvent({ id: `evt-${Date.now()}`, title, date, time, category });
      toast.success("Event created");
    }
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader><DialogTitle>{event ? "Edit Event" : "Add Event"}</DialogTitle></DialogHeader>
        <DialogBody>
          <div className="space-y-1.5">
            <Label>Title</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Meeting with team" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Date</Label>
              <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label>Time</Label>
              <Input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Category</Label>
            <Select value={category} onValueChange={(v) => setCategory(v as CalendarEvent["category"])}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {Object.keys(categoryColor).map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </DialogBody>
        <DialogFooter>
          {event && (
            <Button variant="destructive" className="mr-auto" onClick={() => { deleteEvent(event.id); toast.success("Event deleted"); onOpenChange(false); }}>
              Delete
            </Button>
          )}
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={handleSave}>{event ? "Save Changes" : "Add Event"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
