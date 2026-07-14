"use client";

import { useMemo, useRef, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin, { DateClickArg } from "@fullcalendar/interaction";
import listPlugin from "@fullcalendar/list";
import { EventClickArg } from "@fullcalendar/core";
import { Plus } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useCalendarStore } from "@/store/calendar-store";
import { categoryColor } from "@/data/calendar";
import { CalendarEvent } from "@/types";
import { EventModal } from "@/features/calendar/event-modal";

export default function CalendarPage() {
  const { events } = useCalendarStore();
  const calendarRef = useRef<FullCalendar>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<CalendarEvent | null>(null);
  const [defaultDate, setDefaultDate] = useState<string | undefined>();

  const fcEvents = useMemo(
    () =>
      events.map((e) => ({
        id: e.id,
        title: e.title,
        date: e.date,
        backgroundColor: categoryColor[e.category],
        borderColor: categoryColor[e.category],
        extendedProps: { time: e.time, category: e.category },
      })),
    [events]
  );

  const handleDateClick = (arg: DateClickArg) => {
    setEditing(null);
    setDefaultDate(arg.dateStr);
    setModalOpen(true);
  };

  const handleEventClick = (arg: EventClickArg) => {
    const found = events.find((e) => e.id === arg.event.id);
    if (found) {
      setEditing(found);
      setModalOpen(true);
    }
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Calendar</h1>
        <Button onClick={() => { setEditing(null); setDefaultDate(undefined); setModalOpen(true); }}>
          <Plus className="h-4 w-4" /> Add Event
        </Button>
      </div>

      <Card className="p-4 sm:p-6">
        <FullCalendar
          ref={calendarRef}
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin]}
          initialView="dayGridMonth"
          headerToolbar={{ left: "prev,next today", center: "title", right: "dayGridMonth,timeGridWeek,timeGridDay,listWeek" }}
          height="auto"
          events={fcEvents}
          dateClick={handleDateClick}
          eventClick={handleEventClick}
          dayMaxEvents={3}
          firstDay={1}
        />
      </Card>

      <EventModal open={modalOpen} onOpenChange={setModalOpen} event={editing} defaultDate={defaultDate} />
    </div>
  );
}
