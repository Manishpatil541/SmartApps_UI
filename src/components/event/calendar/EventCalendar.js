import { Panel } from "primereact/panel";
import { Calendar } from "@fullcalendar/core";
import { FullCalendar } from "primereact/fullcalendar";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { useNavigate } from "react-router-dom";

export function EventCalendar({ events, eventDataTransform }) {
  const history = useNavigate();

  const options = {
    plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
    initialView: "dayGridMonth",
    headerToolbar: {
      left: "prev,next",
      center: "title",
      right: "dayGridMonth,timeGridWeek,timeGridDay",
    },
    editable: false,
    eventDataTransform: eventDataTransform,

    // event on click
    eventClick: (info) => {
      info.jsEvent.preventDefault(); // don't let the browser navigate

      if (info.event.url) {
        history.push(info.event.url);
      }
    },
  };

  return (
    <div>
      <Panel header="Events and Reminder">
        <FullCalendar events={events} options={options} />
      </Panel>
    </div>
  );
}
