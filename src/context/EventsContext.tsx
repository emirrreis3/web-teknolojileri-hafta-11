import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode
} from "react";
import type {
  CampusEvent,
  Category,
  EventFormData,
  EventPayload
} from "../types/campus-event";
import {
  createEvent as createEventService,
  deleteEvent as deleteEventService,
  getEvents as getEventsService,
  updateEvent as updateEventService
} from "../api/event-service";
import { getErrorMessage } from "../api/client";
import { inputDateToApi } from "../utils/format-date";

interface EventsContextValue {
  events: CampusEvent[];
  loading: boolean;
  error: string;
  fetchEvents: (params?: { search?: string; category?: string }) => Promise<void>;
  addEvent: (data: EventFormData) => Promise<void>;
  updateEvent: (id: string, data: EventFormData) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
}

const EventsContext = createContext<EventsContextValue | null>(null);

function toPayload(data: EventFormData): EventPayload {
  return {
    title: data.title.trim(),
    category: data.category as Category,
    capacity: Number(data.capacity),
    date: inputDateToApi(data.date),
    time: data.time,
    location: data.location.trim(),
    description: data.description.trim()
  };
}

export function EventsProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const fetchEvents = useCallback(async (params?: { search?: string; category?: string }) => {
    setLoading(true);
    setError("");
    try {
      const data = await getEventsService(params);
      setEvents(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchEvents();
  }, [fetchEvents]);

  async function addEvent(data: EventFormData): Promise<void> {
    const created = await createEventService(toPayload(data));
    setEvents((prev) => [...prev, created]);
  }

  async function updateEvent(id: string, data: EventFormData): Promise<void> {
    const updated = await updateEventService(id, toPayload(data));
    setEvents((prev) => prev.map((e) => (e._id === id ? updated : e)));
  }

  async function deleteEvent(id: string): Promise<void> {
    await deleteEventService(id);
    setEvents((prev) => prev.filter((e) => e._id !== id));
  }

  return (
    <EventsContext.Provider
      value={{ events, loading, error, fetchEvents, addEvent, updateEvent, deleteEvent }}
    >
      {children}
    </EventsContext.Provider>
  );
}

// oxlint-disable-next-line react/only-export-components
export function useEvents(): EventsContextValue {
  const context = useContext(EventsContext);
  if (context === null) {
    throw new Error("useEvents, EventsProvider içinde kullanılmalı.");
  }
  return context;
}
