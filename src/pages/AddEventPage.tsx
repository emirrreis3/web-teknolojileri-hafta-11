import { useNavigate } from "react-router-dom";
import type { EventFormData } from "../types/campus-event";
import { useEvents } from "../context/EventsContext";
import EventForm from "../components/forms/EventForm";

const emptyForm: EventFormData = {
  title: "",
  category: "",
  date: "",
  time: "",
  location: "",
  capacity: "",
  description: ""
};

export default function AddEventPage() {
  const { addEvent } = useEvents();
  const navigate = useNavigate();

  return (
    <EventForm
      initialData={emptyForm}
      submitText="Kaydet"
      onSubmit={async (data) => {
        await addEvent(data);
        navigate("/admin");
      }}
    />
  );
}
