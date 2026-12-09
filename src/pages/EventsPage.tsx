import { useEffect, useState } from "react";
import type { CampusEvent, Category } from "../types/campus-event";
import { getEvents } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import EventFilter from "../components/events/EventFilter";
import EventList from "../components/events/EventList";

const categories: Category[] = ["Seminer", "Atölye", "Söyleşi", "Yarışma"];

export default function EventsPage() {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState<Category | "">("");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");

    getEvents({ search: searchText, category })
      .then((data) => {
        if (!cancelled) {
          setEvents(data);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(getErrorMessage(err));
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [searchText, category]);

  const emptyMessage =
    searchText.trim() !== "" || category !== ""
      ? "Aramanıza uygun etkinlik bulunamadı."
      : "Henüz etkinlik yok.";

  return (
    <>
      <EventFilter
        searchText={searchText}
        onSearchChange={setSearchText}
        category={category}
        categories={categories}
        onCategoryChange={setCategory}
      />
      {loading ? (
        <p className="sonuc">Yükleniyor...</p>
      ) : error ? (
        <p className="mesaj mesaj-hata" role="alert">
          {error}
        </p>
      ) : (
        <>
          {events.length > 0 && (
            <p className="sonuc">{events.length} etkinlik listeleniyor.</p>
          )}
          <EventList events={events} emptyText={emptyMessage} />
        </>
      )}
    </>
  );
}
