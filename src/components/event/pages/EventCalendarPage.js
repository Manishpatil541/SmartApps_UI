import { useContext, useEffect, useState } from "react";
import { ToastContext } from "../../../providers/ToastProvider";
import { EventCalendar } from "../calendar/EventCalendar";
import EventService from "../service";

const eventService = new EventService();
export function EventCalendarPage() {
  const [events, setEvents] = useState([]);

  const toast = useContext(ToastContext);

  useEffect(() => {
    eventService
      .getEventsReminders()
      .then((data) => setEvents(data))
      .catch((_) => toast.showWarning("There was an error fetching data"));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const eventDataTransform = (event) => {
    // transform data for full calendar

    if (event.type === "event") {
      // main event
      return {
        title: `${event.customer_name_value} - ${event.subject}`,
        start: event.start_date,
        url: `/event/${event.id}`,
      };
    }

    return {
      title: event.message,
      start: event.remind_on,
    };
  };

  return (
    <EventCalendar events={events} eventDataTransform={eventDataTransform} />
  );
}
