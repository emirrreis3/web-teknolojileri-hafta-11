import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { CampusEvent } from "../types/campus-event";
import { getEventById } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import EventDetail from "../components/events/EventDetail";

export default function EventDetailPage() {
  const { id } = useParams();
  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) {
      setLoading(false);
      setError("Kayıt bulunamadı.");
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError("");
    getEventById(id)
      .then((data) => {
        if (!cancelled) {
          setEvent(data);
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
  }, [id]);

  if (loading) {
    return <p className="sonuc">Yükleniyor...</p>;
  }

  if (error) {
    return (
      <p className="mesaj mesaj-hata" role="alert">
        {error}
      </p>
    );
  }

  if (!event) {
    return (
      <p className="mesaj mesaj-hata" role="alert">
        Kayıt bulunamadı.
      </p>
    );
  }

  return <EventDetail event={event} />;
}
