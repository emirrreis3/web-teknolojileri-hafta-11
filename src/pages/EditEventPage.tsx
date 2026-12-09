import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { CampusEvent } from "../types/campus-event";
import { getEventById } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import { useAuth } from "../context/AuthContext";
import { useEvents } from "../context/EventsContext";
import { apiDateToInput } from "../utils/format-date";
import EventForm from "../components/forms/EventForm";

export default function EditEventPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const { updateEvent } = useEvents();
  const navigate = useNavigate();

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

  if (!user || event.owner !== user._id) {
    return (
      <p className="mesaj mesaj-hata" role="alert">
        Bu etkinliği düzenleme yetkiniz yok.
      </p>
    );
  }

  return (
    <>
      <h2 className="bolum-baslik">Etkinlik Güncelle</h2>
      <EventForm
        initialData={{
          title: event.title,
          category: event.category,
          date: apiDateToInput(event.date),
          time: event.time,
          location: event.location,
          capacity: String(event.capacity),
          description: event.description
        }}
        submitText="Güncelle"
        onSubmit={async (data) => {
          await updateEvent(event._id, data);
          navigate("/admin");
        }}
      />
    </>
  );
}
